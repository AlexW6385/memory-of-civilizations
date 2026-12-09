// Films: a short scripted flight through one settlement, recorded frame by frame into an MP4.
//
//   index.html?film=ming-suzhou&quality=cinema&capture&weather=clear
//
// With ?capture every drawn frame advances the world by exactly 1/30 s, so however slowly a machine
// draws, the recording plays back smooth (an M2 records the 900 frames in about a minute). Each frame is copied into a 1920×1080 canvas (with the
// fades and the title drawn over it), encoded as H.264 with WebCodecs and written into an MP4
// (src/vendor/mp4-muxer), which is downloaded at the end. The sound is not recorded here: the
// film's music is composed offline (tools/film/suzhou-score.py) and mixed with a real-time recording
// of the place's own sound along the same route.
// Options: &hour=16.5 (local hour, held), &size=1920x1080, &mbps=24.
//
// A film is a list of shots; a shot is a duration and two or more camera keys in the settlement's
// own frame (x east, y up, z south, metres; yaw 0 looks north, π/2 west, −π/2 east; pitch up +).
// The camera runs through the keys on a smooth curve at an eased pace; shots are joined by cuts.
import { Muxer, ArrayBufferTarget } from '../vendor/mp4-muxer/mp4-muxer.mjs';

const FPS = 30;
const P = (x, y, z, yaw, pitch) => ({ p: [x, y, z], yaw, pitch });

export const FILMS = {
  'ming-suzhou': {
    title: ['Suzhou, c. 1530', '苏州 · 明 · 约 1530 年'],
    sub: 'Memory of Civilizations · 文明的记忆',
    hour: 17.1,                                    // late afternoon: the sun about 11° up, warm and raking
    shots: [
      // over the canal quarter's roofs from the south-east, the garden and the Bao'en pagoda ahead
      { t: 6, keys: [P(-150, 120, 250, -0.45, -0.36), P(-105, 95, 200, -0.36, -0.38), P(-60, 70, 150, -0.25, -0.40)] },
      // low along the south canal, east toward the bridge on the garden's axis
      { t: 4.5, keys: [P(-56, 3.0, 70.5, -1.52, 0.0), P(-40, 2.9, 70.6, -1.56, 0.01), P(-24, 2.8, 70.7, -1.60, 0.02)] },
      // up from the residence's first court, over the hall roofs: the garden and the pagoda beyond
      { t: 4.5, keys: [P(0, 1.7, 55, 0, 0.06), P(0, 14, 54.5, 0.04, -0.14), P(0, 26, 50, 0.08, -0.30)] },
      // across the water to the Fragrant Isle, the stone boat, broadside, the tower and the pagoda beyond
      { t: 4.5, keys: [P(-35, 2.4, -28, 0.9, -0.04), P(-39.5, 2.3, -26.5, 0.67, -0.04), P(-44, 2.2, -25, 0.45, -0.04)] },
      // just over the lotus, toward the Hall of Distant Fragrance
      { t: 4.5, keys: [P(2.5, 1.7, -43, 3.11, 0.04), P(1.8, 1.6, -38, 3.13, 0.045), P(1, 1.5, -33, 3.14, 0.05)] },
      // rising back over the islands: the garden whole, the town round it
      { t: 6, keys: [P(0, 9, -38, 3.1416, -0.26), P(0, 40, -90, 3.1416, -0.42), P(0, 72, -145, 3.1416, -0.5)] },
    ],
  },
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
// Catmull–Rom through the keys (ends clamped), u in [0, 1] over the whole shot
function along(keys, u) {
  const n = keys.length - 1, s = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(s)), f = s - i;
  const k = (j) => keys[clamp(j, 0, n)];
  const cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f);
  const v = (get) => cr(get(k(i - 1)), get(k(i)), get(k(i + 1)), get(k(i + 2)));
  return { p: [0, 1, 2].map((a) => v((q) => q.p[a])), yaw: v((q) => q.yaw), pitch: v((q) => q.pitch) };
}

