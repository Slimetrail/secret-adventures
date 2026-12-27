# Secret Adventures — 2D UI polish vertical slice: design tokens

Work order `WO-SA-2D-UI-MOCKUP-VSLICE` (Jeremy t2953u, 2026-12-19). Mockup only; no live runtime file was changed.
Target: Samsung S24 Ultra portrait, 412 × 909 CSS px (the mockup screens are drawn at 412 × 909 and scaled ×1.7136 on the sheet). All px below are CSS px.
Status: proposal for Jeremy's review. Nothing is wired until he approves the slice.

Sheet: `sa_2d_ui_before_after.png` (this folder).

## 1. Colour palette

| Token | Hex | Use |
|---|---|---|
| `--sa-bg-0` | `#0C0F15` | screen base (inventory) |
| `--sa-bg-1` | `#1D2230` | inventory top glow |
| `--sa-slate-800` | `#161A22` | slot / cell fill, bottom |
| `--sa-slate-700` | `#222834` | slot / cell fill, top |
| `--sa-slate-650` | `#1A1E27` | panel fill, bottom |
| `--sa-slate-600` | `#262C38` | panel fill, top |
| `--sa-line` | `#4A5262` | 1 px hairline border on panels, buttons, tabs |
| `--sa-line-soft` | `#454D5C` | 1 px hairline on slots and bag cells |
| `--sa-line-dim` | `#3A4150` | dividers, bar tracks |
| `--sa-bevel-hi` | `rgba(236,228,210,.10)` | inset top highlight (1 px) |
| `--sa-bevel-lo` | `rgba(0,0,0,.45)` | inset bottom shade (1 px) |
| `--sa-shadow` | `0 2px 6px rgba(0,0,0,.45)` | panel drop shadow |
| `--sa-parchment` | `#EFE4C8` → `#E2D2AC` | parchment buttons (Back, Skills tab) |
| `--sa-parchment-edge` | `#8C7444` | parchment border; filled-slot border |
| `--sa-ink` | `#2A2118` | text on parchment |
| `--sa-text` | `#ECE4D2` | primary text on slate |
| `--sa-text-strong` | `#F1E6C8` | names, titles, stat values |
| `--sa-text-muted` | `#AEB6C4` | labels, secondary text |
| `--sa-text-soft` | `#C9CDD6` | slot labels, dock captions |
| `--sa-gold` | `#E2B85A` | active turn, selected, target highlight |
| `--sa-gold-btn` | `#B8923F` | primary action border (Attack, Equip, Spend) |
| `--sa-gold-text` | `#F3D98A` / `#F7E3A6` | gold labels / primary action text |
| `--sa-gold-fill` | `#3A3220` → `#221C12` | active tab / selected chip fill |
| `--sa-brass` | `#C9B27A` | section labels, round chip |
| `--sa-hp` | `#E0584F` → `#B8352F` | HP bar fill |
| `--sa-hp-text` | `#FFB0A8` | HP numbers |
| `--sa-mp` | `#5B8DEF` → `#3358B8` | MP bar fill |
| `--sa-mp-text` | `#AFC6FF` | MP numbers |
| `--sa-up` | `#86D98A` | stat preview gain |
| `--sa-down` | `#FF8F84` | stat preview loss, Drop |
| `--sa-track` | `#14171E` | HP/MP/weight bar track |
| `--sa-weight` | `#D9B25A` → `#A8863A` | backpack weight bar |
| disabled | element at 45–50% opacity, dashed border kept | dead party tab (`opacity:.5`), empty bag cell (`opacity:.45`, dashed) |

Contrast notes (checked by eye on the rendered sheet, not measured): ivory and parchment text sit on dark slate; HP numbers are light rose and MP numbers light blue on slate; the gold active-turn frame is the only gold outline in combat besides the chosen target, so the turn reads first. Muted text `#AEB6C4` is used only for labels, never for values.

## 2. Borders and framing

