# WO-SA-V114-QA-DELTA — Secret Adventures v114 delta re-check (Edge Case & Crash Hunting)

Date: Sat Dec 19, 2026, ~8:20 AM ET. Target: /workspace/projects/secret-adventures/ (HEAD 07933e528eeba4289fbb6575e7faee3a7baee5e9). Read-only.
Viewport 412x915, DPR 2, touch + mobile, headless Chrome.

## Verdict
- Check 1 Hash/Syntax/R2/Tier lists: **PASS**
- Check 2 D1 Title overlap: **PASS** (0 px overlap, all 10 pairs, both with-save and fresh)
- Check 3 D2 anchors.json partial-offline: **PASS for anchors.json** (0 anchors failures, anchors served 200 offline), but **1 non-anchor offline failure**: music/maze_zone4.mp3 net::ERR_FAILED (1 console.error + 1 requestfailed).
- Overall: **PASS on D1, D2 anchors, hashes/R2, with one caveat** (zone-4 music offline miss, see below). If the gate is read as "0 requestfailed of any URL", Check 3 is not clean.

## 1. Hash & syntax
| file | sha256 prefix | expected | match |
|---|---|---|---|
| index.html | ae8281add850 | ae8281add850 | yes |
| sw.js | 95f4dd08fd6b | 95f4dd08fd6b | yes |
| boot.js | 7a2a78261e50 | 7a2a78261e50 | yes |
| intro.js | cd4d732212cd | cd4d732212cd | yes |
| party.js | e2be37a1653e | e2be37a1653e | yes |

- node --check: sw.js OK, boot.js OK, intro.js OK, party.js OK.
- R2: "SlimeTrail Productions" (plural): index.html 2 occurrences (line 206 splash aria-label + alt), intro.js 3 occurrences (line 101 CREDIT_LINES). Singular "SlimeTrail Production" (not followed by s): 0 in both.
- MEDIA_TIER1 length 167, contains art6/gear/anchors.json: yes. MEDIA_TIER2 length 420, contains anchors.json: no. boot.js off.total = 420.

## 2. D1 Title screen (12 rAF settle)
With seeded save (fixture tests/fixtures/t3335u_saves/3c6b766-z4.json), screenshot 01_title_delta_412x915.png. Load Game enabled. Continue also shown.
| button | x | y | w | h | top | right | bottom | left |
|---|---|---|---|---|---|---|---|---|
| Continue #ititle-cont | 12.37 | 723 | 123.75 | 52 | 723 | 136.12 | 775 | 12.37 |
| Load Game #ititle-load | 144.12 | 723 | 123.77 | 52 | 723 | 267.88 | 775 | 144.12 |
| New Game #ititle-new | 275.88 | 723 | 123.75 | 52 | 723 | 399.63 | 775 | 275.88 |
| Install app .iinst | 22 | 797 | 180 | 44 | 797 | 202 | 841 | 22 |
| Check for update .iupd | 210 | 797 | 180 | 44 | 797 | 390 | 841 | 210 |
| Download All for Offline .ioff | 22 | 849 | 368 | 44 | 849 | 390 | 893 | 22 |

Pairwise overlap area, 5 buttons (10 pairs): all 0 px^2. Continue vs each of the 5: all 0 px^2. Vertical gap CTA row bottom 775 -> utility top 797 = 22 px; utility bottom 841 -> Download top 849 = 8 px; horizontal gaps 8 px.
Hit test .iupd center (300, 819): elementFromPoint = BUTTON.iupd "Check for update"; inside .iupd = true; inside #ititle-new = false.
Fresh (no save), screenshot 01b_title_fresh_no_save_412x915.png: Load Game visible but disabled (12.37,723,189.62x52), New Game (209.99,723,189.64x52), utility buttons same as above; all 10 pairs 0 px^2; hit test (300,819) -> .iupd.
Horizontal scroll: scrollWidth 412 = clientWidth 412. Title console.error/pageerror/requestfailed/HTTP>=400: 0/0/0/0 in both cases.
Visual check of both PNGs: buttons separated, no overlap seen.

## 3. D2 partial offline (Tier-2 Download All NOT started)
- SW ready, active state "activated". Caches before offline: sa-code-v114 = 64 entries, sa-media-v1 = 217 entries. art6/gear/anchors.json in sa-media-v1: yes (not in sa-code-v114).
- SOTA_OFFLINE status before offline: cached 0/420, downloading false.
- context offline, reload: navigator.onLine false, SW controller = sw.js, title opened. Caches unchanged (64 / 217), anchors still in sa-media-v1.
- Continue -> game (party Tess, Mira, Sorrel) -> #partyb -> Party screen (SOTA.rpg.ui() = "party"). Screenshot 02_partial_offline_party_412x915.png: 3 portraits and gear text render.
- Offline fetch of art6/gear/anchors.json: status 200, JSON parsed, 5 top-level keys. Broken images on Party: 0.
- Counts during offline reload + Party:
  - console.error: 1 — "Failed to load resource: net::ERR_FAILED" for music/maze_zone4.mp3
  - pageerror: 0
  - requestfailed: 1 — music/maze_zone4.mp3 net::ERR_FAILED
  - anchors.json failures: 0 (requestfailed 0, console 0)
  - HTTP >= 400: 0
- music/maze_zone4.mp3 is in MEDIA_TIER2 (not Tier-1), so with Download All never started it is not cached and fails offline. Party button read "Resume Offline Pack (50/420 · 12%)", which suggests some Tier-2 items were cached at runtime during play, but not this track. Online phase counts: 0 errors. This is outside the anchors fix; whether uncached Tier-2 audio should fail silently offline is for Themis to judge.

## Housekeeping
- Server: ThreadingHTTPServer on 127.0.0.1:51941, run as a thread inside the probe script (PID 2685630); stopped in finally. Port 51941 closed afterwards, PID gone.
- Repo files: sha256 of all 1520 non-.git, non-audit-v114-delta files identical before/after. git status differs only by the new untracked audit-v114-delta/ directory. No git writes, no pushes, Door not touched.
- Script: /workspace/sa-delta-work/delta.py (outside repo).

## Not checked
- Character sheet tap on Party (portraits/gear were visible on the Party list itself).
- Landscape, other viewports, interrupted Download All, full download, save integrity (out of delta scope).

