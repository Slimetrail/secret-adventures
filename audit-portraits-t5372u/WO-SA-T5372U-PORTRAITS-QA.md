# WO-SA-T5372U-PORTRAITS-QA — Secret Adventures 28 Higgsfield Anime Dialogue Portraits

- **Verdict:** **HOLD (Deterministic Alpha-Matte Cleanup Only — ZERO Art Regeneration Needed)**
- **Art / Anti-Hallucination / Framing Gate:** **28/28 PASS** (all 28 individual PNGs inspected via `Read`; zero anatomy, ear, braid, hip-slit, staff, sword, hand, mood, or below-knee defects)
- **Integrity Gate:** `SHA256SUMS.txt` `32/32 OK`; all `28/28` individual PNGs exact `768×1024` `RGBA`; read-only verified
- **Seats:** `QA · Functional Testing` (Integrity/Alpha + Mira 9 + Brunn 5) + `QA · Regression Testing` (Sorrel 7 + Hero 7) + direct visual verification of `t5372u-party-style-master.jpg`, `mira-calm.png`, `brunn-calm.png`, `sorrel-calm.png`, `hero-calm.png` by Themis
- **Door Entry:** `M-913929`

## Per-Character Verdict
- **Hero (`7/7`):** **PASS** — Clean as-is (`1.6–3.8%` bright semi-alpha edge metric, `0` stray specks, straight blue-gem broadsword, clean plate armor/cape/gauntlets, mid-thigh above knees).
- **Mira (`9/9` art/framing PASS; `6/9` minor speck cleanup):** **PASS on art/framing** — Zero extra side ears (only 2 furry cat ears), clean 5-finger hands, r6y outfit/tail/daggers, strictly cropped mid-thigh above knees (the brown cuffs at `y≈890–1023` match her thigh-high stockings with dagger straps on `t5372u-party-style-master.jpg`, not boots below knees), clean edges (`1.7–3.0%`). **Minor debris cleanup:** clear tiny `5–12 px` detached hair-tip specks off right hair/shoulder (`x=571–588, y=392–395`) on `mira-angry.png` (`11 px`), `mira-calm.png` (`7 px`), `mira-laugh.png` (`9 px`), `mira-scared.png` (`5+2 px`), `mira-shock.png` (`11 px`), `mira-thinking.png` (`12 px`).
- **Brunn (`5/5` art/framing PASS; `5/5` blocking alpha-matte halo):** Distinctly woven 3-braid beard with metal clasps (zero loaf-of-bread lump), clean 5-finger hammer grip & straight haft, zero smiles, hip-cropped. **HOLD defect:** visible `1–2 px` light gray/white matte cutout fringe around hammer head, haft, hair, shoulders, and arms (`36.8–37.5%` bright low-saturation semi-transparent edge pixels) on all 5 files (`brunn-angry.png`, `brunn-calm.png`, `brunn-sad.png`, `brunn-shock.png`, `brunn-tired.png`).
- **Sorrel (`7/7` art/framing PASS; `7/7` blocking alpha-matte halo + 1 speck):** 2 clean pointed elf ears, fuller bust + more cleavage, high hip slit matching Jeremy's red line on `t5372u-party-style-master.jpg`, glowing amber staff with clean prongs & zero haze, clean 5-finger hands, mid-thigh crop. **HOLD defect:** ~`1 px` pale gray/white matte fringe outside dark brown hair outline (`30.9–33.0%` bright semi-alpha edge pixels) on all 7 files (`sorrel-angry.png`, `sorrel-calm.png`, `sorrel-happy.png`, `sorrel-sad.png`, `sorrel-shock.png`, `sorrel-thinking.png`, `sorrel-tired.png`), plus faint `7-px` stray alpha island (`alpha 11–14`) at `x=597–600, y=394–397` on `sorrel-sad.png`.

## Required Fix Before Shipping to Eve (Fast Deterministic Post-Process — Do NOT Regenerate Art)
1. Run edge-color decontamination / dark-matte fringe cleanup on all 5 `brunn/*.png` and all 7 `sorrel/*.png` (target `<5%` bright low-saturation semi-alpha edge metric, matching Hero/Mira).
2. Remove the `7-px` stray speck on `sorrel-sad.png` (`x=597–600, y=394–397`) and the `6` tiny `5–12 px` detached hair specks on `mira/{angry,calm,laugh,scared,shock,thinking}.png`.
3. Rebuild contact sheets and `SHA256SUMS.txt` (`32/32 OK`).

## Checked vs. Not Checked
- **Checked:** `SHA256SUMS.txt` (`32/32 OK`), exact `768×1024` `RGBA` across all `28/28` individual PNGs, direct visual inspection of all 28 individual PNGs across Track 1 & Track 2 + direct Themis visual inspection of master ref & all 4 character calm frames, dark/magenta edge-zoom composites, connected-component debris scan, halo percentage metrics.
- **Not Checked:** Live in-game dialogue-box rendering on S24 Ultra.
