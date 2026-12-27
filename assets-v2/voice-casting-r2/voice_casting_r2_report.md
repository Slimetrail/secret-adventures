# Secret Adventures: Voice Casting Round 2 (WO-SA-VOICE-CASTING-R2, t2996u / M-717413)

Seat: Audio · Voice and Dialogue Audio. Staging only: `/workspace/projects/secret-adventures/assets-v2/voice-casting-r2/`. Round 1 `voice-casting/` was left untouched (all 7 Round 1 SHA-256 hashes are identical before and after, and the file mtimes are still 05:29 ET). No game code edits, no git commits or pushes. Scratch files are in `/tmp/sa-voice-casting-r2/`.

## Engine and license verification (Security M-913550)

- Engine: Kokoro-82M v1.0 through `kokoro-onnx` 0.6.1, in the existing venv `/workspace/tools/kokoro-venv`. Nothing was reinstalled and global Python was not changed. Rendered offline on this box only. Kokoro, espeak-ng (GPL) and the model are **not** bundled; only rendered audio would ever ship.
- Model hashes match Round 1: `kokoro-v1.0.onnx` `7d5df8ec…a6c5`, `voices-v1.0.bin` `bca610b8…bf7d`.
- Sources re-fetched 2026-12-19 (HTTP 200): `https://huggingface.co/hexgrad/Kokoro-82M/raw/main/VOICES.md` and `.../README.md`. README license: **apache-2.0**.
- The **5 CC BY voices** are all non-English: `jf_gongitsune`, `jf_nezumi`, `jf_tebukuro`, `jm_kumo` (Japanese) and `ff_siwis` (French). **All 5 were excluded.** The render scripts assert that every voice ID starts with `a` or `b` (English) and is not in the CC BY set.
- Every voice used or auditioned in Round 2 is an English, non-CC-BY voice: `af_bella` (A-), `af_heart` (A), `af_aoede` (C+), `af_sky` (C-), `bf_emma` (B-), `af_sarah` (C+), `bf_isabella` (C), `af_alloy` (C), `af_nova` (C), `af_kore` (C+), `bm_lewis` (D+), `bm_george` (C), `am_onyx` (D), `am_fenrir` (C+), `am_michael` (C+), `am_puck` (C+), `bm_fable` (C).
- No real person's voice was cloned. Only ready-made Kokoro style vectors and blends of them were used.

## Final casting

| Character | Kokoro voice / blend | G2P | Speed | Text as rendered (words unchanged) | Processing after high-pass | Gain to -16 LUFS |
|---|---|---|---|---|---|---|
| Mira | 0.85·af_bella + 0.15·af_heart | en-us | 1.07 | "Come on, Hero**!** Stay close to me**,** and I promise I'll make this dark little maze way more fun than Sorrel's lectures**!**" | HP 80; −1.0 dB @300 Hz; +0.8 dB @3.5 kHz; +2.0 dB @5.5 kHz; +1.0 dB high shelf @9 kHz | +6.5 dB, peak-limited |
| Sorrel | 0.70·bf_emma + 0.30·af_heart | en-gb | 0.95 | "Do not touch the stone. The markings predate this corridor by three centuries**...** and your curiosity is already testing my patience." | HP 75; +1.5 dB @220 Hz; −1.5 dB @3.5 kHz; −1.0 dB high shelf @8 kHz | +4.7 dB, peak-limited |
| Brunn | bm_lewis (100%) | en-gb | 1.02 | "Bloody hell**!** If you lot don't stop jawing and keep your blades up, we'll all end up feeding the stone down here!" | HP 65; +3.5 dB @180 Hz (Q0.9); −1.0 dB @500 Hz; +2.0 dB @2.6 kHz; −2.0 dB high shelf @7 kHz; `asoftclip=type=tanh:threshold=0.5:oversample=4` | +12.5 dB, peak-limited |
| Hero | am_fenrir (100%) | en-us | 0.97 | unchanged: "Stay sharp. We check the next hallway, find the gate, and nobody gets left behind." | HP 75; +1.2 dB @200 Hz; +0.6 dB @3 kHz; −0.5 dB high shelf @8.5 kHz | +3.5 dB, peak-limited |

