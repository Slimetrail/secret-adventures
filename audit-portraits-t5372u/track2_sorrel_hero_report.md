# WO-SA-T5372U-PORTRAITS-QA — Track 2: Sorrel 7 + Hero 7
QA · Regression Testing · 2026-12-24 (ET) · read-only inspection

## Overall verdict: **FAIL**
All 7 Sorrel portraits carry a thin pale grey/olive fringe (~1 px, semi-transparent edge pixels) along the blonde-hair silhouette, visible on the magenta composite at zoom and on the dark composite. The checklist requires clean alpha == 0 transparency with zero fringe or halo, so all 7 Sorrel files fail (minor severity). sorrel-sad.png also has one faint stray alpha island.
All 7 Hero portraits PASS.

## Per-file table
All 14: exactly 768×1024, mode RGBA. Border non-zero alpha is ONLY on the bottom row (figure intentionally cropped at the bottom edge); top/left/right borders and all four 20×20 corners = 0 non-zero alpha. RGB under alpha==0 is 0 (no hidden background colour).

| File | Size/Mode | Semi px (1≤a≤200) | Alpha comps | Framing | Anatomy / features | Mood | Verdict | Defects |
|---|---|---|---|---|---|---|---|---|
| sorrel-angry.png | 768×1024 RGBA | 9402 | 2 (body + floating staff crystal, by design) | above knees, mid-thigh crop, no boots | 2 pointed elf ears; bust/cleavage matches master; high hip slit present; staff prongs clean, no haze; hands 5 fingers | stern/angry frown OK | **FAIL** | pale fringe on hair silhouette |
| sorrel-calm.png | 768×1024 RGBA | 9681 | 2 | OK | OK (as above) | neutral calm OK | **FAIL** | pale fringe on hair silhouette (pixel x=385: edge px [215,205,194,a174] lighter than inner outline [119,101,85]) |
| sorrel-happy.png | 768×1024 RGBA | 9531 | 2 | OK | OK | slight smile OK | **FAIL** | pale fringe on hair silhouette |
| sorrel-sad.png | 768×1024 RGBA | 8744 | 3 | OK | OK; sad hand on chest, fingers OK | sad, downturned OK | **FAIL** | pale fringe on hair silhouette; stray 7-px faint island at (597–600, 394–397), right hair gap, alpha 11–14, dark grey-brown, near-invisible |
| sorrel-shock.png | 768×1024 RGBA | 9614 | 2 | OK | OK | wide eyes / open mouth OK | **FAIL** | pale fringe on hair silhouette |
| sorrel-thinking.png | 768×1024 RGBA | 8557 | 2 | OK | OK; chin hand OK | thinking pose OK | **FAIL** | pale fringe on hair silhouette |
| sorrel-tired.png | 768×1024 RGBA | 8716 | 2 | OK | OK; temple hand OK | half-lidded tired OK | **FAIL** | pale fringe on hair silhouette |
| hero-calm.png | 768×1024 RGBA | 4581 | 1 | above knees, thigh crop | plate armor + blue cape consistent; sword down at left, blade straight, gold crossguard + blue gem; gauntlet hands OK | serious calm OK | PASS | none found |
| hero-happy.png | 768×1024 RGBA | 5219 | 1 | OK | consistent; blade straight; left hand on hip OK | slight smile OK | PASS | none found |
| hero-sad.png | 768×1024 RGBA | 4508 | 1 | OK | consistent; blade straight | sad OK | PASS | none found |
| hero-scared.png | 768×1024 RGBA | 4705 | 1 | OK | consistent; sword raised, blade straight, tip clean, gem/crossguard OK; both hands on hilt OK | scared/tense OK | PASS | none found |
| hero-shock.png | 768×1024 RGBA | 5142 | 1 | OK | consistent; blade straight | shock OK | PASS | none found |
| hero-thinking.png | 768×1024 RGBA | 5192 | 1 | OK | consistent; blade straight; chin hand OK | thinking OK | PASS | none found |
| hero-tired.png | 768×1024 RGBA | 5248 | 1 | OK | consistent; blade straight; hand at head OK | tired OK | PASS | none found |

Semi-transparent pixel counts are mostly legitimate anti-aliasing; the Sorrel counts are higher partly because blonde hair edges are light. Light semi pixels near the background: Sorrel calm 2746 / sad 2622 vs Hero calm 33 / scared 24 — consistent with the visible pale Sorrel fringe. Hero edges looked clean on magenta.

## Defect list
1. sorrel-angry.png — pale ~1 px fringe along hair silhouette (minor).
2. sorrel-calm.png — same fringe (minor).
3. sorrel-happy.png — same fringe (minor).
4. sorrel-sad.png — same fringe (minor) + stray faint 7-px alpha island at x 597–600, y 394–397 (minor).
5. sorrel-shock.png — same fringe (minor).
6. sorrel-thinking.png — same fringe (minor).
7. sorrel-tired.png — same fringe (minor).
Fix direction (not applied): edge-colour decontamination / matte clean-up on Sorrel hair edges; remove the sad island.

## Notes
- Sorrel hip slit: present on all 7, opening high at the hip just below the belt and running down the thigh beside the garter; consistent with Jeremy's red line on the master. Not flagged.
- Sorrel staff: floating amber crystal between clean prongs, no haze/blob on magenta. The crystal is a separate alpha component by design, not a stray.
- Sorrel poses are near-identical across moods; mood differences are facial plus one arm. Each reads as its filename mood.

## Read-only proof
SHA-256 of all 14 PNGs before == after (diff identical). Before list in /workspace/scratch/wo-sa-t5372u-track2/before.sha256, after in after.sha256. No file in art-portraits-t5372u/ or refs/ was modified. Door not touched. status/current.md not edited.

## Checked
- Master reference read.
- All 14 individual PNGs read individually.
- Dimensions/mode, border/corner alpha, semi-alpha counts, connected components, RGB under transparent pixels.
- Dark #111118 and magenta #ff00ff composites for all 14; zoom crops of Sorrel hair top/edges, staff, sad island, slit (all 7), ears, hands; Hero sword/hilt crops and hair edge.

## Not checked
- Contact sheets not used as evidence.
- Pixel-exact finger counts on armored Hero gauntlets (segments counted visually only).
- Hero pommel is partly hidden by the gauntlet on downward-sword frames; only the visible hilt/crossguard/gem checked there.
- In-game rendering of the portraits.

## Door lesson
Check light-haired cut-outs (Sorrel) for fringe with magenta composites plus zoom and edge-pixel sampling; a full-frame look misses a 1-px pale rim. A separate alpha component is not automatically a stray — the floating staff crystal is by design; check size and location before flagging.
