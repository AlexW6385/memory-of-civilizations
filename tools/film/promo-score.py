# The score of the promo (src/ui/film.js, PROMO): one journey west across the world in five parts, a
# bell struck at each new settlement (43 s). East Asia: plucked pentatonic lines over a drone in D. South and
# South-East Asia: the drone deepens, bells answer each other. The Near East and Africa: a reed line in
# the mode with the augmented second. The Mediterranean and Europe: string chords that climb, a pulse
# under them. The Americas: low drums at night, then the swell and last chord under the end card; the
# fade over the last 1.2 s. The shots' lengths are PROMO's, in order; keep the two in step.
# usage: python3 tools/film/promo-score.py out.wav
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
import wave, sys

SR = 48000
# (length, same settlement as the shot before)
SHOTS = [(4.5, 0), (2.5, 0), (3, 0), (2.5, 0), (2.5, 0), (2.5, 1), (2.5, 0), (2.5, 1), (3, 0),
         (2.5, 0), (2.5, 1), (3, 0), (3, 0), (2.5, 0), (4, 1)]
STARTS = np.concatenate([[0], np.cumsum([s[0] for s in SHOTS])])
DUR = float(STARTS[-1])
ARRIVE = [STARTS[i] for i, s in enumerate(SHOTS) if not s[1]]     # a new settlement begins
END = STARTS[-2]                                                   # the end card's shot
# the five parts: East Asia, South Asia, the Near East and Africa, Europe, the Americas
P = [0, STARTS[1], STARTS[1], STARTS[2], STARTS[11], DUR]   # Suzhou; (no South Asia); Giza; Europe; the Americas
N = int(SR * DUR)
rng = np.random.default_rng(23)
L = np.zeros(N); R = np.zeros(N)
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)

def place(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i] * gain
    L[i:i + len(sig)] += sig * np.cos((pan + 1) * np.pi / 4)
    R[i:i + len(sig)] += sig * np.sin((pan + 1) * np.pi / 4)

def env(n, a, r):
    t = np.arange(n) / SR; d = n / SR
    return np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)

def bell(m, dur=5.0):
    t = np.arange(int(dur * SR)) / SR; f = midi(m)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 0.9), (2.01, 0.45, 1.6), (2.99, 0.22, 2.4), (4.2, 0.12, 3.5), (5.43, 0.06, 5)])
    return s * np.minimum(1, t / 0.004)

def pluck(m, dur=2.2, bright=0.5):
    # Karplus-Strong: a plucked silk string
    f = midi(m); p = max(2, int(SR / f)); n = int(dur * SR)
    buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.996 * ((1 - bright) * buf[i % p] + bright * buf[(i + 1) % p])
    return out * env(n, 0.002, 0.3)

def reed(m, dur, vib=5.2):
    # a reed: a few odd and even partials, breath, vibrato after the attack
    n = int(dur * SR); t = np.arange(n) / SR
    v = 1 + 0.006 * np.sin(2 * np.pi * vib * t) * np.minimum(1, t / 0.4)
    ph = 2 * np.pi * midi(m) * np.cumsum(v) / SR
    s = sum(a * np.sin(k * ph) for k, a in [(1, 1), (2, 0.55), (3, 0.42), (4, 0.2), (5, 0.16), (6, 0.08)])
    s += 0.04 * sosfilt(butter(2, [800, 3500], 'bandpass', fs=SR, output='sos'), rng.standard_normal(n))
    return s * env(n, 0.06, 0.25) * 0.35

def pad(ms, dur, a=3.0, r=3.0, bright=0.3):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        for det in (-0.07, 0.0, 0.08):
            f = midi(m + det); s += np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) + bright * np.sin(4 * np.pi * f * t) + 0.5 * bright * np.sin(6 * np.pi * f * t)
    return s * env(n, a, r) / (3 * len(ms))