Common processing, the same as Round 1: rendered at 24 kHz; leading and trailing near-silence trimmed; 10 ms fades and about 100 ms of digital silence added at head and tail; resampled to 44.1 kHz with soxr; EQ; measured linear gain toward −16 LUFS with a 4x-oversampled look-ahead peak limiter (ceiling about −1.9 dBTP) where needed; MP3 mono 44.1 kHz 192 kbps CBR.

The reel is joined from the decoded final MP3s in the order Mira → 0.8 s → Sorrel → 0.8 s → Brunn → 0.8 s → Hero, then encoded once.

## Measured results (final MP3s)

| File | Size (bytes) | ffprobe duration (s) | Decoded (s) | Sample rate | Ch | Bitrate | Sample peak (dBFS) | True peak (dBTP) | LUFS ebur128 | LUFS loudnorm | LRA | Clipped samples | First/last 50 ms (dBFS) | Head / tail silence (ms) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| sample_mira_r2.mp3 | 167,435 | 6.948571 | 6.92 | 44100 | 1 | 192k | −2.16 | −2.1 | −16.3 | −16.46 | 1.7 | 0 | −240.0 | 124.8 / 110.4 |
| sample_sorrel_r2.mp3 | 190,632 | 7.915102 | 7.87 | 44100 | 1 | 192k | −2.15 | −2.1 | −16.3 | −16.41 | 1.3 | 0 | −240.0 | 124.5 / 110.3 |
| sample_brunn_r2.mp3 | 151,762 | 6.295510 | 6.26 | 44100 | 1 | 192k | −2.16 | −2.2 | −16.2 | −16.43 | 1.4 | 0 | −190.0 | 123.9 / 110.5 |
| sample_hero_r2.mp3 | 119,161 | 4.937143 | 4.91 | 44100 | 1 | 192k | −2.16 | −2.1 | −16.3 | −16.64 | 1.3 | 0 | −239.9 | 127.4 / 107.7 |
| sample_all4_reel_r2.mp3 | 682,152 | 28.395102 | 28.36 | 44100 | 1 | 192k | −2.41 | −2.4 | −16.6 | −16.77 | 3.2 | 0 | −236.6 | 124.8 / 107.7 |

- Clipping: samples with |x| ≥ 0.999 on decoded float PCM. Result is 0 for all 5 files.
- Reel check: reel = 1,250,676 decoded samples. Sum of the 4 decoded samples (305,172 + 347,067 + 276,066 + 216,531) + 3 × 35,280 = 1,250,676. Difference 0.
- All files are within −16.0 ± 0.5 LUFS on ebur128. Peak limiting was needed on all 4 samples because their peak-to-loudness ratio is high. Measured gain reduction above 3 dB affected about 2–6% of the loud samples (99.9th percentile reduction: Mira about 12 dB on its few highest peaks, the others about 4.5–6 dB).

## Acoustic comparison, Round 1 vs Round 2 (decoded final MP3s; F0 by librosa.pyin 60–500 Hz)

| Voice | Round | Median F0 (Hz) | F0 p10–p90 (Hz) | Pitch spread (semitone std) | Spectral centroid (Hz) | Speaking rate (words/s of speech span) |
|---|---|---|---|---|---|---|
| Mira | R1 | 200.7 | 170.7–249.9 | 2.38 | 2915 | 3.15 |
| Mira | R2 | 197.2 | 175.4–254.7 | 2.44 | 2977 | 3.30 |
| Sorrel | R1 | 138.6 | 107.5–225.2 | 4.93 | 2503 | 2.60 |
| Sorrel | R2 | 184.0 | 153.8–222.6 | 2.41 | 3030 | 2.76 |
| Brunn | R1 | 122.8 | 94.5–153.5 | 4.68 | 2035 | 3.79 |
| Brunn | R2 | 85.8 | 68.3–117.0 | 3.76 | 2176 | 3.66 |
| Hero | R1 | 113.3 | 93.3–143.2 | 3.01 | 2453 | 2.87 |
| Hero | R2 | 123.2 | 100.7–209.7 | 4.69 | 2345 | 3.23 |

