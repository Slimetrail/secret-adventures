/* Secret of the Adventure — Service Worker v114 (Option 2 3-tier split-cache streaming)
   Code cache: sa-code-v114 | Persistent media cache: sa-media-v1
   Tier-1 precache: core code + UI/intro/Zone-1 starter art + 15 new monster sprites + 2 starter tracks.
   Tier-2/3: lazy cache-first into sa-media-v1 + idle next-zone/hero prefetch + resumable Download All. */
const VER="114";
const CODE_CACHE="sa-code-v"+VER;
const MEDIA_CACHE="sa-media-v1";
const MEDIA_RE=/(?:\.(?:webp|png|jpe?g|mp3|ogg|wav|svg)|(?:^|\/)art6\/gear\/.+\.json)(?:\?|$)/i;

const CODE_SHELL=["portraits-data.js?v=1","talk-picker.js?v=3","skill-icons.js?v=2","skills-tab.css?v=1","dialogue-art-data.js?v=1","dialogue-art.js?v=3","./","index.html","maze-data.js?v=17","tex.js?v=16","doors.js?v=15","content-cap.js?v=8","item-icons.js?v=4","maze-pbr.js?v=2","maze-gl.js?v=2","game.js?v=28","puzzles.js?v=20","puzzle-ui.js?v=23","map.js?v=18","rules.js?v=30","gear.js?v=1","econ.js?v=21","companion-display.js?v=1","party.js?v=51","story-data.js?v=16","package-story-data.js?v=2","package-pools-data.js?v=1","package-rooms.js?v=5","story-gates.js?v=2","story.js?v=27","dialogue-variants.js?v=1","variety.js?v=1","batch1-talks.js?v=6","batch2-talks.js?v=2","batch3-talks.js?v=1","batch4-talks.js?v=1","batch5-talks.js?v=1","batch6-talks.js?v=1","batch7-talks.js?v=1","batch8-talks.js?v=1","batch9-talks.js?v=1","batch10-talks.js?v=1","batch11-talks.js?v=1","batch12-talks.js?v=1","batch13-talks.js?v=1","batch14-talks.js?v=1","package-dialogue.js?v=7","intro-art-data.js?v=7","t2103u-text.js?v=3","intro.js?v=23","story-journal-hold.js?v=2","music.js?v=20","boot.js?v=16","dialogue-view.js?v=4","story-journal-split.js?v=2","story-journal-pages.js?v=1","story-journal-generator.js?v=1","story-journal-install.js?v=1","splash.js?v=1","zone4-banter.js?v=2","manifest.json","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
const MEDIA_TIER1=["art-skills/paper-tile@2x.webp","art-skills/paper-tile@3x.webp","art-skills/tab-skills@2x.webp","art-skills/tab-skills@3x.webp","art-intro/journal/book-open-zone1.webp","art-intro/journal/monsters/z1-bat.webp","art-intro/journal/monsters/z1-bigbug.webp","art-intro/journal/monsters/z1-fungus.webp","art-intro/journal/monsters/z1-rat.webp","art-intro/journal/monsters/z1-slime.webp","art-intro/journal/monsters/z1-spider.webp","art-intro/journal/monsters/z1-toad.webp","art6/camp/camp-arguing-weapons-cat.webp","art6/camp/camp-arguing-weapons-dwarf-cat.webp","art6/camp/camp-arguing-weapons-dwarf-elf-cat.webp","art6/camp/camp-arguing-weapons-elf-cat.webp","art6/camp/camp-arguing-weapons-human-cat.webp","art6/camp/camp-arguing-weapons-human-elf-cat.webp","art6/camp/camp-arguing-weapons.webp","art6/camp/camp-celebrating-cat.webp","art6/camp/camp-celebrating-dwarf-cat.webp","art6/camp/camp-celebrating-dwarf-elf-cat.webp","art6/camp/camp-celebrating-dwarf.webp","art6/camp/camp-celebrating-elf-cat.webp","art6/camp/camp-celebrating-elf.webp","art6/camp/camp-celebrating-human-cat.webp","art6/camp/camp-celebrating-human-elf-cat.webp","art6/camp/camp-celebrating-human.webp","art6/camp/camp-celebrating.webp","art6/camp/camp-eating-cat.webp","art6/camp/camp-eating-dwarf-cat.webp","art6/camp/camp-eating-dwarf-elf-cat.webp","art6/camp/camp-eating-dwarf.webp","art6/camp/camp-eating-elf-cat.webp","art6/camp/camp-eating-elf.webp","art6/camp/camp-eating-human-cat.webp","art6/camp/camp-eating-human-elf-cat.webp","art6/camp/camp-eating-human.webp","art6/camp/camp-eating.webp","art6/camp/camp-injured-cat.webp","art6/camp/camp-injured-dwarf-cat.webp","art6/camp/camp-injured-dwarf-elf-cat.webp","art6/camp/camp-injured-dwarf.webp","art6/camp/camp-injured-elf-cat.webp","art6/camp/camp-injured-elf.webp","art6/camp/camp-injured-human-cat.webp","art6/camp/camp-injured-human-elf-cat.webp","art6/camp/camp-injured-human.webp","art6/camp/camp-injured.webp","art6/tavern/tavern-1-cat.webp","art6/tavern/tavern-1-dwarf-cat.webp","art6/tavern/tavern-1-dwarf-elf-cat.webp","art6/tavern/tavern-1-dwarf.webp","art6/tavern/tavern-1-elf-cat.webp","art6/tavern/tavern-1-elf.webp","art6/tavern/tavern-1-human-cat.webp","art6/tavern/tavern-1-human-elf-cat.webp","art6/tavern/tavern-1-human.webp","art6/shop/owner-1.webp","art6/shop/owner-2.webp","art6/shop/owner-3.webp","art6/shop/owner-4.webp","assets-v2/maze-pbr/door_z1_albedo.webp","assets-v2/maze-pbr/door_z1_normal.webp","assets-v2/maze-pbr/door_z1_rme.webp","assets-v2/maze-pbr/door_z2_albedo.webp","assets-v2/maze-pbr/door_z2_normal.webp","assets-v2/maze-pbr/door_z2_rme.webp","assets-v2/maze-pbr/door_z3_albedo.webp","assets-v2/maze-pbr/door_z3_normal.webp","assets-v2/maze-pbr/door_z3_rme.webp","assets-v2/maze-pbr/door_z4_albedo.webp","assets-v2/maze-pbr/door_z4_normal.webp","assets-v2/maze-pbr/door_z4_rme.webp","assets-v2/maze-pbr/door_z5_albedo.webp","assets-v2/maze-pbr/door_z5_normal.webp","assets-v2/maze-pbr/door_z5_rme.webp","assets-v2/maze-pbr/camp_hearth_stone_albedo.webp","assets-v2/maze-pbr/camp_hearth_stone_normal.webp","assets-v2/maze-pbr/camp_hearth_stone_rme.webp","assets-v2/maze-pbr/tavern_timber_albedo.webp","assets-v2/maze-pbr/tavern_timber_normal.webp","assets-v2/maze-pbr/tavern_timber_rme.webp","assets-v2/maze-pbr/door_open_threshold_albedo.webp","assets-v2/maze-pbr/door_open_threshold_normal.webp","assets-v2/maze-pbr/door_open_threshold_rme.webp","assets-v2/maze-pbr/tavern_sign_emblem.webp","art-intro/cave/title.webp","art-intro/journal/book-zone1.webp","art-intro/menu/title-wall.webp","art-intro/brand/logo3-neon-chosen-v1.jpg","art-intro/brand/logo-sound-3-neon-glow.mp3","art-intro/brand/faith-badge-matthew-5-13-16.jpg","art6/treasure-room.webp","art6/cat-angry.webp","art6/cat-calm.webp","art6/cat-happy.webp","art6/cat-shock.webp","art6/dwarf-angry.webp","art6/dwarf-calm.webp","art6/dwarf-happy.webp","art6/dwarf-shock.webp","art6/elf-angry.webp","art6/elf-calm.webp","art6/elf-happy.webp","art6/elf-shock.webp","art6/knight-angry.webp","art6/knight-calm.webp","art6/knight-happy.webp","art6/knight-shock.webp","art6/tavern-1.webp","art6/zone1-01-rat-entrance.webp","art6/zone1-02-slime.webp","art6/zone1-03-spider-toward-tavern.webp","art6/fight/p-cat-mage.png","art6/fight/p-cat-rogue.png","art6/fight/p-cat-warrior.png","art6/fight/p-dwarf-archer.png","art6/fight/p-dwarf-rogue.png","art6/fight/p-dwarf-warrior.png","art6/fight/p-elf-archer.png","art6/fight/p-elf-mage.png","art6/fight/p-elf-rogue.png","art6/fight/p-elf-warrior.png","art6/fight/p-human-archer.png","art6/fight/p-human-mage.png","art6/fight/p-human-rogue.png","art6/fight/p-human-warrior.png","art6/fight/z1-bat.png","art6/fight/z1-bigbug.png","art6/fight/z1-fungus.png","art6/fight/z1-rat.png","art6/fight/z1-slime.png","art6/fight/z1-spider.png","art6/fight/z1-toad.png","music/title_intro.mp3","music/maze_zone1.mp3","art6/seam/archway-tavern-64.png","art6/seam/archway-tavern-glow-64.png","art6/seam/archway-tavern-128.png","art6/seam/archway-tavern-glow-128.png","art6/seam/archway-stone-mask-64.png","art6/seam/archway-stone-mask-128.png","art6/seam/safe-post-64.png","art6/seam/tints.json","art6/map/map-room-open-96.png","art6/map/map-door-closed-96.png","art6/map/map-camp-96.png","art6/map/map-tavern-96.png","art6/hud/compass-rose-144.png","art6/hud/compass-rose-48.png","art6/fight/z1-crayfish.png","art6/fight/z1-glowworm.png","art6/fight/z1-mole.png","art6/fight/z2-treant.png","art6/fight/z2-vine.png","art6/fight/z2-wasp.png","art6/fight/z3-banshee.png","art6/fight/z3-bonecrawler.png","art6/fight/z3-mimic.png","art6/fight/z4-cyclops.png","art6/fight/z4-hellhound.png","art6/fight/z4-lamia.png","art6/fight/z5-ashphoenix.png","art6/fight/z5-behemoth.png","art6/fight/z5-gorgon.png","art6/gear/anchors.json"];
const MEDIA_TIER2=["art-intro/journal/book-open-zone2.webp","art-intro/journal/book-open-zone3.webp","art-intro/journal/book-open-zone4.webp","art-intro/journal/book-open-zone5.webp","art-intro/journal/monsters/z2-boar.webp","art-intro/journal/monsters/z2-fairy.webp","art-intro/journal/monsters/z2-goblin.webp","art-intro/journal/monsters/z2-hobgoblin.webp","art-intro/journal/monsters/z2-kobold.webp","art-intro/journal/monsters/z2-orc.webp","art-intro/journal/monsters/z2-pixies.webp","art-intro/journal/monsters/z3-centaur.webp","art-intro/journal/monsters/z3-werewolf.webp","art-intro/journal/monsters/z3-skeleton.webp","art-intro/journal/monsters/z3-ghoul.webp","art-intro/journal/monsters/z3-harpy.webp","art-intro/journal/monsters/z3-direwolf.webp","art-intro/journal/monsters/z3-wraith.webp","art-intro/journal/monsters/z4-minotaur.webp","art-intro/journal/monsters/z4-griffin.webp","art-intro/journal/monsters/z4-lizardman.webp","art-intro/journal/monsters/z4-gargoyle.webp","art-intro/journal/monsters/z4-manticore.webp","art-intro/journal/monsters/z4-ogre.webp","art-intro/journal/monsters/z4-scorpion.webp","art6/tavern/tavern-2-cat.webp","art6/tavern/tavern-2-dwarf-cat.webp","art6/tavern/tavern-2-dwarf-elf-cat.webp","art6/tavern/tavern-2-dwarf.webp","art6/tavern/tavern-2-elf-cat.webp","art6/tavern/tavern-2-elf.webp","art6/tavern/tavern-2-human-cat.webp","art6/tavern/tavern-2-human-elf-cat.webp","art6/tavern/tavern-2-human.webp","art6/tavern/tavern-3-cat.webp","art6/tavern/tavern-3-dwarf-cat.webp","art6/tavern/tavern-3-dwarf-elf-cat.webp","art6/tavern/tavern-3-dwarf.webp","art6/tavern/tavern-3-elf-cat.webp","art6/tavern/tavern-3-elf.webp","art6/tavern/tavern-3-human-cat.webp","art6/tavern/tavern-3-human-elf-cat.webp","art6/tavern/tavern-3-human.webp","art6/tavern/tavern-4-cat.webp","art6/tavern/tavern-4-dwarf-cat.webp","art6/tavern/tavern-4-dwarf-elf-cat.webp","art6/tavern/tavern-4-dwarf.webp","art6/tavern/tavern-4-elf-cat.webp","art6/tavern/tavern-4-elf.webp","art6/tavern/tavern-4-human-cat.webp","art6/tavern/tavern-4-human-elf-cat.webp","art6/tavern/tavern-4-human.webp","art6/tavern/tavern-5-cat.webp","art6/tavern/tavern-5-dwarf-cat.webp","art6/tavern/tavern-5-dwarf-elf-cat.webp","art6/tavern/tavern-5-dwarf.webp","art6/tavern/tavern-5-elf-cat.webp","art6/tavern/tavern-5-elf.webp","art6/tavern/tavern-5-human-cat.webp","art6/tavern/tavern-5-human-elf-cat.webp","art6/tavern/tavern-5-human.webp","art-intro/sickdad/sickdad-cat.webp","art-intro/sickdad/sickdad-dwarf.webp","art-intro/sickdad/sickdad-elf.webp","art-intro/sickdad/sickdad-human.webp","art-dialogue/A1/backdrop.webp","art-dialogue/A1/l1-mira.webp","art-dialogue/A1/l1-sorrel.webp","art-dialogue/A1/l2-mira.webp","art-dialogue/A1/l2-sorrel.webp","art-dialogue/A1/l3-mira.webp","art-dialogue/A1/l3-sorrel.webp","art-dialogue/A1/l4-mira.webp","art-dialogue/A1/l4-sorrel.webp","art-dialogue/A2/backdrop.webp","art-dialogue/A2/l1-brunn.webp","art-dialogue/A2/l1-mira.webp","art-dialogue/A2/l2-brunn.webp","art-dialogue/A2/l2-mira.webp","art-dialogue/A2/l3-brunn.webp","art-dialogue/A2/l3-mira.webp","art-dialogue/A2/l4-brunn.webp","art-dialogue/A2/l4-mira.webp","art-dialogue/A3/backdrop.webp","art-dialogue/A3/l1-brunn.webp","art-dialogue/A3/l1-sorrel.webp","art-dialogue/A3/l2-brunn.webp","art-dialogue/A3/l2-sorrel.webp","art-dialogue/A3/l3-brunn.webp","art-dialogue/A3/l3-sorrel.webp","art-dialogue/A3/l4-brunn.webp","art-dialogue/A3/l4-sorrel.webp","art-dialogue/A4/backdrop.webp","art-dialogue/A4/l1-mira.webp","art-dialogue/A4/l1-sorrel.webp","art-dialogue/A4/l2-mira.webp","art-dialogue/A4/l2-sorrel.webp","art-dialogue/A4/l3-mira.webp","art-dialogue/A4/l3-sorrel.webp","art-dialogue/A4/l4-mira.webp","art-dialogue/A4/l4-sorrel.webp","art-dialogue/A5/backdrop.webp","art-dialogue/A5/l1-brunn.webp","art-dialogue/A5/l1-mira.webp","art-dialogue/A5/l2-brunn.webp","art-dialogue/A5/l2-mira.webp","art-dialogue/A5/l3-brunn.webp","art-dialogue/A5/l3-mira.webp","art-dialogue/A6/backdrop-l4.webp","art-dialogue/A6/backdrop.webp","art-dialogue/A6/l1-brunn.webp","art-dialogue/A6/l1-sorrel.webp","art-dialogue/A6/l2-brunn.webp","art-dialogue/A6/l2-sorrel.webp","art-dialogue/A6/l3-brunn.webp","art-dialogue/A6/l3-sorrel.webp","art-dialogue/A6/l4-brunn.webp","art-dialogue/A6/l4-sorrel.webp","art-dialogue/C1/backdrop.webp","art-dialogue/C1/l1-mira.webp","art-dialogue/C1/l1-sorrel.webp","art-dialogue/C1/l2-mira.webp","art-dialogue/C1/l2-sorrel.webp","art-dialogue/C1/l3-mira.webp","art-dialogue/C1/l3-sorrel.webp","art-dialogue/C1/l4-mira.webp","art-dialogue/C1/l4-sorrel.webp","art-dialogue/C2/backdrop.webp","art-dialogue/C2/l1-brunn.webp","art-dialogue/C2/l1-mira.webp","art-dialogue/C2/l2-brunn.webp","art-dialogue/C2/l2-mira.webp","art-dialogue/C2/l3-brunn.webp","art-dialogue/C2/l3-mira.webp","art-dialogue/C2/l4-brunn.webp","art-dialogue/C2/l4-mira.webp","art-dialogue/C3/backdrop.webp","art-dialogue/C3/l1-brunn.webp","art-dialogue/C3/l1-sorrel.webp","art-dialogue/C3/l2-brunn.webp","art-dialogue/C3/l2-sorrel.webp","art-dialogue/C3/l3-brunn.webp","art-dialogue/C3/l3-sorrel.webp","art-dialogue/C3/l4-brunn.webp","art-dialogue/C3/l4-sorrel.webp","art-dialogue/C4/backdrop.webp","art-dialogue/C4/l1-mira.webp","art-dialogue/C4/l1-sorrel.webp","art-dialogue/C4/l2-mira.webp","art-dialogue/C4/l2-sorrel.webp","art-dialogue/C4/l3-mira.webp","art-dialogue/C4/l3-sorrel.webp","art-dialogue/C4/l4-mira.webp","art-dialogue/C4/l4-sorrel.webp","art-dialogue/C5/backdrop-l4.webp","art-dialogue/C5/backdrop.webp","art-dialogue/C5/l1-brunn.webp","art-dialogue/C5/l1-mira.webp","art-dialogue/C5/l2-brunn.webp","art-dialogue/C5/l2-mira.webp","art-dialogue/C5/l3-brunn.webp","art-dialogue/C5/l3-mira.webp","art-dialogue/C5/l4-brunn.webp","art-dialogue/C5/l4-mira.webp","art-dialogue/C6/backdrop.webp","art-dialogue/C6/l1-mira.webp","art-dialogue/C6/l1-sorrel.webp","art-dialogue/C6/l2-mira.webp","art-dialogue/C6/l2-sorrel.webp","art-dialogue/C6/l3-mira.webp","art-dialogue/C6/l3-sorrel.webp","art-dialogue/C6/l4-mira.webp","art-dialogue/C6/l4-sorrel.webp","art-dialogue/closecall/backdrop-l3.webp","art-dialogue/closecall/backdrop.webp","art-dialogue/closecall/l1-mira.webp","art-dialogue/closecall/l1-sorrel.webp","art-dialogue/closecall/l2-mira.webp","art-dialogue/closecall/l2-sorrel.webp","art-dialogue/closecall/l3-mira.webp","art-dialogue/closecall/l3-sorrel.webp","art-dialogue/painting/backdrop.webp","art-dialogue/painting/l1-mira.webp","art-dialogue/painting/l1-sorrel.webp","art-dialogue/painting/l2-mira.webp","art-dialogue/painting/l2-sorrel.webp","art-dialogue/painting/l3-mira.webp","art-dialogue/painting/l3-sorrel.webp","art-dialogue/painting/l4-mira.webp","art-dialogue/painting/l4-sorrel.webp","art-dialogue/tavern/backdrop.webp","art-dialogue/tavern/l1-brunn.webp","art-dialogue/tavern/l1-mira.webp","art-dialogue/tavern/l2-brunn.webp","art-dialogue/tavern/l2-mira.webp","art-dialogue/tavern/l3-brunn.webp","art-dialogue/tavern/l3-mira.webp","art-dialogue/tavern/l4-brunn.webp","art-dialogue/tavern/l4-mira.webp","art-intro/cave/back-cat-mage.webp","art-intro/cave/back-cat-rogue.webp","art-intro/cave/back-cat-warrior.webp","art-intro/cave/back-dwarf-archer.webp","art-intro/cave/back-dwarf-rogue.webp","art-intro/cave/back-dwarf-warrior.webp","art-intro/cave/back-elf-archer.webp","art-intro/cave/back-elf-mage.webp","art-intro/cave/back-elf-rogue.webp","art-intro/cave/back-elf-warrior.webp","art-intro/cave/back-human-archer.webp","art-intro/cave/back-human-mage.webp","art-intro/cave/back-human-rogue.webp","art-intro/cave/back-human-warrior.webp","art-intro/cave/backdrop.webp","art-intro/endings/high-backdrop.webp","art-intro/endings/low-backdrop.webp","art-intro/endings/mid-backdrop.webp","art-intro/journal/book-zone2.webp","art-intro/journal/book-zone3.webp","art-intro/journal/book-zone4.webp","art-intro/journal/book-zone5.webp","art-intro/moods/C1/l1-mira.webp","art-intro/moods/C1/l2-mira.webp","art-intro/moods/C1/l3-mira.webp","art-intro/moods/C1/l4-mira.webp","art-intro/moods/C2/l1-sorrel.webp","art-intro/moods/C2/l2-sorrel.webp","art-intro/moods/C2/l3-sorrel.webp","art-intro/moods/C3a/l1-brunn.webp","art-intro/moods/C3a/l2-brunn.webp","art-intro/moods/C3a/l3-brunn.webp","art-intro/moods/C3b/l1-brunn.webp","art-intro/moods/C3b/l2-brunn.webp","art-intro/moods/C3b/l3-brunn.webp","art-intro/moods/D2-alt/l1-brunn.webp","art-intro/moods/D2-alt/l1-mira.webp","art-intro/moods/D2-alt/l2-brunn.webp","art-intro/moods/D2-alt/l2-mira.webp","art-intro/moods/D2-alt2/l1-brunn.webp","art-intro/moods/D2-alt2/l1-sorrel.webp","art-intro/moods/D2-alt2/l2-brunn.webp","art-intro/moods/D2-alt2/l2-sorrel.webp","art-intro/moods/D2/l1-mira.webp","art-intro/moods/D2/l1-sorrel.webp","art-intro/moods/D2/l2-mira.webp","art-intro/moods/D2/l2-sorrel.webp","art-intro/moods/D2/l3-mira.webp","art-intro/moods/D2/l3-sorrel.webp","art-intro/moods/D3/l1-brunn.webp","art-intro/moods/D3/l1-mira.webp","art-intro/moods/D3/l2-brunn.webp","art-intro/moods/D3/l2-mira.webp","art-intro/moods/F1/l1-mira.webp","art-intro/moods/F1/l2-mira.webp","art-intro/moods/F1/l3-mira.webp","art-intro/moods/F1/l4-mira.webp","art-intro/moods/F2/l1-sorrel.webp","art-intro/moods/F2/l2-sorrel.webp","art-intro/moods/F2/l3-sorrel.webp","art-intro/moods/F3/l1-brunn.webp","art-intro/moods/F3/l2-brunn.webp","art-intro/moods/F3/l3-brunn.webp","art6/tavern-2.webp","art6/tavern-3.webp","art6/tavern-4.webp","art6/tavern-5.webp","art6/zone2-01-no-way-out.webp","art6/zone2-02-maze-guy-question-mark.webp","art6/zone2-03-maze-guy-xs.webp","art6/zone2-04-maze-xs-guy-outside.webp","art6/zone3-01-crystal-defined-monsters.webp","art6/zone3-02-crystal-monsters-eyes-forming.webp","art6/zone3-03-crystal-hands-and-monster-shapes.webp","art6/zone3-04-crystal-hands-only.webp","art6/zone3-05-crystal-cracked-smoke.webp","art6/zone4-01-robed-circle-crystal.webp","art6/zone4-02-robed-circle-raised-hands.webp","art6/zone4-03-robed-circle-purple-tendrils.webp","art6/zone4-04-dark-robes-purple-tendrils.webp","art6/zone4-05-dark-robes-cracked-crystal.webp","art6/zone4-06-dark-robes-cracked-smoke.webp","art6/zone4-07-figures-thrown-back-smoke.webp","art6/zone5-01-handshake-crystal.webp","art6/zone5-02-figure-holding-book.webp","art6/zone5-03-figure-hood-down.webp","art6/zone5-04-crystal-between-two-figures.webp","art6/zone5-05-figure-before-council.webp","art6/zone5-06-tavern-toast.webp","art6/zone5-07-shop-glowing-stones.webp","art6/zone5-08-picnic-farthest.webp","art6/zone5-09-bedside-center.webp","art6/letter-note-before-you-enter.webp","art6/fight/boss-golem.png","art6/fight/z2-boar.png","art6/fight/z2-fairy.png","art6/fight/z2-goblin.png","art6/fight/z2-hobgoblin.png","art6/fight/z2-kobold.png","art6/fight/z2-orc.png","art6/fight/z2-pixies.png","art6/fight/z3-centaur.png","art6/fight/z3-direwolf.png","art6/fight/z3-ghoul.png","art6/fight/z3-harpy.png","art6/fight/z3-skeleton.png","art6/fight/z3-werewolf.png","art6/fight/z3-wraith.png","art6/fight/z4-gargoyle.png","art6/fight/z4-griffin.png","art6/fight/z4-lizardman.png","art6/fight/z4-manticore.png","art6/fight/z4-minotaur.png","art6/fight/z4-ogre.png","art6/fight/z4-scorpion.png","art6/fight/z5-basilisk.png","art6/fight/z5-chimera.png","art6/fight/z5-dragon.png","art6/fight/z5-hydra.png","art6/fight/z5-salamander.png","art6/fight/z5-shadowdrake.png","art6/fight/z5-wyvern.png","music/sick_father.mp3","music/camping.mp3","music/art_room.mp3","music/tavern.mp3","music/fighting.mp3","music/victory.mp3","music/menu.mp3","music/final_boss.mp3","music/death.mp3","music/decision_pulse.mp3","music/sacrifice.mp3","music/partial_fix.mp3","music/true_ending.mp3","music/credits.mp3","music/maze_zone2.mp3","music/maze_zone3.mp3","music/maze_zone4.mp3","music/maze_zone5.mp3","art6/gear/armour/cat/arm-cat-boot-L-boot.png","art6/gear/armour/cat/arm-cat-boot-L-softboot.png","art6/gear/armour/cat/arm-cat-boot-R-boot.png","art6/gear/armour/cat/arm-cat-boot-R-softboot.png","art6/gear/armour/cat/arm-cat-chest-plate-crouch.png","art6/gear/armour/cat/arm-cat-chest-plate.png","art6/gear/armour/cat/arm-cat-chest-robe-crouch.png","art6/gear/armour/cat/arm-cat-chest-robe.png","art6/gear/armour/cat/arm-cat-chest-vest-crouch.png","art6/gear/armour/cat/arm-cat-chest-vest.png","art6/gear/armour/cat/arm-cat-glove-main-gauntlet.png","art6/gear/armour/cat/arm-cat-glove-main-wraps.png","art6/gear/armour/cat/arm-cat-glove-off-gauntlet.png","art6/gear/armour/cat/arm-cat-glove-off-wraps.png","art6/gear/armour/cat/arm-cat-helmet-helm.png","art6/gear/armour/cat/arm-cat-helmet-hood.png","art6/gear/armour/cat/arm-cat-helmet-hood@cat-rogue.png","art6/gear/armour/dw/arm-dw-boot-L-boot.png","art6/gear/armour/dw/arm-dw-boot-L-softboot.png","art6/gear/armour/dw/arm-dw-boot-R-boot.png","art6/gear/armour/dw/arm-dw-boot-R-softboot.png","art6/gear/armour/dw/arm-dw-chest-plate-crouch.png","art6/gear/armour/dw/arm-dw-chest-plate.png","art6/gear/armour/dw/arm-dw-chest-plate@dwarf-archer.png","art6/gear/armour/dw/arm-dw-chest-robe-crouch.png","art6/gear/armour/dw/arm-dw-chest-robe.png","art6/gear/armour/dw/arm-dw-chest-vest-crouch.png","art6/gear/armour/dw/arm-dw-chest-vest.png","art6/gear/armour/dw/arm-dw-glove-main-gauntlet.png","art6/gear/armour/dw/arm-dw-glove-main-wraps.png","art6/gear/armour/dw/arm-dw-glove-off-gauntlet.png","art6/gear/armour/dw/arm-dw-glove-off-wraps.png","art6/gear/armour/dw/arm-dw-helmet-helm.png","art6/gear/armour/dw/arm-dw-helmet-hood.png","art6/gear/armour/hm/arm-hm-boot-L-boot.png","art6/gear/armour/hm/arm-hm-boot-L-softboot.png","art6/gear/armour/hm/arm-hm-boot-R-boot.png","art6/gear/armour/hm/arm-hm-boot-R-softboot.png","art6/gear/armour/hm/arm-hm-boots-boot.png","art6/gear/armour/hm/arm-hm-boots-softboot.png","art6/gear/armour/hm/arm-hm-chest-plate-crouch.png","art6/gear/armour/hm/arm-hm-chest-plate.png","art6/gear/armour/hm/arm-hm-chest-robe-crouch.png","art6/gear/armour/hm/arm-hm-chest-robe.png","art6/gear/armour/hm/arm-hm-chest-vest-crouch.png","art6/gear/armour/hm/arm-hm-chest-vest.png","art6/gear/armour/hm/arm-hm-glove-main-gauntlet.png","art6/gear/armour/hm/arm-hm-glove-main-wraps.png","art6/gear/armour/hm/arm-hm-glove-off-gauntlet.png","art6/gear/armour/hm/arm-hm-glove-off-wraps.png","art6/gear/armour/hm/arm-hm-gloves-gauntlet.png","art6/gear/armour/hm/arm-hm-gloves-wraps.png","art6/gear/armour/hm/arm-hm-helmet-helm.png","art6/gear/armour/hm/arm-hm-helmet-hood.png","art6/gear/bases/base-cat-mage.png","art6/gear/bases/base-cat-rogue.png","art6/gear/bases/base-cat-warrior.png","art6/gear/bases/base-dwarf-archer.png","art6/gear/bases/base-dwarf-rogue.png","art6/gear/bases/base-dwarf-warrior.png","art6/gear/bases/base-elf-archer.png","art6/gear/bases/base-elf-mage.png","art6/gear/bases/base-elf-rogue.png","art6/gear/bases/base-elf-warrior.png","art6/gear/bases/base-human-archer.png","art6/gear/bases/base-human-mage.png","art6/gear/bases/base-human-rogue.png","art6/gear/bases/base-human-warrior.png","art6/gear/held/held-axe-r90.png","art6/gear/held/held-axe.png","art6/gear/held/held-bow.png","art6/gear/held/held-buckler.png","art6/gear/held/held-dagger-r90.png","art6/gear/held/held-dagger.png","art6/gear/held/held-mace-r90.png","art6/gear/held/held-mace.png","art6/gear/held/held-staff.png","art6/gear/held/held-sword-r90.png","art6/gear/held/held-sword.png","art6/gear/held/held-tome.png","art6/gear/held/held-tower.png"];

let dlActive=false;
let dlCancel=false;
let dlPaused=false;

function toKey(u){return new URL(u,self.location.href).href;}

async function cacheMissingBatch(cache,urls,concurrency,fetchInit,onProgress){
  let idx=0;
  async function worker(){
    while(idx<urls.length){
      const myIdx=idx++;
      const u=urls[myIdx];
      const req=new Request(toKey(u));
      const hit=await cache.match(req);
      if(!hit){
        const res=await fetch(new Request(toKey(u),fetchInit));
        if(!res||!res.ok||res.status!==200)throw new Error("Fetch failed ("+(res?res.status:"net")+"): "+u);
        await cache.put(req,res);
      }
      if(onProgress)onProgress(u);
    }
  }
  const n=Math.max(1,Math.min(concurrency,urls.length));
  await Promise.all(Array.from({length:n},worker));
}

// All-or-nothing Tier-1 install: code into sa-code-v114, Tier-1 media into persistent sa-media-v1 (skipping already-cached media).
self.addEventListener("install",e=>{
  e.waitUntil((async()=>{
    const hadCode=await caches.has(CODE_CACHE);
    try{
      const codeCache=await caches.open(CODE_CACHE);
      await codeCache.addAll(CODE_SHELL.map(u=>new Request(u,{cache:"reload"})));
      const mediaCache=await caches.open(MEDIA_CACHE);
      await cacheMissingBatch(mediaCache,MEDIA_TIER1,6,{cache:"no-cache"});
      await self.skipWaiting();
    }catch(err){
      if(!hadCode)await caches.delete(CODE_CACHE);
      throw err;
    }
  })());
});

// Activate: migrate cached media from legacy sota-s1-* caches into sa-media-v1, then delete old caches (never touches save storage).
self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    const mediaCache=await caches.open(MEDIA_CACHE);
    const oldSota=keys.filter(k=>k.startsWith("sota-s1-"));
    for(const oldKey of oldSota){
      try{
        const oldCache=await caches.open(oldKey);
        const reqs=await oldCache.keys();
        for(const req of reqs){
          if(MEDIA_RE.test(req.url)){
            const exists=await mediaCache.match(req);
            if(!exists){
              const resp=await oldCache.match(req);
              if(resp&&resp.ok&&resp.status===200)await mediaCache.put(req,resp);
            }
          }
        }
      }catch(_){}
    }
    const toDelete=keys.filter(k=>k.startsWith("sota-s1-")||(k.startsWith("sa-code-")&&k!==CODE_CACHE));
    await Promise.all(toDelete.map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

// Slice a cached 200 response cleanly when an <audio> element sends a Range request.
async function serveRangeFromCached(cached,rangeHeader){
  const buf=await cached.arrayBuffer();
  const total=buf.byteLength;
  const m=/bytes=(\d*)-(\d*)/.exec(rangeHeader||"");
  if(!m)return cached;
  const start=m[1]===""?0:parseInt(m[1],10);
  const end=m[2]===""?total-1:Math.min(parseInt(m[2],10),total-1);
  if(Number.isNaN(start)||Number.isNaN(end)||start>end||start>=total){
    return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+total}});
  }
  const slice=buf.slice(start,end+1);
  const headers=new Headers(cached.headers);
  headers.set("Content-Range","bytes "+start+"-"+end+"/"+total);
  headers.set("Content-Length",String(slice.byteLength));
  headers.set("Accept-Ranges","bytes");
  return new Response(slice,{status:206,statusText:"Partial Content",headers});
}