def drum(dur=1.6, f0=58):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f0 * (1 + 1.2 * np.exp(-t * 18))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
    s += 0.25 * sosfilt(butter(2, 300, 'low', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t * 30)
    return s

# the drone in D under everything, opening out in the last part
place(pad([38, 45], DUR, 4, 2), 0, 0, 0.45)

# 1. East Asia: D gong pentatonic plucked, a fifth held above
place(pad([50, 57], P[1] - P[0] + 2, 2.5, 2), P[0], -0.2, 0.32)
pent = [62, 64, 66, 69, 71, 74, 76, 78, 81]
phrase = [(0.7, 4), (1.3, 3), (1.7, 2), (2.6, 3), (3.4, 5), (4.6, 6), (5.4, 5), (6.0, 3), (7.2, 4), (7.8, 5), (8.4, 7),
          (9.6, 6), (10.2, 5), (10.8, 3), (12.1, 4), (12.7, 2), (13.4, 3)]
if P[1] < 8: phrase = phrase[::2]                 # a short part: half the notes
for t0, k in phrase:
    t0 *= (P[1] - 0.4) / 13.4                      # the phrase fitted to the part
    place(pluck(pent[k] - 12), t0, rng.uniform(-0.5, 0.5), 0.22)
    if k >= 5: place(pluck(pent[k] - 24, 2.8, 0.3), t0, 0.3, 0.1)

# 2. South and South-East Asia: the drone with its fifth and octave, bells calling and answering
if P[2] > P[1] + 1:
  place(pad([38, 45, 50, 57], P[2] - P[1] + 2, 1.5, 2.5, 0.45), P[1], 0.2, 0.36)
for t0, m in ([] if P[2] <= P[1] + 1 else [(P[1] + 0.5, 69), (P[1] + 1.4, 74), (P[1] + 2.3, 72), (P[1] + 3.4, 76), (P[1] + 4.3, 74)]):
    place(bell(m, 4), t0, rng.uniform(-0.6, 0.6), 0.1)

# 3. The Near East and Africa: D Phrygian dominant (D Eb F# G A Bb C), a reed over G minor and D
if P[3] - P[2] < 4:
    place(pad([43, 50, 58], P[3] - P[2] + 1.5, 0.5, 1.5), P[2], 0, 0.34)
    line = [(0.3, 4, 0.5), (0.9, 5, 0.4), (1.3, 4, 0.4), (1.7, 2, 0.9)]
else:
    place(pad([43, 50, 58], 3.8, 1.0, 1.6), P[2], -0.1, 0.34)
    place(pad([38, 45, 54], P[3] - P[2] - 1.5, 1.2, 1.6), P[2] + 2.8, 0.1, 0.34)
mode = [62, 63, 66, 67, 69, 70, 72, 74]
line = line if P[3] - P[2] < 4 else [(0.3, 4, 0.9), (1.2, 5, 0.5), (1.7, 4, 0.5), (2.2, 2, 1.2), (3.5, 1, 0.6), (4.1, 0, 1.6),
        (6.0, 4, 0.8), (6.8, 6, 0.6), (7.4, 7, 1.1), (8.5, 6, 0.5), (9.0, 5, 0.6), (9.6, 4, 0.9)]
for t0, k, d in line:
    if len(line) > 4: t0 *= (P[3] - P[2] - 0.6) / 9.6; d *= 0.65   # the line fitted to the part
    place(reed(mode[k], d + 0.15), P[2] + t0, -0.25, 0.3)

# 4. The Mediterranean and Europe: G – D/F# – Em – A – Bm – G – A – D, string chords climbing,
#    a bell line over them and a soft pulse from the second chord
prog = [[43, 50, 59, 62], [42, 50, 57, 62], [40, 52, 59, 64], [45, 52, 61, 64], [47, 54, 62, 66], [43, 55, 62, 67], [45, 57, 64, 69], [50, 57, 66, 69]]
span = (P[4] - P[3]) / len(prog)
for k, ch in enumerate(prog):
    place(pad(ch, span + 1.6, 0.8, 1.4, 0.5), P[3] + k * span, (-1) ** k * 0.2, 0.36)
t = np.arange(int(0.25 * SR)) / SR
tick = np.sin(2 * np.pi * midi(50) * t) * np.exp(-t * 22)
tp = P[3] + span
while tp < P[4] - 0.3:
    place(tick, tp, 0.15, 0.05 + 0.08 * (tp - P[3]) / (P[4] - P[3])); tp += 0.5

# 5. The Americas: dusk over the terraces, low drums under the fires at night, then the swell
place(pad([45, 52, 57, 64], 3.5, 1.0, 2.0, 0.4), P[4], 0, 0.32)
night = STARTS[12]
place(pad([38, 45, 53], 3.5, 0.8, 1.5, 0.2), night, 0, 0.3)
for k, dt in enumerate([0, 0.75, 1.5, 1.88, 2.25]):
    place(drum(1.6, 52 if k % 2 else 58), night + 0.2 + dt, (-1) ** k * 0.3, 0.42 if k == 0 else 0.3)
place(pad([50, 57, 62, 66, 69, 76], DUR - STARTS[13] + 0.5, 2.0, 1.4, 0.5), STARTS[13], 0, 0.42)
place(pad([26, 38], DUR - STARTS[13], 2.0, 1.4), STARTS[13], 0, 0.4)

# a bell at each new settlement, the line climbing across the world; the end chord of bells
rise = [62, 66, 69, 71, 74, 72, 74, 76, 74, 78, 76, 79, 78, 81, 79, 81, 83, 81, 86]
for k, t0 in enumerate(ARRIVE[:-1]):
    place(bell(rise[k % len(rise)]), t0 + (0.6 if k == 0 else 0.0), (-1) ** k * 0.35, 0.2)
place(bell(74, 6), END, 0, 0.3); place(bell(62, 6), END, 0, 0.26); place(bell(81, 6), END + 0.03, 0.2, 0.13); place(bell(86, 6), END + 0.06, -0.2, 0.07)

# a hall: a decaying noise tail
ir_n = int(2.8 * SR); ti = np.arange(ir_n) / SR
ir = rng.standard_normal(ir_n) * np.exp(-ti * 2.2); ir = sosfilt(butter(2, [200, 6000], 'bandpass', fs=SR, output='sos'), ir)
ir /= np.sqrt(np.sum(ir ** 2))
out = []
for ch in (L, R):
    wet = fftconvolve(ch, ir)[:N]
    out.append(ch * 0.8 + wet * 0.35)
S = np.stack(out)
S *= np.minimum(1, np.arange(N) / (0.4 * SR)) * np.minimum(1, (N - np.arange(N)) / (1.2 * SR))
S /= np.max(np.abs(S)) / 0.89
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'promo-score.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((S.T * 32767).astype(np.int16).tobytes())
print(f'{DUR:.1f} s, {len(ARRIVE)} settlements')
