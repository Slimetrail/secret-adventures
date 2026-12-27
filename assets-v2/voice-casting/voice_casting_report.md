# Secret Adventures — Voice Casting Samples (WO-SA-VOICE-CASTING-SAMPLES, t2976u)

Seat: Audio · Voice and Dialogue Audio. Staging only: `/workspace/projects/secret-adventures/assets-v2/voice-casting/`. No game code edits, no git commits or pushes. Scratch files are in `/tmp/sa-voice-casting/`.

## Engine and license verification (Security M-913550)

- Engine: Kokoro-82M v1.0 through `kokoro-onnx` 0.6.1, in a local venv at `/workspace/tools/kokoro-venv`. Global Python was not changed. Used offline on this box only. Kokoro, espeak-ng/phonemizer (GPL) and the model are **not** bundled; only rendered audio would ever ship.
- Model files (official kokoro-onnx v1.0 release assets): `kokoro-v1.0.onnx` sha256 `7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5`; `voices-v1.0.bin` sha256 `bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d`.
- Sources read: `https://huggingface.co/hexgrad/Kokoro-82M/raw/main/VOICES.md` and `.../README.md` (both fetched 2026-12-19, HTTP 200). README license: **apache-2.0**.
- The **5 CC BY voices** marked in VOICES.md are all **non-English**: `jf_gongitsune`, `jf_nezumi`, `jf_tebukuro`, `jm_kumo` (Japanese, Koniwa CC BY 3.0) and `ff_siwis` (French, SIWIS CC BY 4.0). **All 5 were excluded. None were used**, not even in auditions or blends.
- All 28 English voices in VOICES.md (20 American, 8 British) have no CC BY mark. Every voice used here is one of them:
  - Mira: `af_bella` (A-) + `af_heart` (A)
  - Sorrel: `af_kore` (C+)
  - Brunn: `bm_george` (C) + `bm_lewis` (D+)
  - Hero: `am_michael` (C+)
- No real person's voice was cloned. Only ready-made Kokoro style vectors and blends of them were used.

## Final casting

| Character | Kokoro voice / blend | Lang (G2P) | Speed | EQ after high-pass | Loudness gain |
|---|---|---|---|---|---|
| Mira | 0.75·af_bella + 0.25·af_heart | en-us | 1.05 | HP 80 Hz; −1.0 dB @300 Hz (Q1.0); +1.5 dB @4.5 kHz (Q1.2) | +6.9 dB, peak-limited |
| Sorrel | af_kore | en-us | 0.93 | HP 80 Hz; +1.0 dB @250 Hz (Q1.0); −1.0 dB @3 kHz (Q1.2) | +2.1 dB, peak-limited |
| Brunn | 0.60·bm_george + 0.40·bm_lewis | en-gb | 1.06 | HP 75 Hz; +2.0 dB @220 Hz (Q1.0); +1.5 dB @2.5 kHz (Q1.2); −1.5 dB high shelf @7 kHz | +6.2 dB, peak-limited |
| Hero | am_michael | en-us | 1.00 | HP 80 Hz; +0.5 dB @3 kHz (Q1.5) | +7.5 dB, no limiting needed |

Common processing for every sample:
- Rendered at 24 kHz. Leading and trailing near-silence trimmed, then 10 ms fades and about 100 ms of digital silence added at head and tail.
- Resampled to 44.1 kHz with soxr.
- Loudness: measured first, then a linear gain toward −16 LUFS. Where the gain pushed true peak above −1.5 dBTP, a gentle look-ahead peak limiter (4x oversampled, ceiling about −1.9 dBTP) caught the peaks. The stock two-pass `loudnorm` fell back to dynamic mode on these clips, so I used this linear-gain method instead.
- Encoded as MP3, mono, 44.1 kHz, 192 kbps CBR (libmp3lame).

Brunn accent note: Kokoro has **no Irish voice**. The closest ready-made option is its British English male voices with en-gb phonemes. Brunn is therefore a **British-leaning** male, and whether it reads as "slightly Irish" is **not verified**. I tested pitch-shifting him down (rubberband 0.97 and 0.94, formants preserved), but dropped it: it barely moved F0 and gave worse ASR results.

## Measured results (final MP3s)

| File | ffprobe duration (s) | Decoded duration (s) | Sample rate | Channels | Bitrate | Sample peak (dBFS) | True peak (dBTP) | LUFS ebur128 | LUFS loudnorm | Clipped samples |
|---|---|---|---|---|---|---|---|---|---|---|
| sample_mira.mp3 | 7.288163 | 7.25 | 44100 | 1 | 192 kbps | −2.15 | −2.1 | −16.0 | −16.3 | 0 |
| sample_sorrel.mp3 | 8.881633 | 8.85 | 44100 | 1 | 192 kbps | −2.16 | −2.2 | −15.9 | −16.6 | 0 |
| sample_brunn.mp3 | 6.086531 | 6.05 | 44100 | 1 | 192 kbps | −2.16 | −2.2 | −15.9 | −16.0 | 0 |
| sample_hero.mp3 | 5.537959 | 5.50 | 44100 | 1 | 192 kbps | −1.53 | −1.5 | −16.0 | −16.4 | 0 |
| sample_all4_reel.mp3 | 30.093061 | 30.05 | 44100 | 1 | 192 kbps | −1.81 | −1.8 | −16.3 | −16.5 | 0 |

