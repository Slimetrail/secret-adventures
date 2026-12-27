# WO-SA-T5372U-PORTRAITS-QA — Track 1 (Integrity/Alpha + Mira 9 + Brunn 5)

QA · Functional Testing · 2026-12-24 ~11:05 AM ET · read-only inspection
Target: `/workspace/projects/secret-adventures/art-portraits-t5372u/` (no file in it was modified)
Master reference: `/workspace/projects/secret-adventures/refs/t5372u-party-style-master.jpg`
Derived crops/composites: `/tmp/t5372u-qa/`

## Overall Verdict: **FAIL**

Two blocking defects:
1. **All 9 Mira portraits show thigh-high boots and the thigh/garter/dagger area below the knees' upper region** — the crop runs down to mid-thigh/boot tops at the bottom edge (y=1023). The rule is "strictly just above the knees, ZERO boots, nothing below knees". FAIL on framing for 9/9.
2. **All 5 Brunn portraits have a light grey/white outline halo** around the silhouette (visible on the dark and magenta composites around the hammer head, haft, hair, shoulders, arms). Bright-low-saturation fringe = 36.8–37.5% of semi-transparent edge pixels (Mira 1.7–3.0%, Hero 1.6–3.8% for comparison). FAIL on "zero fringe/halo" for 5/5.

## 1. Integrity & Alpha Gate

- `sha256sum -c SHA256SUMS.txt` at start: **32/32 OK**. At end: see bottom.
- Directory: 32 entries = SHA256SUMS.txt + 4 contact sheets (RGB) + 28 individual PNGs.
- The 28 individual PNGs: brunn 5 (angry, calm, sad, shock, tired), hero 7 (calm, happy, sad, scared, shock, thinking, tired), mira 9 (angry, calm, happy, laugh, sad, scared, shock, thinking, tired), sorrel 7 (angry, calm, happy, sad, shock, thinking, tired).
- brunn/ contains no thinking/scared/happy/laugh files — **omission confirmed**.

| File | Size | Mode | Transparent % | Top/Left/Right border non-transparent | Bottom-edge non-transparent (crop cut) | Components (alpha>8) | Detached islands ≥5px | Bright low-sat fringe % of semi-transparent |
|---|---|---|---|---|---|---|---|---|
| brunn-angry | 768×1024 | RGBA | 49.72 | 0/0/0 | 417 | 1 | none | 37.48 |
| brunn-calm | 768×1024 | RGBA | 49.73 | 0/0/0 | 417 | 1 | none | 37.16 |
| brunn-sad | 768×1024 | RGBA | 49.73 | 0/0/0 | 417 | 1 | none | 37.50 |
| brunn-shock | 768×1024 | RGBA | 49.74 | 0/0/0 | 417 | 1 | none | 36.83 |
| brunn-tired | 768×1024 | RGBA | 49.69 | 0/0/0 | 417 | 1 | none | 37.48 |
| hero-calm | 768×1024 | RGBA | 50.11 | 0/0/0 | 603 | 1 | none | 2.52 |
| hero-happy | 768×1024 | RGBA | 49.97 | 0/0/0 | 603 | 1 | none | 3.49 |
| hero-sad | 768×1024 | RGBA | 50.12 | 0/0/0 | 603 | 1 | none | 2.02 |
| hero-scared | 768×1024 | RGBA | 50.14 | 0/0/0 | 556 | 1 | none | 1.56 |
| hero-shock | 768×1024 | RGBA | 50.04 | 0/0/0 | 603 | 1 | none | 3.39 |
| hero-thinking | 768×1024 | RGBA | 50.03 | 0/0/0 | 603 | 1 | none | 3.78 |
| hero-tired | 768×1024 | RGBA | 50.01 | 0/0/0 | 603 | 1 | none | 3.46 |
| mira-angry | 768×1024 | RGBA | 67.64 | 0/0/0 | 181 | 2 | 1 × 11 px | 3.02 |
| mira-calm | 768×1024 | RGBA | 64.92 | 0/0/0 | 178 | 2 | 1 × 7 px | 1.74 |
| mira-happy | 768×1024 | RGBA | 64.77 | 0/0/0 | 177 | 1 | none | 2.19 |
| mira-laugh | 768×1024 | RGBA | 66.42 | 0/0/0 | 178 | 2 | 1 × 9 px | 1.99 |
| mira-sad | 768×1024 | RGBA | 67.17 | 0/0/0 | 178 | 1 | none | 1.87 |
| mira-scared | 768×1024 | RGBA | 67.23 | 0/0/0 | 178 | 3 | 1 × 5 px (+1 × 2 px) | 1.95 |
| mira-shock | 768×1024 | RGBA | 65.29 | 0/0/0 | 178 | 2 | 1 × 11 px | 1.85 |
| mira-thinking | 768×1024 | RGBA | 67.16 | 0/0/0 | 178 | 2 | 1 × 12 px | 2.34 |
| mira-tired | 768×1024 | RGBA | 66.58 | 0/0/0 | 179 | 1 | none | 1.93 |
| sorrel-angry | 768×1024 | RGBA | 53.83 | 0/0/0 | 547 | 2 | 1 × 4875 px | 32.97 |
| sorrel-calm | 768×1024 | RGBA | 53.84 | 0/0/0 | 547 | 2 | 1 × 4875 px | 30.91 |
| sorrel-happy | 768×1024 | RGBA | 53.85 | 0/0/0 | 547 | 3 | 1 × 4872 px | 30.88 |
| sorrel-sad | 768×1024 | RGBA | 54.73 | 0/0/0 | 547 | 3 | 4871 px + 7 px | 32.28 |
| sorrel-shock | 768×1024 | RGBA | 53.85 | 0/0/0 | 547 | 2 | 1 × 4873 px | 30.85 |
| sorrel-thinking | 768×1024 | RGBA | 54.60 | 0/0/0 | 547 | 2 | 1 × 4875 px | 31.23 |
| sorrel-tired | 768×1024 | RGBA | 56.45 | 0/0/0 | 547 | 2 | 1 × 4880 px | 31.82 |