- Hairline: `1px solid` border. No 2–4 px slabs, no 2.5 px ink outlines, no dashed 2.5 px borders.
- Bevel: `inset 0 1px 0` top highlight + `inset 0 -1px 0` bottom shade + soft drop shadow.
- Selected / active: border switches to `--sa-gold` plus `0 0 0 1px #E2B85A` (a second hairline, not a thick ring) and a soft gold glow. Active party tab also gets `inset 3px 0 0 #E2B85A` as a turn stripe.
- Radii: 12 px dock and phone-level panels, 10 px doll/stats/info panels, 8 px buttons, tabs, chips, 7 px slots and bag cells, 6 px nameplates.
- Party tabs keep the live right-edge anchor (flush right, rounded on the left only).
- Empty slots/cells: dashed 1 px `--sa-line-soft`. Potions belt: dashed 1 px `#8C7444` (live uses dotted for the belt).

## 3. Spacing and S24 Ultra portrait grid

- Safe areas: respect `env(safe-area-inset-top/bottom)`; status bar band 26 px at top; gesture bar 4 px pill at bottom.
- Screen side margin: 12 px (dock 8 px).
- Panel padding: 8 px (dock, doll), 6–10 px (stats, info).
- Gap between tap targets: 6 px (actions, targets, switcher, bag, slots).
- Combat, top to bottom: log strip (top 32, height 40) → party tabs (top 84, right edge) → scene with foe nameplates → bottom action dock (left/right 8, bottom 10).
- Combat dock (thumb zone): caption row, 3 × 2 action grid (56 px tall each), target section header with Back (48 px), target row (52 px).
- Inventory, top to bottom: header (top 32, 48 px) → member switcher (top 86, 54 px) → doll (top 148, 236 px) → stats (top 392) → Skills row (top 508, 48 px) → selected-item panel (top 564, 128 px) → backpack header (top 700) → bag grid (top 726). Whole sheet fits one screen with no scroll.

## 4. Typography

- UI face: `Inter, system-ui, sans-serif`, `font-variant-numeric: tabular-nums` everywhere numbers appear (HP/MP, stats, weight, counts).
- Display face: `Cinzel, serif` for the inventory character name (24 px / 700) and the sheet title.
- Combat log: `'Crimson Text', Georgia, serif` 15 px / 600.
- Scale: screen title 24 · action labels 14 / 700 · party tab name 13 / 700 · HP/MP values 11 / 600 · foe nameplate 12 / 700 · section labels 11–12 / 700, letter-spacing .08–.12em · stat rows 12 · slot and cell labels 9–10 / 600 · switcher sub-line 9.
- Live game uses Georgia for these screens; the refined slice swaps body text to Inter for crisper small sizes and keeps a serif for titles and the log.

## 5. Touch targets (minimum 48 px)

| Element | Size |
|---|---|
| Combat action (Defend, Attack, Skill, Spells, Items, Run) | ~124 × 56 |
| Combat target chip | ~124 × 52 |
| Combat Back | ≥ 84 × 48 |
| Party tab (tap opens the menu for the active member) | 150 × 58 (active 172 × 58); live minimum is 44 |
| Inventory Back | 76 × 48 |
| Member switcher chip | ~92 × 54 |
| Equipment slot | 60 × 52 |
| Potions belt chip | ≥ 64 × 48 |
| Skills tab | 112 × 48 |
| Spend points | ~130 × 48 |
| Drop / Give / Equip / Use | ≥ 64 × 48 |
| Bag cell | ~60 × 52 |

## 6. Element parity checklist

Live sources read: `index.html` (inline CSS), `skills-tab.css`, `party.js` (fight build `startFight`, `drawParty`, `heroMenu`, `slideTree`, `endFight`, fight canvas labels/HP bars in `loop`; character sheet `charScreen`, `cmpPanel`, `equipCompare`; party list `partyScreen`; injected `sceneCSS`), `item-icons.js` (icon source).