function backgroundCacheFullMedia(url){
  caches.open(MEDIA_CACHE).then(async mc=>{
    const keyReq=new Request(url);
    if(await mc.match(keyReq))return;
    const full=await fetch(keyReq,{cache:"no-cache"});
    if(full&&full.ok&&full.status===200)await mc.put(keyReq,full);
  }).catch(()=>{});
}

// Fetch: cache-first for sa-code-v114 + sa-media-v1, lazy runtime caching into sa-media-v1, Range-safe audio, offline nav fallback.
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin!==self.location.origin)return;
  const nav=r.mode==="navigate";
  const isMedia=MEDIA_RE.test(u.pathname);
  const rangeHdr=r.headers.get("range");

  e.respondWith((async()=>{
    if(nav){
      const cc=await caches.open(CODE_CACHE);
      const hit=await cc.match(r,{ignoreSearch:true})||await cc.match("index.html");
      if(hit)return hit;
      try{
        const net=await fetch(r,{cache:"no-cache"});
        if(net&&net.ok)return net;
      }catch(_){}
      return (await cc.match("index.html"))||Response.error();
    }

    const cc=await caches.open(CODE_CACHE);
    const codeHit=await cc.match(r);
    if(codeHit)return codeHit;

    const mc=await caches.open(MEDIA_CACHE);
    const keyReq=rangeHdr?new Request(r.url):r;
    const mediaHit=await mc.match(keyReq);
    if(mediaHit){
      return rangeHdr?serveRangeFromCached(mediaHit,rangeHdr):mediaHit;
    }

    try{
      const net=await fetch(r,{cache:"no-cache"});
      if(net&&net.ok){
        if(net.status===200&&isMedia){
          mc.put(keyReq,net.clone()).catch(()=>{});
        }else if(net.status===206&&isMedia){
          backgroundCacheFullMedia(r.url);
        }
      }
      return net;
    }catch(_){
      const fallback=await caches.match(keyReq);
      if(fallback)return rangeHdr?serveRangeFromCached(fallback,rangeHdr):fallback;
      return Response.error();
    }
  })());
});

