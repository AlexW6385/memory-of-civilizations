// The tour: one click and the visitor is carried from settlement to settlement, a minute or so in each, at a
// good hour of its day: the arrival view held for a few seconds under a caption (name, time, one sentence),
// then the free camera lifts off from the walker's own eye (from rest, first up) and flies low over the
// roofs through the whole town — past every landmark and through its densest quarters, in a short order —
// its height and gaze planned for the whole line beforehand and smoothed, so that it neither bobs nor nods.
// The mouse looks about (the view comes back by itself), Space or a tap pauses, R (on a touch screen the
// ⏭ button) goes on to the next, and a walking key, the stick or Esc hands the place over where the camera is.
import { footing, EYE } from '../core/walk.js';
import { ARRIVALS } from '../planet/arrivals.js';
import { BUILT } from '../planet/relief.js';
import { nearest, take, visit } from './order.js';
import { CARDS } from '../planet/cards.js';
import { t, tr, era, getLang } from './i18n.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);       // the camera looks along (-sin yaw, -cos yaw)
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const HOLD = 3, RISE = 6, FLY = 50, FLY_MAX = 100;    // seconds: the arrival view, the climb, the flight (longer for a larger town, at most FLY_MAX)
const V_MIN = 6, V_MAX = 10;                         // m/s along the line
const INPUTS = ['keydown', 'pointerdown', 'mousemove'];
const TAKE = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
const CLEAR = 4;                                      // m the camera keeps above the ground and buildings

export class Tour {
  /**
   * @param {object} o  controls, world, go(S) → Promise (travels and waits until the place is ready;
   *                    false if another travel asked for meanwhile took its place),
   *                    onChange(active)
   */
  constructor(o) {
    Object.assign(this, o);
    this.active = false;
    this.leg = null;
    this.runId = 0;
    this.paused = false; this.oy = 0; this.op = 0; this.lookedAt = -1e9;
    // input during the tour (the first half second is ignored, and the repeat of the start key)
    this._stop = (e) => {
      if (!this.active || performance.now() - this.t0 < 500) return;
      if (e.type === 'mousemove') {
        // the mouse looks about (dragging, or the pointer held by the page); the view eases back afterwards
        if (!e.buttons && !document.pointerLockElement) return;
        this.oy = clamp(this.oy - (e.movementX || 0) * 0.0025, -1.4, 1.4);
        this.op = clamp(this.op - (e.movementY || 0) * 0.0025, -0.7, 0.7);
        this.lookedAt = performance.now();
        return;
      }
      // the page's own controls (sound, language, the corner map and its zoom, the panels, the clock) are theirs
      const onWorld = !(e.target instanceof Element) || e.target.id === 'view' || e.target.id === 'stick' || e.target === document.body || e.target === document.documentElement;
      if (e.type === 'pointerdown') {
        if (!onWorld) return;
        if (e.target.id === 'stick') { this.stop(); return; }            // the walking stick: the visitor's from here
        e.stopImmediatePropagation();
        if (e.pointerType === 'touch') this.pause();                     // a tap pauses and goes on
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.repeat && e.code === this.startKey) return;
      // R skips to the next settlement and M opens the map (main.js); T is the tour's own key
      if (e.code === 'KeyR' || e.code === 'KeyM' || e.code === 'KeyT' || (e.code === 'Escape' && !document.getElementById('map')?.hidden)) return;
      if (e.target instanceof Element && e.target.closest('input, select, button')) return;
      if (TAKE.includes(e.code)) { this.stop(); return; }                // a walking key: it already walks
      e.stopImmediatePropagation(); e.preventDefault?.();
      if (e.code === 'Space') { if (!e.repeat) this.pause(); return; }
      if (e.code === 'Escape') this.stop();
    };
  }

  pause() { this.paused = !this.paused; this.caption(this.paused ? this.last : null, true); }