/** The film's camera at time t (s): { shot index, pose }. */
export function poseAt(film, t) {
  let t0 = 0;
  for (let i = 0; i < film.shots.length; i++) {
    const s = film.shots[i];
    if (t < t0 + s.t || i === film.shots.length - 1) {
      // a gentle ease at the film's two ends, an even glide through the cuts
      const u = clamp((t - t0) / s.t, 0, 1);
      const w = i === 0 ? 0.5 * ease(u) + 0.5 * u : i === film.shots.length - 1 ? 0.6 * ease(u) + 0.4 * u : u;
      return { i, pose: along(s.keys, w) };
    }
    t0 += s.t;
  }
}

const length = (film) => film.shots.reduce((a, s) => a + s.t, 0);

/**
 * Plays and records a film. `palace` is main.js's window.palace; `frames(n)` resolves after n drawn
 * frames. Returns once the MP4 has been downloaded.
 */
export async function runFilm(id, palace, frames, params) {
  const film = FILMS[id];
  if (!film) throw new Error(`no film for ${id} (films: ${Object.keys(FILMS).join(', ')})`);
  const [W, H] = (params.get('size') || '1920x1080').split('x').map(Number);
  const bitrate = (+params.get('mbps') || 24) * 1e6;
  const hour = params.has('hour') ? +params.get('hour') : film.hour;
  const status = filmStatus();
  document.body.classList.add('filming');
  const R = palace.renderer, cam = R.camera;

  const put = (pose) => {
    cam.position.set(...pose.p);
    cam.rotation.set(pose.pitch, pose.yaw, 0, 'YXZ');
  };
  const hold = async () => {
    // the hour is local: set it, let two frames pass (the frame loop takes the longitude), set it again
    for (let k = 0; k < 2; k++) { if (Number.isFinite(hour)) { palace.climate.hour = hour; palace.climate.setTime('held'); } await frames(2); }
  };

  // every shot's start, middle and end visited first, so the ground, the plants and the shaders
  // are all there before the first recorded frame
  const total = length(film);
  status(`preparing ${id}…`);
  const first = film.shots[0].keys[0];
  await palace.camera(id, ...first.p, first.yaw, first.pitch);
  await hold();
  let t0 = 0;
  for (const s of film.shots) {
    const k = s.keys[0];
    await palace.camera(id, ...k.p, k.yaw, k.pitch);          // (waits for the ground there)
    for (const u of [0, 0.5, 1]) { put(poseAt(film, t0 + u * s.t * 0.999).pose); await frames(30); }
    t0 += s.t;
  }
  await palace.camera(id, ...first.p, first.yaw, first.pitch);
  await hold();
  put(poseAt(film, 0).pose); palace.settle();
  await frames(90);

  // the recorder
  // H.264 where the browser encodes it (Chrome), else VP9 (Chromium without the H.264 encoder)
  const avc = { codec: W * H > 1920 * 1088 ? 'avc1.640034' : 'avc1.640028', width: W, height: H, bitrate, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
  const vp9 = { codec: 'vp09.00.41.08', width: W, height: H, bitrate, framerate: FPS, latencyMode: 'quality' };
  const useAvc = (await VideoEncoder.isConfigSupported(avc).catch(() => ({}))).supported;
  const muxer = new Muxer({ target: new ArrayBufferTarget(), video: { codec: useAvc ? 'avc' : 'vp9', width: W, height: H, frameRate: FPS }, fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
  let failed = null;
  const enc = new VideoEncoder({ output: (chunk, meta) => { try { muxer.addVideoChunk(chunk, meta); } catch (e) { failed = e; } }, error: (e) => { failed = e; } });
  enc.configure(useAvc ? avc : vp9);
  const out = new OffscreenCanvas(W, H), g = out.getContext('2d');
  const src = R.renderer.domElement;

  // the frames are driven here, one at a time, rather than by the page's loop: the encoder is
  // waited for whenever more than a few frames queue up (left to the loop, a fast machine drew
  // all 900 ahead of the encoder and its flush never came back)
  const N = Math.round(total * FPS);
  const loop = R.renderer._animation._animationLoop;
  R.renderer.setAnimationLoop(null);
  const started = performance.now();
  let shot = 0;
  try {
    await new Promise((r) => requestAnimationFrame(r));
    for (let n = 0; n < N; n++) {
      const next = poseAt(film, n / FPS);
      if (next.i !== shot) { shot = next.i; palace.settle(); }       // a cut: the eye's adaptation jumps with it
      put(next.pose);
      loop(performance.now());
      cover(g, src, W, H);                                            // (read in the task that drew it)
      overlay(g, film, n / FPS, total, W, H);
      const vf = new VideoFrame(out, { timestamp: Math.round(n * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
      enc.encode(vf, { keyFrame: n % (FPS * 2) === 0 });
      vf.close();
      while (enc.encodeQueueSize > 3) await new Promise((r) => setTimeout(r, 2));
      if (failed) throw failed;
      // the canvas must be presented before the next frame is drawn: a WebGPU canvas drawn twice in
      // one task, or read after the frame it was drawn in, gives back the picture before (the first
      // films repeated a frame every ten or so, which read as a stutter)
      await new Promise((r) => requestAnimationFrame(r));
      if (n % 15 === 0) { const el = (performance.now() - started) / 1000; status(`recording ${n + 1}/${N} · ${(el / (n + 1)).toFixed(2)} s a frame`); }
    }
  } finally { R.renderer.setAnimationLoop(loop); }
  await enc.flush();
  if (failed) throw failed;
  muxer.finalize();
  const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `${id}-film.mp4`;
  document.body.appendChild(a); a.click();
  status(`done: ${a.download} (${(blob.size / 1e6).toFixed(1)} MB, ${N} frames)`);
  window.FILM_DONE = { frames: N, bytes: blob.size };
  return blob;
}

// the drawn picture scaled to cover the film's frame (centred, cropped to its aspect)
function cover(g, src, W, H) {
  const sw = src.width, sh = src.height, s = Math.max(W / sw, H / sh);
  const cw = W / s, ch = H / s;
  g.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, W, H);
}

// fade in from black, the title over the last shot, fade out to black
function overlay(g, film, t, total, W, H) {
  const fadeIn = 1 - ease(t / 1.2), fadeOut = ease((t - (total - 1.2)) / 1.2);
  const tt = total - 4.0, a = ease((t - tt) / 1.0) * (1 - fadeOut);
  if (a > 0) {
    g.save();
    const grad = g.createLinearGradient(0, H * 0.55, 0, H);
    grad.addColorStop(0, 'rgba(0,0,0,0)'); grad.addColorStop(1, `rgba(0,0,0,${0.45 * a})`);
    g.fillStyle = grad; g.fillRect(0, H * 0.55, W, H * 0.45);
    g.globalAlpha = a; g.fillStyle = '#f4efe4'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = H * 0.01;
    g.font = `400 ${Math.round(H * 0.058)}px "Cormorant Garamond", "Songti SC", "Noto Serif SC", Georgia, serif`;
    g.fillText(film.title[0], W / 2, H * 0.80);
    g.font = `400 ${Math.round(H * 0.032)}px "Songti SC", "Noto Serif SC", "STSong", serif`;
    g.fillText(film.title[1], W / 2, H * 0.855);
    g.globalAlpha = a * 0.75; g.font = `400 ${Math.round(H * 0.019)}px "Helvetica Neue", "PingFang SC", sans-serif`;
    g.fillText(film.sub, W / 2, H * 0.91);
    g.restore();
  }
  const k = Math.max(fadeIn, fadeOut);
  if (k > 0) { g.fillStyle = `rgba(0,0,0,${k})`; g.fillRect(0, 0, W, H); }
}


// ---------------------------------------------------------------------------------------------
// The promo: one film across many settlements (index.html?film=promo&quality=cinema&capture&weather=clear&season=summer).
// A shot names its settlement, the local hour and a kind of move worked out there from the arrival
// view, the landmark it looks at and the ground (so a shot holds whatever the town's layout):
//   arrive  the arrival view itself, the camera rising a little as it goes forward
//   rise    a crane up and back from the arrival, looking the way the arrival looks, the gaze lowering
//   orbit   an arc round the landmark above the roofs
//   descend from high and far, gliding down toward the landmark
// Between settlements nothing is recorded: the travel and the building of the place are waited for.
// &shots=0,3,5 records only those (takes to choose from); window.promoPose(i, u) shows shot i at u (0…1).
import { ARRIVALS } from '../planet/arrivals.js';
import { SITES } from '../planet/sites.js';
import { footing } from '../core/walk.js';

export const PROMO = {
  title: ['Memory of Civilizations', '文明的记忆'],
  sub: 'Ninety-four towns of the world, as they stood · walk them in the browser',
  url: 'alexw6385.github.io/memory-of-civilizations',
  // A shot is one move in one settlement:
  //   ground  from the arrival view: f forward, s to the right, u up from the eye (m, start → end), yaw and
  //           pitch added to the arrival's (rad, start → end)
  //   fly     round the landmark: a the bearing from the arrival's side (degrees), d the distance and h the
  //           height over the landmark's ground (m), start → end, looking at the landmark `look` m up
  // (no hour: mid-morning or mid-afternoon, whichever puts the sun behind the arrival view)
  //   pose    a place given in the settlement's frame, [x, z, yaw, pitch] start → end, the eye `up` over the
  //           floor found there (the highest within `rise` m over the ground: an upper chapel, a podium)
  // `cut`: the second shot of the same settlement (no caption, no dip to black before it).
  // One journey west across the world, from East Asia to the Americas, the day going on as it goes:
  // daylight until Venice, dusk over Machu Picchu, night at Tenochtitlan's fires, sunset over Manhattan.
  // Record with &season=summer (long days, green trees); the score (tools/film/promo-score.py) follows
  // these lengths.
  shots: [
    // low over the lotus, out from behind a Taihu rock: the hall across the pond (the title)
    { site: 'ming-suzhou', kind: 'ground', f: [-1, 2], s: [-2.5, 0.4], u: [-0.6, -0.3], hour: 16.6, t: 4.5 },
    // up the axis of the great court to the Hall of Supreme Harmony; then the court from the air
    { site: 'qing-beijing', kind: 'ground', f: [0, 8], u: [0, 1.2], t: 2.5 },
    { site: 'qing-beijing', kind: 'fly', a: [-20, 5], cut: true, t: 2.5 },
    // through the temple court to the Great Wild Goose Pagoda
    { site: 'tang-changan', kind: 'ground', f: [0, 6], u: [0, 0.5], t: 2.5 },
    // round the white keep of Himeji over its walls
    { site: 'edo-himeji', kind: 'fly', a: [-30, -5], d: [150, 140], h: [45, 45], look: 25, t: 2.5 },
    // with the people on the causeway of Angkor Wat; then the temple in its moat
    { site: 'angkor', kind: 'ground', f: [0, 5], u: [0, 0.4], t: 2.5 },
    { site: 'angkor', kind: 'fly', a: [-25, 0], d: [260, 240], h: [60, 60], cut: true, t: 2.5 },
    // round the terraces of Borobudur
    { site: 'borobudur', kind: 'fly', a: [-25, 0], d: [110, 100], h: [30, 30], look: 12, t: 2.5 },
    // low along the water channel to the Taj
    { site: 'mughal-agra', kind: 'ground', f: [0, 10], u: [-0.9, -0.5], t: 3 },
    // out of the Siq before the Treasury
    { site: 'petra', kind: 'ground', f: [0, 6], u: [0, 0.4], pitch: [-0.04, 0.06], t: 3 },
    // past the workmen before the Great Pyramid; then the pyramid over its field of tombs
    { site: 'giza', kind: 'ground', s: [-4, 4], t: 2.5 },
    { site: 'giza', kind: 'fly', a: [-40, -15], d: [380, 380], h: [60, 60], look: 50, cut: true, t: 2.5 },
    // over the rock-cut cross of Bete Giyorgis in its pit
    { site: 'lalibela', kind: 'ground', f: [0, 5], u: [0, 0.5], pitch: [0, -0.1], t: 2.5 },
    // the Acropolis from the air
    { site: 'athens', kind: 'fly', a: [-35, -5], d: [170, 170], h: [45, 45], look: 10, t: 3 },
    // round the Süleymaniye and its minarets
    { site: 'ottoman-istanbul', kind: 'fly', a: [-25, 0], d: [160, 150], h: [45, 45], look: 25, t: 2.5 },
    // under the Pantheon's dome, the gaze rising to the oculus; then the dome among the roofs
    { site: 'rome', kind: 'pose', from: [0, -16, Math.PI, 0.15], to: [0, -8, Math.PI, 0.75], rise: 3, t: 2.5 },
    { site: 'rome', kind: 'fly', a: [-20, 20], d: [110, 110], h: [40, 40], look: 14, cut: true, t: 2.5 },
    // the upper chapel of the Sainte-Chapelle, toward the glass of the apse; then the island in the Seine
    { site: 'paris', kind: 'pose', from: [-198, -10, -Math.PI / 2, 0.12], to: [-190, -10, -Math.PI / 2, 0.38], rise: 16, t: 2.5 },
    { site: 'paris', kind: 'fly', a: [-30, -5], cut: true, t: 2.5 },
    // round the dome over the roofs of Florence
    { site: 'florence', kind: 'fly', a: [-35, -5], t: 3 },
    // across the Piazza in the low sun; then the Piazza, the campanile and the lagoon
    { site: 'venice', kind: 'ground', s: [-3.5, 3.5], hour: 18.5, t: 2.5 },
    { site: 'venice', kind: 'fly', a: [-30, -5], hour: 18.5, cut: true, t: 2.5 },
    // over the terraces of Machu Picchu toward the peaks
    { site: 'machu-picchu', kind: 'fly', a: [-30, -10], d: [180, 170], h: [70, 70], look: 10, hour: 16.8, t: 3 },
    // night: toward the Templo Mayor between the braziers, under the stars
    { site: 'tenochtitlan', kind: 'ground', f: [0, 6], u: [0, 0.4], hour: 20.6, t: 3 },
    // the gaze climbing the street's walls to the Chrysler Building at sunset; then the towers of Manhattan (the end card)
    { site: 'new-york', kind: 'ground', f: [0, 3], pitch: [-0.35, 0.1], hour: 18.4, t: 2.5 },
    { site: 'new-york', kind: 'fly', a: [-40, -15], d: [330, 330], h: [150, 150], look: 120, hour: 18.4, cut: true, t: 4 },
  ],
};

const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
const near = (a, ref) => a + Math.round((ref - a) / (2 * Math.PI)) * 2 * Math.PI;
const lerp2 = (v, u) => (Array.isArray(v) ? v[0] + (v[1] - v[0]) * u : v);

export const promoHour = (shot) => shot.hour ?? (-Math.sin((ARRIVALS[shot.site] || [0, 0, 0, 0])[3]) > 0 ? 15.75 : 9.5);

/** The keys of a promo shot, in its settlement's frame (the settlement must be built: the ground is asked). */
export function promoKeys(palace, shot) {
  const S = SITES.find((s) => s.id === shot.site), R = clamp(S?.radius || 200, 80, 420);
  const A = ARRIVALS[shot.site] || [0, null, 60, 0, 0.1], C = palace.world.collide;
  const g = (x, z) => { let t = 0; try { t = C.terrain(x, z); } catch { /* 0 */ } try { const f = footing(C, x, z, t + 400); if (Number.isFinite(f)) t = Math.max(t, f); } catch { /* terrain */ } return t; };
  const ax = A[0], az = A[2], yaw = A[3], pitch = A[4], fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = -fz, rz = fx;
  let ground0 = 0; try { ground0 = Math.max(C.terrain(ax, az), C.groundAt(ax, az, C.terrain(ax, az) + 3)); } catch { /* 0 */ }
  const eye = (Number.isFinite(A[1]) && A[1] !== null ? Math.max(A[1], ground0) : ground0) + 1.62;
  // the landmark: where the arrival's line of sight passes nearest the centre (if near it), else the centre
  const tt = Math.max(0, -(ax * fx + az * fz));
  let tx = ax + fx * tt, tz = az + fz * tt;
  if (Math.hypot(tx, tz) > 0.35 * R) { tx = 0; tz = 0; }
  if (shot.at) { tx = shot.at[0]; tz = shot.at[1]; }
  let tg = 0; try { tg = C.terrain(tx, tz); } catch { /* 0 */ }
  const ty = tg + (shot.look ?? 0.05 * R);
  const N = 5, keys = [];
  for (let k = 0; k < N; k++) {
    const u = k / (N - 1);
    if (shot.kind === 'pose') {
      const q = (n) => shot.from[n] + (shot.to[n] - shot.from[n]) * u, x = q(0), z = q(1);
      let fl = 0; try { fl = C.terrain(x, z); const gf = C.groundAt(x, z, fl + (shot.rise ?? 3)); if (Number.isFinite(gf)) fl = Math.max(fl, gf); } catch { /* the ground */ }
      keys.push(P(x, fl + (shot.up ?? 1.62), z, q(2), q(3)));
    } else if (shot.kind === 'ground') {
      const f = lerp2(shot.f ?? 0, u), sd = lerp2(shot.s ?? 0, u), up = lerp2(shot.u ?? 0, u);
      keys.push(P(ax + fx * f + rx * sd, eye + up, az + fz * f + rz * sd, yaw + lerp2(shot.yaw ?? 0, u), pitch + lerp2(shot.pitch ?? 0, u)));
    } else {
      const a = Math.atan2(ax - tx, az - tz) + lerp2(shot.a ?? 0, u) * Math.PI / 180, d = lerp2(shot.d ?? 0.5 * R, u);
      const x = tx + Math.sin(a) * d, z = tz + Math.cos(a) * d, y = Math.max(tg + lerp2(shot.h ?? 0.2 * R, u), g(x, z) + (shot.clear ?? 3));
      keys.push(P(x, y, z, yawTo(tx - x, tz - z), Math.atan2(ty - y, Math.hypot(tx - x, tz - z) || 1) + lerp2(shot.pitch ?? 0, u)));
    }
  }
  for (let i = 1; i < keys.length; i++) keys[i].yaw = near(keys[i].yaw, keys[i - 1].yaw);
  return keys;
}

/** Plays and records the promo (see above). */
export async function runPromo(palace, frames, params) {
  const [W, H] = (params.get('size') || '1920x1080').split('x').map(Number);
  const bitrate = (+params.get('mbps') || 24) * 1e6;
  const pick = params.get('shots') ? params.get('shots').split(',').map(Number) : null;
  const shots = PROMO.shots.filter((_, i) => !pick || pick.includes(i));
  const takes = !!pick;                                   // takes: no title, no end card
  const status = filmStatus();
  document.body.classList.add('filming');
  const R = palace.renderer, cam = R.camera;
  const put = (pose) => { cam.position.set(...pose.p); cam.rotation.set(pose.pitch, pose.yaw, 0, 'YXZ'); };
  const avc = { codec: W * H > 1920 * 1088 ? 'avc1.640034' : 'avc1.640028', width: W, height: H, bitrate, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
  const vp9 = { codec: 'vp09.00.41.08', width: W, height: H, bitrate, framerate: FPS, latencyMode: 'quality' };
  const useAvc = (await VideoEncoder.isConfigSupported(avc).catch(() => ({}))).supported;
  // the score (tools/film/promo-score.py, composed to the cuts), under the whole film; takes are silent
  let score = null;
  if (!takes && !params.has('silent')) {
    try {
      const buf = await (await fetch('./data/film/promo-score.m4a')).arrayBuffer();
      const pcm = await new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 }).decodeAudioData(buf);
      const cfg = { codec: 'mp4a.40.2', sampleRate: pcm.sampleRate, numberOfChannels: 2, bitrate: 160000 };
      if ((await AudioEncoder.isConfigSupported(cfg)).supported) score = { pcm, cfg };
    } catch (e) { console.warn('[film] no score', e); }
  }
  const muxer = new Muxer({ target: new ArrayBufferTarget(), video: { codec: useAvc ? 'avc' : 'vp9', width: W, height: H, frameRate: FPS }, ...(score ? { audio: { codec: 'aac', numberOfChannels: 2, sampleRate: score.pcm.sampleRate } } : {}), fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
  let failed = null;
  const enc = new VideoEncoder({ output: (chunk, meta) => { try { muxer.addVideoChunk(chunk, meta); } catch (e) { failed = e; } }, error: (e) => { failed = e; } });
  enc.configure(useAvc ? avc : vp9);
  const out = new OffscreenCanvas(W, H), g = out.getContext('2d');
  const src = R.renderer.domElement;
  const loop = R.renderer._animation._animationLoop;
  const total = shots.reduce((a, s) => a + s.t, 0);
  let n = 0, t0 = 0;
  try {
    for (let i = 0; i < shots.length; i++) {
      const shot = shots[i], A = ARRIVALS[shot.site] || [0, null, 60, 0, 0.1];
      status(`promo ${i + 1}/${shots.length}: travelling to ${shot.site}…`);
      await palace.pose(shot.site, A[0], A[1] ?? 0, A[2], A[3], A[4]);
      const site = palace.world.byId[shot.site];
      for (let k = 0; k < 600 && !(site.state === 'ready' && !site.mergingNow); k++) await frames(6);
      const hold = async () => { for (let k = 0; k < 2; k++) { palace.climate.hour = promoHour(shot); palace.climate.setTime('held'); await frames(2); } };
      await hold();
      const keys = promoKeys(palace, shot);
      // the shot's start, middle and end visited first: the ground, the plants and the shaders are there
      for (const u of [0, 1, 0.5, 0]) { const q = along(keys, u); await palace.camera(shot.site, ...q.p, q.yaw, q.pitch); await frames(40); }
      await hold(); palace.settle(); await frames(90);
      R.renderer.setAnimationLoop(null);
      await new Promise((r) => requestAnimationFrame(r));
      const N = Math.round(shot.t * FPS), S = SITES.find((s) => s.id === shot.site);
      for (let f = 0; f < N; f++, n++) {
        const u = f / N;
        put(along(keys, 0.12 * ease(u) + 0.88 * u));
        if (f === 0) palace.settle();
        loop(performance.now());
        cover(g, src, W, H);
        promoOverlay(g, { t: n / FPS, total, ts: f / FPS, tn: shot.t, first: i === 0, last: i === shots.length - 1, takes, S, i, cut: !!shot.cut, cutNext: !!shots[i + 1]?.cut }, W, H);
        const vf = new VideoFrame(out, { timestamp: Math.round(n * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
        enc.encode(vf, { keyFrame: f === 0 || n % (FPS * 2) === 0 });
        vf.close();
        while (enc.encodeQueueSize > 3) await new Promise((r) => setTimeout(r, 2));
        if (failed) throw failed;
        await new Promise((r) => requestAnimationFrame(r));
        if (f % 15 === 0) status(`promo ${i + 1}/${shots.length} ${shot.site}: frame ${f + 1}/${N}`);
      }
      R.renderer.setAnimationLoop(loop);
      t0 += shot.t;
    }
  } finally { R.renderer.setAnimationLoop(loop); }
  await enc.flush();
  if (failed) throw failed;
  if (score) {
    const { pcm, cfg } = score, sr = pcm.sampleRate, len = Math.min(pcm.length, Math.round(total * sr));
    const ch = [pcm.getChannelData(0), pcm.getChannelData(pcm.numberOfChannels > 1 ? 1 : 0)];
    const ae = new AudioEncoder({ output: (chunk, meta) => { try { muxer.addAudioChunk(chunk, meta); } catch (e) { failed = e; } }, error: (e) => { failed = e; } });
    ae.configure(cfg);
    for (let o = 0; o < len; o += 4800) {
      const m = Math.min(4800, len - o), data = new Float32Array(m * 2);
      data.set(ch[0].subarray(o, o + m), 0); data.set(ch[1].subarray(o, o + m), m);
      const ad = new AudioData({ format: 'f32-planar', sampleRate: sr, numberOfFrames: m, numberOfChannels: 2, timestamp: Math.round(o * 1e6 / sr), data });
      ae.encode(ad); ad.close();
    }
    await ae.flush();
    if (failed) throw failed;
  }
  muxer.finalize();
  const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = takes ? `promo-takes-${pick.join('-')}.mp4` : 'memory-of-civilizations-promo.mp4';
  document.body.appendChild(a); a.click();
  status(`done: ${a.download} (${(blob.size / 1e6).toFixed(1)} MB, ${n} frames)`);
  window.FILM_DONE = { frames: n, bytes: blob.size };
  return blob;
}

// each shot dips in from and out to black over a few frames; the place's name low on the left; the title
// over the first shot and the end card over the last
function promoOverlay(g, o, W, H) {
  const serif = '"Cormorant Garamond", "Songti SC", "Noto Serif SC", Georgia, serif', han = '"Songti SC", "Noto Serif SC", "STSong", serif';
  g.save();
  g.fillStyle = '#f4efe4'; g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = H * 0.012; g.textBaseline = 'alphabetic';
  if (o.S && !(o.first && !o.takes) && !(o.last && !o.takes)) {
    // (the name stays through the cut to the settlement's second shot)
    const a = (o.cut ? 1 : ease((o.ts - 0.2) / 0.4)) * (o.cutNext ? 1 : 1 - ease((o.ts - (o.tn - 0.5)) / 0.35));
    g.globalAlpha = a; g.textAlign = 'left';
    g.font = `400 ${Math.round(H * 0.034)}px ${serif}`;
    g.fillText(`${o.S.name.en} · ${o.S.era}`, W * 0.05, H * 0.9);
    g.font = `400 ${Math.round(H * 0.024)}px ${han}`;
    g.fillText(o.S.name.zh, W * 0.05, H * 0.94);
    if (o.takes) { g.textAlign = 'right'; g.font = `400 ${Math.round(H * 0.03)}px sans-serif`; g.fillText(`shot ${o.i}`, W * 0.95, H * 0.94); }
  }
  if (!o.takes && (o.first || o.last)) {
    const a = o.first ? ease((o.ts - 0.8) / 0.9) * (1 - ease((o.ts - (o.tn - 0.9)) / 0.6)) : ease((o.ts - 0.5) / 0.9);
    g.globalAlpha = a; g.textAlign = 'center';
    g.font = `400 ${Math.round(H * 0.075)}px ${serif}`;
    g.fillText(PROMO.title[0], W / 2, H * 0.47);
    g.font = `400 ${Math.round(H * 0.045)}px ${han}`;
    g.fillText(PROMO.title[1], W / 2, H * 0.55);
    g.globalAlpha = a * 0.85; g.font = `400 ${Math.round(H * 0.022)}px "Helvetica Neue", "PingFang SC", sans-serif`;
    g.fillText(o.last ? PROMO.url : PROMO.sub, W / 2, H * 0.62);
  }
  g.restore();
  const k = Math.max(o.first ? 1 - ease(o.t / 1.2) : o.cut ? 0 : 1 - ease(o.ts / 0.18), o.last ? ease((o.t - (o.total - 1.2)) / 1.2) : o.cutNext ? 0 : ease((o.ts - (o.tn - 0.18)) / 0.18));
  if (k > 0) { g.fillStyle = `rgba(0,0,0,${k})`; g.fillRect(0, 0, W, H); }
}

function filmStatus() {
  const el = document.createElement('div');
  el.id = 'film-status';
  el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99;font:13px/1.4 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.6);padding:6px 10px;border-radius:6px;pointer-events:none';
  document.body.appendChild(el);
  return (s) => { el.textContent = s; console.info('[film]', s); };
}