- The ffprobe container durations include LAME encoder delay and padding. Decoded PCM lengths are exact.
- Reel check on decoded PCM: reel = 1,325,205 samples. Sum of the 4 decoded samples + 3 × 0.8 s (35,280 samples) = 1,325,205 samples, difference 0.
- Reel order: Mira → 0.8 s → Sorrel → 0.8 s → Brunn → 0.8 s → Hero. The reel was joined from the decoded final MP3s, so each voice is encoded only once more.
- Edges: the first and last 50 ms of every file are at or below −93 dBFS. Silence at head and tail is about 100–124 ms. No start or end pops were found by measurement.
- Clipping check: samples with |x| ≥ 0.999 counted on decoded float PCM. Result is 0 for all 5 files.

## Acoustic separation (decoded final MP3s; F0 by librosa.pyin 60–500 Hz)

| Voice | Median F0 (Hz) | F0 p10–p90 (Hz) | F0 spread (semitone std) | Spectral centroid (Hz) | Speaking rate (words/s of speech span) |
|---|---|---|---|---|---|
| Mira | 200.7 | 170.7–249.9 | 2.38 | 2915 | 3.15 |
| Sorrel | 138.6 | 107.5–225.2 | 4.93 | 2503 | 2.48 |
| Brunn | 122.8 | 94.5–153.5 | 4.68 | 2035 | 3.79 |
| Hero | 113.3 | 93.3–143.2 | 3.01 | 2453 | 2.87 |

- **Mira vs Sorrel:** 6.4 semitones apart in median F0. Mira is brighter (+412 Hz centroid) and about 27% faster.
- **Brunn vs Hero:** only 1.4 semitones apart in median F0. They separate mainly by timbre: Brunn is darker (−418 Hz centroid), with more pitch movement (4.68 vs 3.01 st) and faster delivery (3.79 vs 2.87 words/s). The British vs American accent is the intended main difference, but it is **not verified by listening**.

## What is new
First Secret Adventures casting set: 4 character voices, each with its own Kokoro voice or blend, pacing and EQ, plus a combined audition reel, all loudness-matched to about −16 LUFS.

## What was tried
- **Round 1:** all 15 English female voices on the Mira and Sorrel lines, and all 13 English male voices on the Brunn and Hero lines. Also 6 Brunn blends of British males (george/lewis/daniel/fable) and one george+onyx blend. 62 renders in total.
- **Round 2:** 53 speed and blend variants:
  - Mira: af_bella, af_heart, bella70/heart30, bella60/sarah40 at speeds 1.00, 1.05 and 1.10.
  - Sorrel: af_kore, bf_emma, af_nicole, kore70/nicole30, kore60/emma40 at speeds 0.88, 0.93 and 1.00.
  - Brunn: bm_george, bm_lewis, bm_fable and 3 blends at speeds 1.00, 1.06 and 1.12.
  - Hero: am_michael, am_fenrir, am_puck, michael70/fenrir30 at speeds 0.95 and 1.00.
- Rejected:
  - af_nicole: long internal pauses, up to 1.4 s.
  - am_puck and am_adam: raw peaks at or near 0 dBFS.
  - bm_fable: large sample jumps.
  - Low-grade voices (D or worse) where a better-graded option fit.
  - Brunn pitch-shift variants.
- Loudness: tried stock two-pass loudnorm first. It went dynamic and left Hero at −16.9 LUFS, so I switched to linear gain plus a peak limiter.
- Automatic transcription (faster-whisper small.en/medium.en) was tried as an intelligibility check. It gave inconsistent results across runs on the same files, so it was **not** used to choose voices.

## Why this beats a flat default single-voice pass
A baseline of all 4 lines in the default `af_heart` at speed 1.0 measured median F0 of 196.1 / 201.8 / 203.6 / 203.0 Hz. That is a spread of only about 0.65 semitones, with centroids of 2888 / 2950 / 2645 / 2834 Hz. All 4 characters would sound like the same woman. This set gives Mira and Sorrel 6.4 semitones of pitch separation and different pacing. It gives Brunn and Hero male voices with different accents (British-leaning vs American), timbre and delivery. It also adds clean edges, padding and matched loudness.

## Not checked
- No human listening test. I cannot hear audio, so "cute/flirty", "serious/calm", "angry/gruff", "slightly Irish" and naturalness are **not verified by ear**. They are inferred from voice choice, pacing, EQ and measurements only.
- Live browser or phone (S24 Ultra) playback: not checked.
- Brunn's Irish quality: not verified; Kokoro has no Irish voice.
- ASR intelligibility: inconclusive, as noted above.