  /** (plain: without the tour's keys, for an arrival by the map or the random city.) */
  /** The caption under the arrival view: the name, the time shown and the first sentence of the settlement's card. */
  caption(S, keys = false, plain = false) {
    let el = this.cap;
    if (!el) { el = this.cap = document.createElement('div'); el.id = 'tour-cap'; el.className = 'tour-cap'; el.setAttribute('role', 'status'); el.hidden = true; document.body.appendChild(el); }
    clearTimeout(this.capT);
    if (!S) { el.classList.remove('on'); this.capT = setTimeout(() => { el.hidden = true; }, 700); return; }
    const para = (CARDS[S.site.id]?.[getLang()] || CARDS[S.site.id]?.en || [''])[0];
    const first = (/^.*?(?:[.!?](?=\s|$)|[。！？])/.exec(para) || [para])[0];
    el.textContent = '';
    const h = document.createElement('b'); h.textContent = tr(S.site.name);
    const e = document.createElement('span'); e.textContent = era(S.site.era);
    const p = document.createElement('p'); p.textContent = first;
    const k = document.createElement('small'); const touch = this.controls.touch;
    k.textContent = t(this.paused ? (touch ? 'tour-paused-touch' : 'tour-paused') : (touch ? 'tour-touch' : 'tour-keys'));
    if (plain) el.append(h, e, p); else el.append(h, e, p, k);
    el.hidden = false; void el.offsetWidth; el.classList.add('on');
    if (!this.paused) this.capT = setTimeout(() => this.caption(null), keys ? 4000 : 9000);
  }

  /** A good hour for S: mid-morning or mid-afternoon, whichever puts the sun behind the arrival view. */
  light(S) {
    const K = this.climate;
    if (!K) return;
    const A = ARRIVALS[S.site.id], east = A ? -Math.sin(A[3]) > 0 : false;
    const h = east ? 15.75 : 9.5;
    K.utc = ((h - (S.site.lon || 0) / 15) % 24 + 24) % 24;
    K.setTime('held');
  }

  /** Whether the camera is being moved by the tour (the frame loop keeps drawing at full rate). */
  get moving() { return this.active && !!this.leg; }

  start(startKey = null) {
    if (this.active) return;
    this.startKey = startKey;
    this.active = true; this.t0 = performance.now(); this.leg = null;
    this.paused = false; this.oy = this.op = 0;
    if (this.climate) this.clock = { mode: this.climate.mode, utc: this.climate.utc };
    this.controls.keys.clear(); this.controls.flyHeld = false;
    for (const t of INPUTS) addEventListener(t, this._stop, { capture: true, passive: false });
    this.onChange?.(true);
    this.run();
  }

  stop() {
    if (!this.active) return;
    this.active = false; this.leg?.done?.(); this.leg = null; this.runId++;
    this.paused = false; this.caption(null);
    // the hour shown stays (the visitor's own hour coming back was a sudden jump of day and night); only how
    // time runs comes back: it goes on from here if it was running, or holds here
    if (this.climate && this.clock) this.climate.setTime(this.clock.mode === 'cycle' ? 'cycle' : 'held');
    for (const t of INPUTS) removeEventListener(t, this._stop, true);
    const C = this.controls;
    this.land();
    C.keys.clear(); C.stick.x = C.stick.y = 0;
    C.enabled = true;
    this.onChange?.(false);
  }

  toggle() { if (this.active) this.stop(); else this.start(); }

  /** Skip to the next settlement of the shared random order: the current leg ends, the tour goes on there. */
  skip() { if (this.active && this.leg) this.leg.done?.(); }

  /** The next settlement: the nearest to the visitor first, then the page's shared random order (src/ui/order.js). */
  next() {
    if (this.first) {
      this.first = false;
      const best = nearest(this.world.here(this.controls));
      visit(best);
      return best;
    }
    return take(this.last);
  }