async function getOfflineStatus(){
  const mc=await caches.open(MEDIA_CACHE);
  const keys=await mc.keys();
  const have=new Set(keys.map(k=>k.url));
  let t2Cached=0;
  for(const u of MEDIA_TIER2){if(have.has(toKey(u)))t2Cached++;}
  let t1Cached=0;
  for(const u of MEDIA_TIER1){if(have.has(toKey(u)))t1Cached++;}
  const total=MEDIA_TIER2.length;
  const percent=total?Math.round((t2Cached/total)*100):100;
  return {
    type:"OFFLINE_STATUS",
    cached:t2Cached,
    total,
    percent,
    tier1Cached:t1Cached,
    tier1Total:MEDIA_TIER1.length,
    downloading:dlActive,
    paused:dlPaused,
    done:t2Cached>=total&&t1Cached>=MEDIA_TIER1.length
  };
}

async function broadcast(msg){
  const list=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const c of list){try{c.postMessage(msg);}catch(_){}}
}

function urlsForZone(zone){
  const z=Number(zone);
  if(z===1){
    return MEDIA_TIER2.filter(u=>/^music\/(?:fighting|tavern|camping|menu|victory|death|sick_father|art_room|decision_pulse)\.mp3$/.test(u));
  }
  if(z>=2&&z<=5){
    const re=new RegExp("(?:zone"+z+"|z"+z+"-|tavern-"+z+"|book-open-zone"+z+"|maze_zone"+z+")","i");
    const list=MEDIA_TIER2.filter(u=>re.test(u));
    if(z===5){
      for(const u of MEDIA_TIER2){
        if(/boss-golem|final_boss|endings\/|credits|true_ending|partial_fix|sacrifice/.test(u))list.push(u);
      }
    }
    return list;
  }
  return [];
}