Contact sheets (checksum-covered, not portraits): brunn_contact_sheet 1248×1290 RGB, hero 1664×1268 RGB, mira 1248×1822 RGB, sorrel 1656×1290 RGB.

Gate findings:
- 28/28 are 768×1024 RGBA. **PASS**
- Top/left/right borders: 0 non-transparent pixels on all 28. **PASS**. Bottom edge is the intended crop cut (character continues off the bottom), reported separately.
- Detached islands: Mira has tiny specks (5–12 px, 2–3 px away from the body) near the hair/shoulder on the viewer's right around x 571–588, y 392–395 in angry, calm, laugh, scared, shock, thinking. Zoomed on magenta (`/tmp/t5372u-qa/mira_islands_zoom.png`) they look like stray hair-tip/edge specks — minor, listed as defects. Sorrel has a large detached ~4.87k px component on all 7 (plus a 7 px speck on sorrel-sad); Sorrel is outside Track 1's visual scope, flagged only, not judged. Hero/Brunn: none.
- Halo: Brunn (36.8–37.5%) and Sorrel (30.9–33.0%) are far above Mira/Hero (~2–4%). Brunn halo confirmed visually (see below). Sorrel halo not visually judged (out of Track 1 scope).
- Mira fringe metric low; Mira hair-edge zooms on dark/magenta show clean edges.

## 2. Master reference (read first)