  async run() {
    this.first = true; this.last = null;
    const id = this.runId;
    while (this.active && id === this.runId) {
      const S = this.next();
      if (!S) break;
      let ok;
      // (the hour changes once the view has gone dark for the travel)
      setTimeout(() => { if (this.active && id === this.runId) this.light(S); }, this.last ? 450 : 0);
      try { ok = await this.go(S); } catch (e) { console.warn('[tour]', e); await new Promise((r) => setTimeout(r, 3000)); continue; }
      if (!this.active || id !== this.runId) break;
      // (a travel asked for elsewhere, the map, took the place of this one: the visitor chose; the tour ends)
      if (ok === false) break;
      this.last = S;
      this.begin(S);
      this.caption(S);
      // the leg ends by itself (the loop is closed or its time spent), or the tour is stopped
      await new Promise((resolve) => { this.leg.done = resolve; });
      if (id !== this.runId) return;
      this.leg = null;
    }
    if (id === this.runId) this.stop();
  }

  /** The height of the highest ground or building top under (x, z) in the settlement's frame. */
  ground(x, z) {
    const C = this.controls.collide;
    let t = 0;
    try { t = C.terrain(x, z); } catch { /* keep 0 */ }
    try { const g = footing(C, x, z, t + 400); if (Number.isFinite(g)) return Math.max(t, g); } catch { /* terrain only */ }
    return t;
  }

  /** The leg for S: hold the arrival view, then lift off and fly through the town. */
  begin(S) {
    const id = S.site.id;
    window.__tourLeg = id;   // (read by the promo recorder)
    const R = clamp(S.radius || 150, 60, 380);
    const A = ARRIVALS[id] || [0, null, 60, 0, 0.1];
    this.arrival = { site: world_site(this.world), x: A[0], y: A[1], z: A[2], yaw: A[3], pitch: A[4] };
    this.leg = { site: world_site(this.world), t: 0, R, lift: 0, liftV: 0, start: null, s: 0 };
  }

  /**
   * The places the flight passes, in the settlement's frame: every landmark (from its top field's bounds),
   * then the town's densest quarters (built mass on a coarse grid, the heaviest cells first, kept apart),
   * within the settlement's disc: [{ x, z, w, land, r }].
   */
  sights(L) {
    const site = L.site, C = this.controls.collide, R = L.R;
    const terr = (x, z) => { try { return C.terrain(x, z); } catch { return 0; } };
    const marks = [];
    for (const rec of site?.parts || []) {
      const T = rec.built?.colliders?.tops;
      if (!T || rec.music == null) continue;   // (a landmark carries its music; the town's tiles do not)
      const x0 = T.x0, z0 = T.z0, x1 = T.x0 + T.w * T.res, z1 = T.z0 + T.h * T.res, x = (x0 + x1) / 2, z = (z0 + z1) / 2;
      if (Math.hypot(x, z) > R * 1.1) continue;
      let top = -Infinity;
      for (let k = 0; k < T.data.length; k += 7) if (T.data[k] > top) top = T.data[k];
      marks.push({ x, z, w: 1e6, land: true, r: Math.min(60, Math.hypot(x1 - x0, z1 - z0) / 2), top: Number.isFinite(top) ? top : terr(x, z) + 10 });
    }
    // built mass: cells of G m, each the count of 6 m samples standing 2 m or more above the open ground
    const G = clamp(R / 5, 24, 60), mass = new Map();
    for (const T of C.tops || []) {
      const k = Math.max(1, Math.round(6 / T.res));
      for (let j = 0; j < T.h; j += k) for (let i = 0; i < T.w; i += k) {
        const h = T.data[j * T.w + i];
        if (h === -Infinity) continue;
        const x = T.x0 + (i + 0.5) * T.res, z = T.z0 + (j + 0.5) * T.res;
        if (Math.hypot(x, z) > R || h - terr(x, z) < 2) continue;
        const key = Math.floor(x / G) + ',' + Math.floor(z / G), m = mass.get(key) || { n: 0, x: 0, z: 0 };
        m.n++; m.x += x; m.z += z; mass.set(key, m);
      }
    }
    const cells = [...mass.values()].map((m) => ({ x: m.x / m.n, z: m.z / m.n, w: m.n })).sort((a, b) => b.w - a.w);
    const sep = clamp(R * 0.3, 40, 110), want = clamp(Math.round(R / 28), 4, 10);
    const out = marks.slice();
    // landmarks close together are one stop
    for (let i = out.length - 1; i >= 0; i--) for (let j = 0; j < i; j++) if (Math.hypot(out[i].x - out[j].x, out[i].z - out[j].z) < sep * 0.5) { out.splice(i, 1); break; }
    const minW = (cells[0]?.w || 0) * 0.15;
    for (const c of cells) {
      if (out.length >= want + marks.length || c.w < minW) break;
      if (out.every((o) => Math.hypot(o.x - c.x, o.z - c.z) >= sep)) out.push(c);
    }
    return out;
  }