function urlsForHero(race,cls){
  if(!race)return [];
  const r=String(race).toLowerCase();
  const c=cls?String(cls).toLowerCase():"";
  const want=new Set(["art-intro/sickdad/sickdad-"+r+".webp","art-intro/cave/backdrop.webp"]);
  if(c)want.add("art-intro/cave/back-"+r+"-"+c+".webp");
  return MEDIA_TIER2.filter(u=>want.has(u));
}

async function prefetchSilent(urls){
  if(!urls||!urls.length)return;
  const mc=await caches.open(MEDIA_CACHE);
  let idx=0;
  async function worker(){
    while(idx<urls.length){
      if(dlActive)return;
      const u=urls[idx++];
      try{
        const req=new Request(toKey(u));
        if(await mc.match(req))continue;
        const res=await fetch(new Request(toKey(u),{cache:"no-cache"}));
        if(res&&res.ok&&res.status===200)await mc.put(req,res);
      }catch(_){}
    }
  }
  await Promise.all([worker(),worker()]);
}

async function runDownloadAll(){
  if(dlActive)return;
  dlActive=true;dlCancel=false;dlPaused=false;
  const mc=await caches.open(MEDIA_CACHE);
  const existingKeys=await mc.keys();
  const have=new Set(existingKeys.map(k=>k.url));
  const missingT1=MEDIA_TIER1.filter(u=>!have.has(toKey(u)));
  const missingT2=MEDIA_TIER2.filter(u=>!have.has(toKey(u)));
  const queue=missingT1.concat(missingT2);
  let cachedT2=MEDIA_TIER2.length-missingT2.length;
  const total=MEDIA_TIER2.length;
  const isT2=new Set(MEDIA_TIER2);

  await broadcast({type:"OFFLINE_PROGRESS",cached:cachedT2,total,percent:Math.round((cachedT2/total)*100),downloading:true,paused:false,done:false,error:null});

  let idx=0;
  let hadError=null;
  let lastEmit=0;
  async function worker(){
    while(idx<queue.length){
      if(dlCancel)return;
      const u=queue[idx++];
      try{
        const req=new Request(toKey(u));
        if(!(await mc.match(req))){
          const res=await fetch(new Request(toKey(u),{cache:"no-cache"}));
          if(!res||!res.ok||res.status!==200)throw new Error("HTTP "+(res?res.status:"err"));
          await mc.put(req,res);
        }
        if(isT2.has(u))cachedT2++;
        const now=Date.now();
        if(now-lastEmit>=120||cachedT2===total){
          lastEmit=now;
          await broadcast({type:"OFFLINE_PROGRESS",cached:cachedT2,total,percent:Math.round((cachedT2/total)*100),downloading:true,paused:false,done:false,error:null});
        }
      }catch(err){
        hadError=String(err&&err.message||"offline");
        dlCancel=true;
        return;
      }
    }
  }

  try{
    const n=Math.max(1,Math.min(4,queue.length));
    if(queue.length>0)await Promise.all(Array.from({length:n},worker));
  }finally{
    const wasCancelled=dlCancel;
    dlActive=false;
    dlCancel=false;
    dlPaused=wasCancelled&&cachedT2<total;
    const done=!hadError&&!dlPaused&&cachedT2>=total;
    await broadcast({type:"OFFLINE_PROGRESS",cached:cachedT2,total,percent:Math.round((cachedT2/total)*100),downloading:false,paused:dlPaused,done,error:hadError});
  }
}

self.addEventListener("message",e=>{
  const d=e.data||{};
  if(d.type==="SKIP_WAITING"){self.skipWaiting();return;}
  if(d.type==="GET_OFFLINE_STATUS"){
    e.waitUntil(getOfflineStatus().then(st=>{
      if(e.ports&&e.ports[0])e.ports[0].postMessage(st);
      else if(e.source)e.source.postMessage(st);
      else broadcast(st);
    }).catch(()=>{}));
    return;
  }
  if(d.type==="PREFETCH_URLS"){e.waitUntil(prefetchSilent(d.urls));return;}
  if(d.type==="PREFETCH_ZONE"){e.waitUntil(prefetchSilent(urlsForZone(d.zone)));return;}
  if(d.type==="PREFETCH_HERO"){e.waitUntil(prefetchSilent(urlsForHero(d.race,d.cls)));return;}
  if(d.type==="DOWNLOAD_ALL_OFFLINE"){e.waitUntil(runDownloadAll());return;}
  if(d.type==="CANCEL_DOWNLOAD_ALL"){if(dlActive)dlCancel=true;return;}
});
