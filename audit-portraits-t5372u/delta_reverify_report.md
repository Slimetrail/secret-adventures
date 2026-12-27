# WO-SA-T5372U-PORTRAITS-QA-DELTA — Resealed Portrait Pack Re-Verification Report

- **Verdict:** **PASS** (All 3 delta gates passed; both `M-913929` HOLD items resolved with zero repo mutations.)
- **Target (read-only):** `/workspace/projects/secret-adventures/art-portraits-t5372u/`
- **Date:** 2026-12-24 (ET)

## 1. Integrity & Format Gate — PASS
- `sha256sum -c SHA256SUMS.txt`: **32/32 OK** before and **32/32 OK** after (4 RGB contact sheets + 28 individual PNGs).
- Dimensions & Mode: **28/28** exact `768×1024`, mode `RGBA`.
- Top / Left / Right Border Leaks: **0** non-transparent pixels across all **28/28** PNGs.
- Zeroed Transparent RGB (`rgb_res` in `alpha == 0` pixels): **`0`** across all **28/28** PNGs.

## 2. Alpha-Matte Fringe Gate — PASS
Measured bright low-saturation semi-transparent edge pixels (`1 <= a <= 220`, `R,G,B > 210` & `max-min <= 30`, matching Track 1's apples-to-apples formula):

| Character | Files | Before (Track 1) | After (Resealed) | Threshold (`< 5%`) |
|---|---:|---:|---:|:---:|
| **Brunn** | 5/5 | 36.8% – 37.5% | **0.06% – 0.18%** | **PASS** |
| **Sorrel** | 7/7 | 30.9% – 33.0% | **3.37% – 4.77%** | **PASS** |
| **Mira** | 9/9 | 1.7% – 3.0% | **1.59% – 2.64%** | **PASS** |
| **Hero** | 7/7 | 1.6% – 3.8% | **1.52% – 3.55%** | **PASS** |

- Per-file Brunn (`R,G,B > 210, sat <= 30`): `angry` `0.06%`, `calm` `0.16%`, `sad` `0.08%`, `shock` `0.12%`, `tired` `0.18%`.
- Per-file Sorrel (`R,G,B > 210, sat <= 30`): `angry` `4.77%`, `calm` `4.44%`, `happy` `4.16%`, `sad` `3.52%`, `shock` `4.11%`, `thinking` `3.54%`, `tired` `3.37%`.
- **Visual Edge-Zoom Inspection (`/tmp/t5372u-delta/brunn_calm_qa.png`, `sorrel_calm_qa.png` over `#111118` dark and `#ff00ff` magenta):**
  - `brunn-calm.png`: White/gray halo around hammer head, haft, hair, shoulders, and arms is completely eliminated; crisp dark outline with zero interior color bleed or damage.
  - `sorrel-calm.png`: White/gray cutout halo around blonde hair, elf ears, staff, and dress is completely eliminated; zero interior color bleed or damage; floating amber staff crystal glows cleanly.

## 3. Detached Speck Gate — PASS
- Connected-component scan (`A > 0`, 8-connectivity) across all **28/28** PNGs: **0 detached stray specks (`< 50 px`)** on **every** file:
  - **Mira `9/9`:** `0` specks (`angry`, `calm`, `laugh`, `scared`, `shock`, `thinking` — all 6 previously flagged hair-tip specks removed).
  - **Sorrel `7/7`:** `0` stray specks (`sorrel-sad`'s prior `7 px` speck removed). Floating amber staff crystal confirmed intact on **all 7/7** (`4,683–4,695 px` opaque at `A >= 128`; `4,882 px` detached at `A > 0` on `sorrel-sad`, bridged by soft glow on the other 6).
  - **Brunn `5/5` & Hero `7/7`:** `0` detached components.

## Checked vs. Not Checked
- **Checked:** `SHA256SUMS.txt` (`32/32 OK` before & after); dimensions, mode, top/left/right border leaks, `rgb_res == 0`, semi-transparent bright low-sat edge-pixel %, and 8-connected component speck counts across all 28 individual PNGs; Sorrel's floating amber staff crystal presence on all 7/7; dark (`#111118`) & magenta (`#ff00ff`) full + zoomed edge visual inspection of `brunn-calm.png` and `sorrel-calm.png`.
- **Not checked:** Individual visual re-inspection of the other 26 PNGs beyond `brunn-calm.png` and `sorrel-calm.png`; contact sheet visuals; in-game dialogue-box rendering; Mira's thigh-high cuff framing question (handled separately outside these 2 HOLD items).