  /** The stops in a short order from (fx, fz): nearest first, then untangled (2-opt, the start fixed). */
  order(P, fx, fz) {
    const left = P.slice(), path = [];
    let x = fx, z = fz;
    while (left.length) {
      let b = 0;
      for (let i = 1; i < left.length; i++) if (Math.hypot(left[i].x - x, left[i].z - z) < Math.hypot(left[b].x - x, left[b].z - z)) b = i;
      const p = left.splice(b, 1)[0]; path.push(p); x = p.x; z = p.z;
    }
    const d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), all = [{ x: fx, z: fz }, ...path];
    for (let pass = 0, better = true; better && pass < 20; pass++) {
      better = false;
      for (let i = 1; i < all.length - 1; i++) for (let j = i + 1; j < all.length; j++) {
        const a = all[i - 1], b = all[i], c = all[j], e = all[j + 1];
        const now = d(a, b) + (e ? d(c, e) : 0), then = d(a, c) + (e ? d(b, e) : 0);
        if (then < now - 0.5) { all.splice(i, j - i + 1, ...all.slice(i, j + 1).reverse()); better = true; }
      }
    }
    return all.slice(1);
  }

  /** Plans the flight of leg L from (fromX, fromZ): its line (X, Z at even spacing), heights (Y) and gaze (YAW, PITCH). */
  plan(L, fromX, fromZ) {
    let stops = this.order(this.sights(L), fromX, fromZ);
    if (stops.length < 2) {
      // (nothing found to pass: once round the centre, as before)
      const r = clamp(0.32 * L.R, 40, 125), a0 = Math.atan2(fromX, fromZ);
      stops = Array.from({ length: 8 }, (_, k) => ({ x: Math.sin(a0 + (k + 1) * Math.PI / 4) * r, z: Math.cos(a0 + (k + 1) * Math.PI / 4) * r, w: 1 }));
    }
    // the line: through the stops (each landmark passed beside, not straight over its top), as a
    // centripetal Catmull-Rom resampled at even spacing; too long for the time at the top pace, the
    // lightest stops are left out
    const STEP = 2;
    let X, Z;
    for (;;) {
      const pts = [[fromX, fromZ]];
      for (let k = 0; k < stops.length; k++) {
        const p = stops[k];
        if (p.land) {
          const q = stops[k + 1] || p, o = pts.at(-1), dx = q.x - o[0], dz = q.z - o[1], l = Math.hypot(dx, dz) || 1, side = Math.min(p.r + 15, 70);
          pts.push([p.x - dz / l * side, p.z + dx / l * side]);
        } else pts.push([p.x, p.z]);
      }
      [X, Z] = resample(pts, STEP);
      if ((X.length - 1) * STEP <= FLY_MAX * V_MAX || stops.length <= 3) break;
      let lo = 0;
      for (let i = 1; i < stops.length; i++) if (stops[i].w < stops[lo].w) lo = i;
      stops.splice(lo, 1);
    }
    const M = X.length, total = (M - 1) * STEP;
    // altitude: the ground and buildings along the line and 6 m to each side, their upper envelope over
    // ±W, plus clearance; then climbs and descents limited and smoothed (never below the envelope)
    const g = X.map((x, i) => {
      const a = Math.max(0, i - 1), b = Math.min(M - 1, i + 1);
      const tx = X[b] - X[a], tz = Z[b] - Z[a], l = Math.hypot(tx, tz) || 1, nx = -tz / l * 6, nz = tx / l * 6;
      return Math.max(this.ground(x, Z[i]), this.ground(x + nx, Z[i] + nz), this.ground(x - nx, Z[i] - nz));
    });
    const W = Math.round(12 / STEP), WA = Math.round(36 / STEP), KC = 0.28, KD = 0.2;
    const env = g.map((v, i) => {
      let m = v; for (let j = Math.max(0, i - W); j <= Math.min(M - 1, i + W); j++) m = Math.max(m, g[j]);
      return m + CLEAR;
    });
    let Y = env.slice();
    const limit = () => {
      for (let i = 1; i < M; i++) Y[i] = Math.max(Y[i], Y[i - 1] - KD * STEP);
      for (let i = M - 2; i >= 0; i--) Y[i] = Math.max(Y[i], Y[i + 1] - KC * STEP);
    };
    for (let pass = 0; pass < 12; pass++) {
      limit();
      const Y0 = Y;
      Y = Y0.map((_, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - WA); j <= Math.min(M - 1, i + WA); j++) { s += Y0[j]; n++; } return Math.max(s / n, env[i]); });
    }
    limit();
    // the kinks left where the line touches the envelope (each a small jolt up or down at flying speed)
    // smoothed away: the line averaged freely, then any shortfall below the envelope less a margin (the
    // clearance keeps 2.5 m of it) spread wide and added back as a smooth swell, until there is none
    const avg = (A, w) => A.map((_, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - w); j <= Math.min(M - 1, i + w); j++) { s += A[j]; n++; } return s / n; });
    const KS = Math.round(10 / STEP);
    for (let pass = 0; pass < 8; pass++) {
      Y = avg(avg(Y, KS), KS);
      const short = Y.map((v, i) => Math.max(0, env[i] - 1.5 - v));
      if (!short.some((v) => v > 0.01)) break;
      let swell = short.map((_, i) => { let m = 0; for (let j = Math.max(0, i - 2 * KS); j <= Math.min(M - 1, i + 2 * KS); j++) m = Math.max(m, short[j]); return m; });
      swell = avg(avg(swell, 2 * KS), 2 * KS);
      Y = Y.map((v, i) => v + swell[i] * 1.15);
    }
    // the gaze, worked out for the whole line and then smoothed along it, so that it never nods: ahead
    // along the line and down to the roofs there, turned toward a landmark while one is near
    const lands = stops.filter((p) => p.land), LK = 30;
    let YAW = [], PITCH = [];
    for (let i = 0; i < M; i++) {
      const j = Math.min(M - 1, i + Math.round(LK / STEP));
      let tx = X[j], tz = Z[j], ty = g[j];
      if (j === i) { const a = Math.max(0, i - 1); tx = X[i] + (X[i] - X[a]) * 10; tz = Z[i] + (Z[i] - Z[a]) * 10; }
      for (const p of lands) {
        const d = Math.hypot(p.x - X[i], p.z - Z[i]), k = clamp(1 - (d - p.r) / 70, 0, 1) * 0.75;
        if (k > 0) { tx += (p.x - tx) * k; tz += (p.z - tz) * k; ty += ((p.top + g[j]) / 2 - ty) * k; }
      }
      YAW.push(yawTo(tx - X[i], tz - Z[i]));
      PITCH.push(clamp(Math.atan2(ty - Y[i], Math.hypot(tx - X[i], tz - Z[i]) || 1), -0.6, -0.08));
    }
    for (let i = 1; i < M; i++) YAW[i] = YAW[i - 1] + wrap(YAW[i] - YAW[i - 1]);   // (unwrapped, to be averaged)
    const smooth = (A, w) => { for (let pass = 0; pass < 3; pass++) { const A0 = A; A = A0.map((_, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - w); j <= Math.min(M - 1, i + w); j++) { s += A0[j]; n++; } return s / n; }); } return A; };
    YAW = smooth(YAW, Math.round(32 / STEP)); PITCH = smooth(PITCH, Math.round(32 / STEP));
    const V = clamp(total / FLY, V_MIN, V_MAX);
    Object.assign(L, { X, Z, Y, YAW, PITCH, M, STEP, V, fly: total / V });
  }

  /** The route's point at arc length s: [x, z, y, yaw, pitch]. */
  at(L, s) {
    const f = clamp(s / L.STEP, 0, L.M - 1), i = Math.min(L.M - 2, Math.floor(f)), k = f - i, m = (A) => A[i] + (A[i + 1] - A[i]) * k;
    return [m(L.X), m(L.Z), m(L.Y), m(L.YAW), m(L.PITCH)];
  }

  /** Every frame, before the controls: move the camera along the leg. */
  update(dt) {
    if (!this.active) return;
    const C = this.controls, F = C.feet;
    // the camera is the tour's alone: keys, the stick, the mouse and the fly button do nothing meanwhile
    C.enabled = false; C.stick.x = C.stick.y = 0; C.flyHeld = false;
    C.keys.clear();   // (no key reaches the walker while the tour has it: Space pauses, it does not lift)
    const L = this.leg;
    if (!L) return;
    dt = Math.min(dt, 0.1);
    // the look about: held while the mouse moves, then eased back to the tour's own view
    if (performance.now() - this.lookedAt > 2500) { const k = Math.exp(-1.6 * dt); this.oy *= k; this.op *= k; }
    if (!L.b) L.b = { yaw: C.yaw, pitch: C.pitch };
    const B = L.b;
    if (!L.start) { C.yaw = wrap(B.yaw + this.oy); C.pitch = clamp(B.pitch + this.op, -1.2, 1.2); C.apply(); }
    else if (this.paused) { C.yaw = wrap(L.yaw + this.oy); C.pitch = clamp(L.pitch + this.op, -1.2, 1.2); C.apply(); }
    if (this.paused) return;
    L.t += dt;
    // the frame changed under us (left the settlement's zone) or the leg's time is spent: it is over
    if (world_site(this.world) !== L.site || (L.fly && L.t > HOLD + RISE * 2 / 3 + L.fly)) { L.done?.(); return; }
    if (L.t <= HOLD) return;                         // holding the arrival view (the walker stands there)
    if (!L.X) this.plan(L, F.x, F.z);
    const total = (L.M - 1) * L.STEP;
    if (!L.start) {
      // the hand-over: the free camera starts exactly where the walker's eye is, looking where it looks
      L.start = { y: F.y + EYE, yaw: B.yaw, pitch: B.pitch };
      L.yaw = B.yaw; L.pitch = B.pitch;
      C.free = true; this.pp = null; this.vel = null;
    }
    const S0 = L.start, tr = (L.t - HOLD) / RISE;
    // lift-off: along the line from rest (its pace growing as tr², so it barely moves while low), the height
    // rising to the line's within the first 60% of the climb; then on along the line at the even pace
    L.s = tr < 1 ? L.V * RISE * tr * tr * tr / 3 : Math.min(total, L.V * RISE / 3 + L.V * (L.t - HOLD - RISE));
    let [x, z, y, yaw, pitch] = this.at(L, L.s);
    if (tr < 1) {
      const kh = ease(tr / 0.6), kl = ease(tr);
      y = S0.y + (y - S0.y) * kh;
      yaw = S0.yaw + wrap(yaw - S0.yaw) * kl; pitch = S0.pitch + (pitch - S0.pitch) * kl;
    } else {
      // an emergency margin only (the line already clears everything): lifted, critically damped
      const need = Math.max(0, this.ground(x, z) + 1.5 - y);
      const w = 1.5, acc = w * w * (need - L.lift) - 2 * w * L.liftV;
      L.liftV += acc * dt; L.lift += L.liftV * dt;
      y += Math.max(0, L.lift);
    }
    L.yaw = wrap(yaw); L.pitch = pitch;
    C.yaw = wrap(L.yaw + this.oy); C.pitch = clamp(L.pitch + this.op, -1.2, 1.2);
    if (this.pp && dt > 0) { this.vel = { x: (x - this.pp.x) / dt, y: (y - this.pp.y) / dt, z: (z - this.pp.z) / dt }; }
    this.pp = { x, y, z };
    F.x = x; F.z = z; F.y = y - EYE; F.vy = 0; C.vy = 0; C.eyeY = F.y; C.eyeV = 0;
    C.apply();
  }

  /** Stay exactly where the camera is: if airborne, float there (cruise) with the same yaw and pitch and the pace it had. */
  land() {
    const C = this.controls;
    if (!C.free) return;
    const v = this.vel || { x: 0, y: 0, z: 0 };
    C.free = false; C.glide = true; C._aloft = true;
    C.vel = { x: v.x, z: v.z }; C.vy = C.feet.vy = v.y;
    C.setCruise(true);
  }
}