Four-character party, anime style with soft cel shading and detailed rendering, warm sunset fantasy background. Left: Brunn, red-haired dwarf, long red beard in thick braids with bands/clasps, heavy steel plate, big stone-headed war hammer held up. Centre-left: Hero, brown-haired young man in blue cape and plate with sword. Centre-right: Sorrel, white-haired elf in green with staff. Right: Mira, catgirl with brown hair, two brown cat ears with white inner tufts, gold hair ornament with blue gem, brown leather crop top, shorts, belts/pouches, fingerless gauntlets, thigh straps, thigh daggers, cat tail. (The master's Mira does wear tall boots; the portrait rule from the work order / Jeremy 2026-11-26 t3883u is nevertheless "nothing below the knees, no boots", so boots in portraits are a defect against that rule.)

## 3. Per-file table — Mira (9) and Brunn (5)

| File | Framing (above knees, no boots) | Ears / Beard | Hands / Weapon / Outfit | Mood | Alpha / Halo | Verdict |
|---|---|---|---|---|---|---|
| mira-angry | FAIL – boots + thigh straps/daggers, cut mid-thigh | PASS – 2 cat ears on top, no side ears | PASS – arms crossed, gloved hands no extra digits seen; r6y brown leather crop top, shorts, daggers, tail | PASS – frown, narrowed eyes | PASS edges; minor 11 px detached speck | **FAIL** |
| mira-calm | FAIL – boots visible | PASS | PASS – hand on hip, relaxed hand; outfit consistent | PASS – soft smile | PASS edges; minor 7 px speck | **FAIL** |
| mira-happy | FAIL – boots visible | PASS | PASS – peace sign, 2 raised fingers, no extra digits; outfit consistent | PASS – cheerful open smile | PASS; no speck | **FAIL** |
| mira-laugh | FAIL – boots visible | PASS | PASS – hand to cheek, other on belly; outfit consistent | PASS – eyes closed laughing | PASS; minor 9 px speck | **FAIL** |
| mira-sad | FAIL – boots visible | PASS | PASS – hands clasped in front, fingers OK; outfit consistent | PASS – downturned mouth, sad brows | PASS; no speck | **FAIL** |
| mira-scared | FAIL – boots visible | PASS | PASS – fists raised to chest; outfit consistent | PASS – worried grimace | PASS; minor 5 px + 2 px specks | **FAIL** |
| mira-shock | FAIL – boots visible | PASS | PASS – both hands raised open, spread fingers, no extra digits seen | PASS – wide eyes, open mouth | PASS; minor 11 px speck | **FAIL** |
| mira-thinking | FAIL – boots visible | PASS | PASS – finger to chin, arm folded; outfit consistent | PASS – thinking glance up | PASS; minor 12 px speck | **FAIL** |
| mira-tired | FAIL – boots visible | PASS | PASS – hand behind neck, other down; outfit consistent | PASS – half-lidded, weary mouth | PASS; no speck | **FAIL** |
| brunn-angry | PASS – cut at hips/upper skirt, no knees/boots | PASS – 3 thick woven braids with metal clasps, not a lump | PASS – gloved grip on straight haft, gauntlet fist at hip | PASS – bared teeth snarl | **FAIL – light halo outline** | **FAIL** |
| brunn-calm | PASS – same crop | PASS – braids + clasps | PASS – grip/haft straight | PASS – stern, no smile | **FAIL – light halo** | **FAIL** |
| brunn-sad | PASS – same crop | PASS – braids + clasps | PASS | PASS – downturned, sombre | **FAIL – light halo** | **FAIL** |
| brunn-shock | PASS – same crop | PASS – braids + clasps | PASS | PASS – wide eyes, open mouth | **FAIL – light halo** | **FAIL** |
| brunn-tired | PASS – same crop | PASS – braids + clasps | PASS | PASS – heavy lids, weary | **FAIL – light halo** | **FAIL** |

Totals: Mira 0/9 pass, Brunn 0/5 pass. 0/14 pass.
Brunn body/pose is nearly identical across the 5 moods; only the face changes. Not a defect under the brief, noted.

## 4. Defect list

Blocking:
- mira-angry.png, mira-calm.png, mira-happy.png, mira-laugh.png, mira-sad.png, mira-scared.png, mira-shock.png, mira-thinking.png, mira-tired.png — thigh-high boots and leg/thigh area below the knee region visible; crop extends to about mid-thigh at bottom edge, violating "just above the knees, ZERO boots, nothing below knees".
- brunn-angry.png, brunn-calm.png, brunn-sad.png, brunn-shock.png, brunn-tired.png — light grey/white halo/outline around silhouette (fringe metric 36.8–37.5% vs ~2–4% on Mira/Hero).

Minor:
- mira-angry (11 px), mira-calm (7 px), mira-laugh (9 px), mira-scared (5 px + 2 px), mira-shock (11 px), mira-thinking (12 px) — tiny detached speck near hair/shoulder on viewer's right (x≈571–588, y≈392–395).

Out of Track 1 visual scope, flagged from the gate only:
- sorrel-* (7) — high bright-fringe metric 30.9–33.0% and a detached ~4.87k px component on each; sorrel-sad also a 7 px speck. Not visually judged here.

## 5. Checked vs Not Checked

Checked:
- sha256 of all 32 files (start and end).
- Size/mode, border alpha, component/island analysis, fringe metric for all 28 individual PNGs.
- Master reference viewed.
- All 9 Mira and all 5 Brunn individual PNGs viewed in full via Read, plus dark/magenta composites and zoom crops (Mira head/side-of-head, lower body, hands, edge, specks; Brunn beard, hammer hand, hip hand, edge).
- Brunn omissions (thinking/scared/happy/laugh) confirmed absent.

Not checked:
- Hero and Sorrel visual content (other track), apart from the alpha/gate numbers.
- Contact sheets' visual content (not required).
- In-game rendering/integration of the portraits.
- Finger counts on gloved/partly occluded hands are judged visually only; no pixel-level finger segmentation.

## 6. Door lesson (for Themis to log)

- Problem: Portraits delivered as "above-knee" crops still contained boots on Mira, and Brunn carried a light outline halo.
- Attempt: Ran checksum + alpha/border/component/fringe metrics on all 28 PNGs, then viewed every Mira and Brunn PNG individually plus zoomed crops.
- Result: FAIL — Mira 9/9 framing/boots, Brunn 5/5 halo; integrity 32/32 OK.
- Lesson: A numeric fringe metric separates clean cutouts (Mira/Hero ~2–4%) from haloed ones (Brunn/Sorrel ~31–37%); pair it with dark/magenta composites, and check the lower crop against the no-boots rule explicitly on every mood.