(Round 1 speaking rates were re-measured here with one method for both rounds. Sorrel R1 reads 2.60 here vs 2.48 in the Round 1 report because of the span threshold.)

- **Brunn vs Hero:** Round 1 was 1.4 semitones apart. Round 2 is **6.3 semitones** apart (Brunn 85.8 Hz, Hero 123.2 Hz). Brunn dropped 6.2 semitones from Round 1.
- **Mira vs Sorrel:** Round 1 was 6.4 semitones apart. Round 2 is only **1.2 semitones** apart (197 vs 184 Hz), and the centroids are now close (2977 vs 3030 Hz). This is a **regression in pitch/timbre separation**. The intended separation is now accent (Sorrel British, Mira American), pacing (Sorrel slower, calmer), and delivery (Mira lilting and exclamatory). Whether that reads as "clearly distinct" is **not verified by ear**.
- Hero's pitch spread rose from 3.01 to 4.69 semitones and his p90 F0 from 143 to 210 Hz, which means more melodic movement than flat Round 1 `am_michael`.

## Auditions tried (38 renders)

- **Mira (5 + R1 re-render):** bella85/heart15, bella100, bella70/heart30, bella70/aoede30, bella80/sky20, all with the exclamation/comma phrasing at speed 1.06–1.08. aoede and sky blends lowered the centroid (about 2823 Hz), so they went the wrong way for "brighter". Picked bella85/heart15: it keeps the Round 1 voice family Jeremy said was "almost there", with a little more bella, a bit more speed, and more high-end sparkle.
- **Sorrel (15 + R1):** bf_emma, emma70/heart30, emma60/sarah40, heart60/emma40, af_heart, emma75/isabella25, af_alloy, alloy50/heart50, alloy50/emma50, nova50/emma50, kore50/emma50, kore40/heart60, nova40/heart60, alloy40/heart30/emma30, emma60/alloy40 (en-gb). Also checked the Round 1 auditions of all 15 English female voices. Picked emma70/heart30 because bf_emma is the best-graded female after af_heart/af_bella (B-, HH hours of training) and af_heart is grade A, while the low-pitched alternatives (af_alloy C, af_nova C, af_nicole B- with pauses up to 1.4 s) are lower grade. Also tested a formant-preserved pitch shift of Sorrel down 2 and 3 semitones (rubberband, to about 168 and 160 Hz) to restore separation from Mira. **Not used**, because pitch-shifting adds processing artifacts and Jeremy's complaint was about artificial sound.
- **Brunn (8 + R1, plus 16 grit/EQ tests):** bm_lewis, lewis70/george30, lewis60/onyx40, lewis55/george25/onyx20, george50/lewis50, lewis60/fenrir40, lewis80/george20, lewis75/onyx25, each with plain, chest-EQ, and two tanh soft-clip strengths. bm_lewis alone gave the lowest pitch (about 89 Hz raw) and the roughest spectrum, with no clipping and no large sample jumps, so it was picked with chest boost and gentle tanh grit.
- **Hero (6 + R1):** am_fenrir, fenrir60/michael40, am_puck, fenrir60/puck40, am_fenrir with a dash after "Stay sharp", bm_fable (en-us). am_puck had 3 clipped samples raw (peak 1.000) and bm_fable had a max sample jump of 0.91, so both were rejected. Picked am_fenrir: tied for the best American male grade (C+), with the widest natural pitch movement.