/** A centripetal Catmull-Rom line through pts ([x, z]), resampled every STEP m: [X, Z]. */
function resample(pts, STEP) {
  pts = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1);
  const dense = [];
  if (pts.length < 2) return [[pts[0][0]], [pts[0][1]]];
  const ext = [[2 * pts[0][0] - pts[1][0], 2 * pts[0][1] - pts[1][1]], ...pts, [2 * pts.at(-1)[0] - pts.at(-2)[0], 2 * pts.at(-1)[1] - pts.at(-2)[1]]];
  for (let i = 1; i < ext.length - 2; i++) crSeg(ext[i - 1], ext[i], ext[i + 1], ext[i + 2], 40, dense);
  dense.push(pts.at(-1));
  const X = [dense[0][0]], Z = [dense[0][1]];
  let acc = 0;
  for (let i = 1; i < dense.length; i++) {
    let [px, pz] = dense[i - 1]; const [qx, qz] = dense[i];
    let seg = Math.hypot(qx - px, qz - pz);
    while (acc + seg >= STEP) {
      const k = (STEP - acc) / seg;
      px += (qx - px) * k; pz += (qz - pz) * k; seg = Math.hypot(qx - px, qz - pz); acc = 0;
      X.push(px); Z.push(pz);
    }
    acc += seg;
  }
  if (X.length < 2) { X.push(pts.at(-1)[0]); Z.push(pts.at(-1)[1]); }
  return [X, Z];
}

/** Centripetal Catmull-Rom segment p1→p2 (Barry-Goldman), n samples appended to out. */
function crSeg(p0, p1, p2, p3, n, out) {
  const d = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1]));
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const mix = (a, b, ta, tb, t) => [(a[0] * (tb - t) + b[0] * (t - ta)) / (tb - ta), (a[1] * (tb - t) + b[1] * (t - ta)) / (tb - ta)];
  for (let k = 0; k < n; k++) {
    const t = t1 + (t2 - t1) * k / n;
    const A1 = mix(p0, p1, t0, t1, t), A2 = mix(p1, p2, t1, t2, t), A3 = mix(p2, p3, t2, t3, t);
    out.push(mix(mix(A1, A2, t0, t2, t), mix(A2, A3, t1, t3, t), t1, t2, t));
  }
}

function world_site(world) { return world.anchor?.site || null; }