### Combat
| Live element | Where in live | Refined component |
|---|---|---|
| Fight scene canvas `#fcv` (zone backdrop, torches, foes left, party right) | party.js `loop` | kept as the scene; refined screen adds only overlays |
| Combat log `.s4log` / `#flog` | "Goblin, Orc, Fairy appear!" | log strip with a ROUND chip |
| Foe name drawn on canvas + foe HP bar (no number) | `loop` fillText + rects | foe nameplate: name, HP x/y, HP bar; chosen target gets gold frame |
| Foe status word (zone 4: shields others / shielded / enraged) | `monTagText` | optional tag line on the nameplate (not shown in the zone 2 sample) |
| Party name tabs `.s4pr` / `.s4nl`, stacked in turn order | `drawParty`, `turnOrder` | party tabs, same right-edge stack |
| Active-turn tab `.now`, `‹` arrow, turn marker over sprite | CSS `.s4pr.now`, `loop` | TURN badge + gold bevel + turn stripe; gold marker over the active sprite kept |
| "· hidden" (Smoke Veil) | `drawParty` | kept on the tab |
| Dead member `.dead` | CSS | dimmed tab |
| HP bar + MP bar `.s4bars` | `drawParty` | thicker 5 px bars |
| "HP x/y" / "MP x/y" `.s4vals` | `drawParty` | kept, tabular numerals |
| Menu: Defend, Attack, Skill, Spells, Items, Run | `heroMenu` | six-button bottom dock (Skill/Spells only when the member has them, as live) |
| Sub-menus: targets "Name · HP", skills "Name R2 5MP", heal targets, items "Name xN", revive "Wake Name" | `slideTree` | target row under the dock with Back; same labels |
| Skill icons in menu, item icons in menu | `skMenuIc`, `withIc` | kept on sub-menu rows (target row shows foe art) |
| End panel: Victory! / You got away., Continue, +XP +gold, Found items, level-up note, level-up popup | `endFight`, `lvlPopup` | not drawn in this slice (mid-fight state shown); use the same panel tokens |

### Inventory (character sheet)
| Live element | Refined component |
|---|---|
| Header: member name + Back | header with name, Gold chip, 48 px parchment Back |
| Member switcher `.s4pick` (portrait, name, class Lv) | 4-chip switcher, selected chip gold |
| Doll left: Helmet, Chest, Gloves, Boots | 60 × 52 slots |
| Doll figure `figure(c)` | kept (live figure art) |
| Doll right: Weapon, Off-hand, Ring, Ring, Potions N (belt, display only) | 4 slots + Potions belt chip on the figure |
| Slot states: full, sel, ok (fits), no (cannot equip), empty | full = brass edge, sel = gold; ok/no use `--sa-up` / dashed dim |
| Stats: HP, MP, Level, XP next, STR, STA, CON, MAN, CRIT, ATK, MAG, DEF, Armor, Race | 3-column stat grid |
| Skills paper tab, picks dot, side line "Skills: …" | parchment Skills tab + side line |
| Spend N points / Change points, Pick skill (N) | gold-outline button |
| Weapon poisoned note | info line under stats when present |
| Info panel: nothing selected hint; slot selected → fitting items with preview, Take off; item selected → name, count, kg, kind, quick stats, description, preview, Equip / Use / Eat / Apply to weapon / Drop / Give | selected-item panel with icon, meta, preview, 48 px actions |
| Compare dialog "Equip X?" with stat rows, Cancel / Confirm | same panel tokens (not drawn) |
| Backpack · Weight x / y kg + weight bar | backpack header with weight bar |
| Bag grid `.s4sq` with icon, name, ×N count, empty cells to 12 | 6-column grid, 52 px cells, count badge |
| Gold | shown on the Party list in live; added to the sheet header as a summary chip [INVENTED placement] |

Out of scope and untouched: puzzles, rooms, dialogue (t2905u), the Party list page, shops, camp, Skills panel internals.

## 7. Not checked

- Not run on a physical S24 Ultra; rendered in headless Chrome.
- Contrast ratios not measured numerically.
- Only the mid-fight target state and the item-selected inventory state are drawn; end-of-fight, compare dialog, Give list and Skills panel open state are not drawn.
- Party of four with companions Mira, Brunn, Sorrel is a mockup composition; the live capture had one member.