## Honest Kokoro-82M ceiling assessment

From VOICES.md (fetched today):
- **English male pool is weak.** Of the 13 English male voices, the best overall grades are C+ (am_fenrir, am_michael, am_puck) and C (bm_fable, bm_george). The rest are D+, D, D- or F+. There is **no A or B grade English male voice**. Hero and Brunn are therefore limited by the pool itself. Changing males inside Kokoro can change timbre and pitch, but it cannot reach the naturalness of the top female voices.
- **English female pool is better at the top but thin:** af_heart A, af_bella A-, af_nicole B-, bf_emma B-. Everything else is C+ or lower. Sorrel cannot use af_bella (Mira's base) without sounding like Mira, so bf_emma/af_heart is about the best available for a serious female.
- **No Irish voice and no dwarf/gravel voice exists** in Kokoro. Brunn's "gruff" comes from choosing the lowest, roughest British male (bm_lewis, D+) plus EQ and saturation. "Slightly Irish" is still not available natively, and the D+ source grade may bring its own artifacts.
- **Short utterances:** VOICES.md warns that voices are weak on short utterances, especially under 10–20 tokens. Hero's line is 15 words and the others are about 21–22, so all four are near or inside that weak range. This limits prosody no matter which voice is chosen.
- **Sorrel trade-off:** moving away from the "AI-sounding" af_kore to higher-grade voices moved her pitch up into Mira's range. Kokoro has no high-grade, low-pitched, serious female voice.
- **Recommendation:** if Jeremy still hears TTS or AI artifacts in Hero or Sorrel, or still finds Brunn not gruff or Irish enough, it is reasonable for Game Builder to ask Security to clear another **non-cloning, open-weights** TTS engine with a stronger or more expressive English male and character-voice pool, and to compare it on these same 4 lines. Any such engine and its voices would need Security license clearance first (M-913550 style), and no voice cloning.

## What is new
Round 2 recasts Hero (am_michael → am_fenrir), Sorrel (af_kore → bf_emma 70% + af_heart 30%, British phonemes) and Brunn (george60/lewis40 → bm_lewis with chest EQ and tanh grit), and nudges Mira (bella75/heart25 → bella85/heart15, speed 1.05 → 1.07, brighter EQ, livelier punctuation). It adds conversational punctuation for Mira, Sorrel and Brunn.

## What was tried
See "Auditions tried" above: 38 Kokoro renders plus 16 Brunn processing tests and 2 Sorrel pitch-shift tests. Rejected: am_puck (raw clipping), bm_fable (large sample jumps), aoede/sky Mira blends (darker, not brighter), Sorrel pitch-shift (artifact risk), and lower-grade low-pitched Sorrel voices.

## Why Round 2 beats Round 1 (measured) and where it may not
- Brunn is 6.2 semitones lower than Round 1, which gives more weight, and uses a dedicated gravel chain (chest boost, presence, tanh saturation).
- Hero is no longer bare am_michael. am_fenrir shows more pitch movement (4.69 vs 3.01 semitone std).
- Sorrel is no longer bare af_kore. She now uses B-/A-grade voices with a calmer British delivery and an added pause.
- Mira stays in the family Jeremy liked, slightly brighter and more animated.
- Brunn and Hero are now clearly separated by pitch (6.3 vs 1.4 semitones).
- **Caveat:** Mira and Sorrel are now only 1.2 semitones apart, down from 6.4. All of the above is measured. Whether it sounds more natural, cuter, gruffer or more human to Jeremy is **not verified**.

## Not checked
- No human listening test. I cannot hear audio, so "cute cat-person anime", "gruff", "slightly Irish", "natural/human" and Mira vs Sorrel distinctness are **not verified by ear**.
- Live browser or phone (S24 Ultra) playback: not checked.
- Intelligibility (ASR): not run in this round.
