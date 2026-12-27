import json, time, asyncio
from playwright.sync_api import sync_playwright
from probe_common import *
R = {"probe": "1 SW split-cache, legacy cleanup, Download All interrupt/resume, offline reload partial vs full", "shots": [], "steps": {}}
T2=['art-intro/journal/book-open-zone2.webp', 'art-intro/journal/book-open-zone3.webp', 'art-intro/journal/book-open-zone4.webp', 'art-intro/journal/book-open-zone5.webp', 'art-intro/journal/monsters/z2-boar.webp', 'art-intro/journal/monsters/z2-fairy.webp', 'art-intro/journal/monsters/z2-goblin.webp', 'art-intro/journal/monsters/z2-hobgoblin.webp', 'art-intro/journal/monsters/z2-kobold.webp', 'art-intro/journal/monsters/z2-orc.webp', 'art-intro/journal/monsters/z2-pixies.webp', 'art-intro/journal/monsters/z3-centaur.webp', 'art-intro/journal/monsters/z3-werewolf.webp', 'art-intro/journal/monsters/z3-skeleton.webp', 'art-intro/journal/monsters/z3-ghoul.webp', 'art-intro/journal/monsters/z3-harpy.webp', 'art-intro/journal/monsters/z3-direwolf.webp', 'art-intro/journal/monsters/z3-wraith.webp', 'art-intro/journal/monsters/z4-minotaur.webp', 'art-intro/journal/monsters/z4-griffin.webp', 'art-intro/journal/monsters/z4-lizardman.webp', 'art-intro/journal/monsters/z4-gargoyle.webp', 'art-intro/journal/monsters/z4-manticore.webp', 'art-intro/journal/monsters/z4-ogre.webp', 'art-intro/journal/monsters/z4-scorpion.webp', 'art6/tavern/tavern-2-cat.webp', 'art6/tavern/tavern-2-dwarf-cat.webp', 'art6/tavern/tavern-2-dwarf-elf-cat.webp', 'art6/tavern/tavern-2-dwarf.webp', 'art6/tavern/tavern-2-elf-cat.webp', 'art6/tavern/tavern-2-elf.webp', 'art6/tavern/tavern-2-human-cat.webp', 'art6/tavern/tavern-2-human-elf-cat.webp', 'art6/tavern/tavern-2-human.webp', 'art6/tavern/tavern-3-cat.webp', 'art6/tavern/tavern-3-dwarf-cat.webp', 'art6/tavern/tavern-3-dwarf-elf-cat.webp', 'art6/tavern/tavern-3-dwarf.webp', 'art6/tavern/tavern-3-elf-cat.webp', 'art6/tavern/tavern-3-elf.webp', 'art6/tavern/tavern-3-human-cat.webp', 'art6/tavern/tavern-3-human-elf-cat.webp', 'art6/tavern/tavern-3-human.webp', 'art6/tavern/tavern-4-cat.webp', 'art6/tavern/tavern-4-dwarf-cat.webp', 'art6/tavern/tavern-4-dwarf-elf-cat.webp', 'art6/tavern/tavern-4-dwarf.webp', 'art6/tavern/tavern-4-elf-cat.webp', 'art6/tavern/tavern-4-elf.webp', 'art6/tavern/tavern-4-human-cat.webp', 'art6/tavern/tavern-4-human-elf-cat.webp', 'art6/tavern/tavern-4-human.webp', 'art6/tavern/tavern-5-cat.webp', 'art6/tavern/tavern-5-dwarf-cat.webp', 'art6/tavern/tavern-5-dwarf-elf-cat.webp', 'art6/tavern/tavern-5-dwarf.webp', 'art6/tavern/tavern-5-elf-cat.webp', 'art6/tavern/tavern-5-elf.webp', 'art6/tavern/tavern-5-human-cat.webp', 'art6/tavern/tavern-5-human-elf-cat.webp', 'art6/tavern/tavern-5-human.webp', 'art-intro/sickdad/sickdad-cat.webp', 'art-intro/sickdad/sickdad-dwarf.webp', 'art-intro/sickdad/sickdad-elf.webp', 'art-intro/sickdad/sickdad-human.webp', 'art-dialogue/A1/backdrop.webp', 'art-dialogue/A1/l1-mira.webp', 'art-dialogue/A1/l1-sorrel.webp', 'art-dialogue/A1/l2-mira.webp', 'art-dialogue/A1/l2-sorrel.webp', 'art-dialogue/A1/l3-mira.webp', 'art-dialogue/A1/l3-sorrel.webp', 'art-dialogue/A1/l4-mira.webp', 'art-dialogue/A1/l4-sorrel.webp', 'art-dialogue/A2/backdrop.webp', 'art-dialogue/A2/l1-brunn.webp', 'art-dialogue/A2/l1-mira.webp', 'art-dialogue/A2/l2-brunn.webp', 'art-dialogue/A2/l2-mira.webp', 'art-dialogue/A2/l3-brunn.webp', 'art-dialogue/A2/l3-mira.webp', 'art-dialogue/A2/l4-brunn.webp', 'art-dialogue/A2/l4-mira.webp', 'art-dialogue/A3/backdrop.webp', 'art-dialogue/A3/l1-brunn.webp', 'art-dialogue/A3/l1-sorrel.webp', 'art-dialogue/A3/l2-brunn.webp', 'art-dialogue/A3/l2-sorrel.webp', 'art-dialogue/A3/l3-brunn.webp', 'art-dialogue/A3/l3-sorrel.webp', 'art-dialogue/A3/l4-brunn.webp', 'art-dialogue/A3/l4-sorrel.webp', 'art-dialogue/A4/backdrop.webp', 'art-dialogue/A4/l1-mira.webp', 'art-dialogue/A4/l1-sorrel.webp', 'art-dialogue/A4/l2-mira.webp', 'art-dialogue/A4/l2-sorrel.webp', 'art-dialogue/A4/l3-mira.webp', 'art-dialogue/A4/l3-sorrel.webp', 'art-dialogue/A4/l4-mira.webp', 'art-dialogue/A4/l4-sorrel.webp', 'art-dialogue/A5/backdrop.webp', 'art-dialogue/A5/l1-brunn.webp', 'art-dialogue/A5/l1-mira.webp', 'art-dialogue/A5/l2-brunn.webp', 'art-dialogue/A5/l2-mira.webp', 'art-dialogue/A5/l3-brunn.webp', 'art-dialogue/A5/l3-mira.webp', 'art-dialogue/A6/backdrop-l4.webp', 'art-dialogue/A6/backdrop.webp', 'art-dialogue/A6/l1-brunn.webp', 'art-dialogue/A6/l1-sorrel.webp', 'art-dialogue/A6/l2-brunn.webp', 'art-dialogue/A6/l2-sorrel.webp', 'art-dialogue/A6/l3-brunn.webp', 'art-dialogue/A6/l3-sorrel.webp', 'art-dialogue/A6/l4-brunn.webp', 'art-dialogue/A6/l4-sorrel.webp', 'art-dialogue/C1/backdrop.webp', 'art-dialogue/C1/l1-mira.webp', 'art-dialogue/C1/l1-sorrel.webp', 'art-dialogue/C1/l2-mira.webp', 'art-dialogue/C1/l2-sorrel.webp', 'art-dialogue/C1/l3-mira.webp', 'art-dialogue/C1/l3-sorrel.webp', 'art-dialogue/C1/l4-mira.webp', 'art-dialogue/C1/l4-sorrel.webp', 'art-dialogue/C2/backdrop.webp', 'art-dialogue/C2/l1-brunn.webp', 'art-dialogue/C2/l1-mira.webp', 'art-dialogue/C2/l2-brunn.webp', 'art-dialogue/C2/l2-mira.webp', 'art-dialogue/C2/l3-brunn.webp', 'art-dialogue/C2/l3-mira.webp', 'art-dialogue/C2/l4-brunn.webp', 'art-dialogue/C2/l4-mira.webp', 'art-dialogue/C3/backdrop.webp', 'art-dialogue/C3/l1-brunn.webp', 'art-dialogue/C3/l1-sorrel.webp', 'art-dialogue/C3/l2-brunn.webp', 'art-dialogue/C3/l2-sorrel.webp', 'art-dialogue/C3/l3-brunn.webp', 'art-dialogue/C3/l3-sorrel.webp', 'art-dialogue/C3/l4-brunn.webp', 'art-dialogue/C3/l4-sorrel.webp', 'art-dialogue/C4/backdrop.webp', 'art-dialogue/C4/l1-mira.webp', 'art-dialogue/C4/l1-sorrel.webp', 'art-dialogue/C4/l2-mira.webp', 'art-dialogue/C4/l2-sorrel.webp', 'art-dialogue/C4/l3-mira.webp', 'art-dialogue/C4/l3-sorrel.webp', 'art-dialogue/C4/l4-mira.webp', 'art-dialogue/C4/l4-sorrel.webp', 'art-dialogue/C5/backdrop-l4.webp', 'art-dialogue/C5/backdrop.webp', 'art-dialogue/C5/l1-brunn.webp', 'art-dialogue/C5/l1-mira.webp', 'art-dialogue/C5/l2-brunn.webp', 'art-dialogue/C5/l2-mira.webp', 'art-dialogue/C5/l3-brunn.webp', 'art-dialogue/C5/l3-mira.webp', 'art-dialogue/C5/l4-brunn.webp', 'art-dialogue/C5/l4-mira.webp', 'art-dialogue/C6/backdrop.webp', 'art-dialogue/C6/l1-mira.webp', 'art-dialogue/C6/l1-sorrel.webp', 'art-dialogue/C6/l2-mira.webp', 'art-dialogue/C6/l2-sorrel.webp', 'art-dialogue/C6/l3-mira.webp', 'art-dialogue/C6/l3-sorrel.webp', 'art-dialogue/C6/l4-mira.webp', 'art-dialogue/C6/l4-sorrel.webp', 'art-dialogue/closecall/backdrop-l3.webp', 'art-dialogue/closecall/backdrop.webp', 'art-dialogue/closecall/l1-mira.webp', 'art-dialogue/closecall/l1-sorrel.webp', 'art-dialogue/closecall/l2-mira.webp', 'art-dialogue/closecall/l2-sorrel.webp', 'art-dialogue/closecall/l3-mira.webp', 'art-dialogue/closecall/l3-sorrel.webp', 'art-dialogue/painting/backdrop.webp', 'art-dialogue/painting/l1-mira.webp', 'art-dialogue/painting/l1-sorrel.webp', 'art-dialogue/painting/l2-mira.webp', 'art-dialogue/painting/l2-sorrel.webp', 'art-dialogue/painting/l3-mira.webp', 'art-dialogue/painting/l3-sorrel.webp', 'art-dialogue/painting/l4-mira.webp', 'art-dialogue/painting/l4-sorrel.webp', 'art-dialogue/tavern/backdrop.webp', 'art-dialogue/tavern/l1-brunn.webp', 'art-dialogue/tavern/l1-mira.webp', 'art-dialogue/tavern/l2-brunn.webp', 'art-dialogue/tavern/l2-mira.webp', 'art-dialogue/tavern/l3-brunn.webp', 'art-dialogue/tavern/l3-mira.webp', 'art-dialogue/tavern/l4-brunn.webp', 'art-dialogue/tavern/l4-mira.webp', 'art-intro/cave/back-cat-mage.webp', 'art-intro/cave/back-cat-rogue.webp', 'art-intro/cave/back-cat-warrior.webp', 'art-intro/cave/back-dwarf-archer.webp', 'art-intro/cave/back-dwarf-rogue.webp', 'art-intro/cave/back-dwarf-warrior.webp', 'art-intro/cave/back-elf-archer.webp', 'art-intro/cave/back-elf-mage.webp', 'art-intro/cave/back-elf-rogue.webp', 'art-intro/cave/back-elf-warrior.webp', 'art-intro/cave/back-human-archer.webp', 'art-intro/cave/back-human-mage.webp', 'art-intro/cave/back-human-rogue.webp', 'art-intro/cave/back-human-warrior.webp', 'art-intro/cave/backdrop.webp', 'art-intro/endings/high-backdrop.webp', 'art-intro/endings/low-backdrop.webp', 'art-intro/endings/mid-backdrop.webp', 'art-intro/journal/book-zone2.webp', 'art-intro/journal/book-zone3.webp', 'art-intro/journal/book-zone4.webp', 'art-intro/journal/book-zone5.webp', 'art-intro/moods/C1/l1-mira.webp', 'art-intro/moods/C1/l2-mira.webp', 'art-intro/moods/C1/l3-mira.webp', 'art-intro/moods/C1/l4-mira.webp', 'art-intro/moods/C2/l1-sorrel.webp', 'art-intro/moods/C2/l2-sorrel.webp', 'art-intro/moods/C2/l3-sorrel.webp', 'art-intro/moods/C3a/l1-brunn.webp', 'art-intro/moods/C3a/l2-brunn.webp', 'art-intro/moods/C3a/l3-brunn.webp', 'art-intro/moods/C3b/l1-brunn.webp', 'art-intro/moods/C3b/l2-brunn.webp', 'art-intro/moods/C3b/l3-brunn.webp', 'art-intro/moods/D2-alt/l1-brunn.webp', 'art-intro/moods/D2-alt/l1-mira.webp', 'art-intro/moods/D2-alt/l2-brunn.webp', 'art-intro/moods/D2-alt/l2-mira.webp', 'art-intro/moods/D2-alt2/l1-brunn.webp', 'art-intro/moods/D2-alt2/l1-sorrel.webp', 'art-intro/moods/D2-alt2/l2-brunn.webp', 'art-intro/moods/D2-alt2/l2-sorrel.webp', 'art-intro/moods/D2/l1-mira.webp', 'art-intro/moods/D2/l1-sorrel.webp', 'art-intro/moods/D2/l2-mira.webp', 'art-intro/moods/D2/l2-sorrel.webp', 'art-intro/moods/D2/l3-mira.webp', 'art-intro/moods/D2/l3-sorrel.webp', 'art-intro/moods/D3/l1-brunn.webp', 'art-intro/moods/D3/l1-mira.webp', 'art-intro/moods/D3/l2-brunn.webp', 'art-intro/moods/D3/l2-mira.webp', 'art-intro/moods/F1/l1-mira.webp', 'art-intro/moods/F1/l2-mira.webp', 'art-intro/moods/F1/l3-mira.webp', 'art-intro/moods/F1/l4-mira.webp', 'art-intro/moods/F2/l1-sorrel.webp', 'art-intro/moods/F2/l2-sorrel.webp', 'art-intro/moods/F2/l3-sorrel.webp', 'art-intro/moods/F3/l1-brunn.webp', 'art-intro/moods/F3/l2-brunn.webp', 'art-intro/moods/F3/l3-brunn.webp', 'art6/tavern-2.webp', 'art6/tavern-3.webp', 'art6/tavern-4.webp', 'art6/tavern-5.webp', 'art6/zone2-01-no-way-out.webp', 'art6/zone2-02-maze-guy-question-mark.webp', 'art6/zone2-03-maze-guy-xs.webp', 'art6/zone2-04-maze-xs-guy-outside.webp', 'art6/zone3-01-crystal-defined-monsters.webp', 'art6/zone3-02-crystal-monsters-eyes-forming.webp', 'art6/zone3-03-crystal-hands-and-monster-shapes.webp', 'art6/zone3-04-crystal-hands-only.webp', 'art6/zone3-05-crystal-cracked-smoke.webp', 'art6/zone4-01-robed-circle-crystal.webp', 'art6/zone4-02-robed-circle-raised-hands.webp', 'art6/zone4-03-robed-circle-purple-tendrils.webp', 'art6/zone4-04-dark-robes-purple-tendrils.webp', 'art6/zone4-05-dark-robes-cracked-crystal.webp', 'art6/zone4-06-dark-robes-cracked-smoke.webp', 'art6/zone4-07-figures-thrown-back-smoke.webp', 'art6/zone5-01-handshake-crystal.webp', 'art6/zone5-02-figure-holding-book.webp', 'art6/zone5-03-figure-hood-down.webp', 'art6/zone5-04-crystal-between-two-figures.webp', 'art6/zone5-05-figure-before-council.webp', 'art6/zone5-06-tavern-toast.webp', 'art6/zone5-07-shop-glowing-stones.webp', 'art6/zone5-08-picnic-farthest.webp', 'art6/zone5-09-bedside-center.webp', 'art6/letter-note-before-you-enter.webp', 'art6/fight/boss-golem.png', 'art6/fight/z2-boar.png', 'art6/fight/z2-fairy.png', 'art6/fight/z2-goblin.png', 'art6/fight/z2-hobgoblin.png', 'art6/fight/z2-kobold.png', 'art6/fight/z2-orc.png', 'art6/fight/z2-pixies.png', 'art6/fight/z3-centaur.png', 'art6/fight/z3-direwolf.png', 'art6/fight/z3-ghoul.png', 'art6/fight/z3-harpy.png', 'art6/fight/z3-skeleton.png', 'art6/fight/z3-werewolf.png', 'art6/fight/z3-wraith.png', 'art6/fight/z4-gargoyle.png', 'art6/fight/z4-griffin.png', 'art6/fight/z4-lizardman.png', 'art6/fight/z4-manticore.png', 'art6/fight/z4-minotaur.png', 'art6/fight/z4-ogre.png', 'art6/fight/z4-scorpion.png', 'art6/fight/z5-basilisk.png', 'art6/fight/z5-chimera.png', 'art6/fight/z5-dragon.png', 'art6/fight/z5-hydra.png', 'art6/fight/z5-salamander.png', 'art6/fight/z5-shadowdrake.png', 'art6/fight/z5-wyvern.png', 'music/sick_father.mp3', 'music/camping.mp3', 'music/art_room.mp3', 'music/tavern.mp3', 'music/fighting.mp3', 'music/victory.mp3', 'music/menu.mp3', 'music/final_boss.mp3', 'music/death.mp3', 'music/decision_pulse.mp3', 'music/sacrifice.mp3', 'music/partial_fix.mp3', 'music/true_ending.mp3', 'music/credits.mp3', 'music/maze_zone2.mp3', 'music/maze_zone3.mp3', 'music/maze_zone4.mp3', 'music/maze_zone5.mp3', 'art6/gear/anchors.json', 'art6/gear/armour/cat/arm-cat-boot-L-boot.png', 'art6/gear/armour/cat/arm-cat-boot-L-softboot.png', 'art6/gear/armour/cat/arm-cat-boot-R-boot.png', 'art6/gear/armour/cat/arm-cat-boot-R-softboot.png', 'art6/gear/armour/cat/arm-cat-chest-plate-crouch.png', 'art6/gear/armour/cat/arm-cat-chest-plate.png', 'art6/gear/armour/cat/arm-cat-chest-robe-crouch.png', 'art6/gear/armour/cat/arm-cat-chest-robe.png', 'art6/gear/armour/cat/arm-cat-chest-vest-crouch.png', 'art6/gear/armour/cat/arm-cat-chest-vest.png', 'art6/gear/armour/cat/arm-cat-glove-main-gauntlet.png', 'art6/gear/armour/cat/arm-cat-glove-main-wraps.png', 'art6/gear/armour/cat/arm-cat-glove-off-gauntlet.png', 'art6/gear/armour/cat/arm-cat-glove-off-wraps.png', 'art6/gear/armour/cat/arm-cat-helmet-helm.png', 'art6/gear/armour/cat/arm-cat-helmet-hood.png', 'art6/gear/armour/cat/arm-cat-helmet-hood@cat-rogue.png', 'art6/gear/armour/dw/arm-dw-boot-L-boot.png', 'art6/gear/armour/dw/arm-dw-boot-L-softboot.png', 'art6/gear/armour/dw/arm-dw-boot-R-boot.png', 'art6/gear/armour/dw/arm-dw-boot-R-softboot.png', 'art6/gear/armour/dw/arm-dw-chest-plate-crouch.png', 'art6/gear/armour/dw/arm-dw-chest-plate.png', 'art6/gear/armour/dw/arm-dw-chest-plate@dwarf-archer.png', 'art6/gear/armour/dw/arm-dw-chest-robe-crouch.png', 'art6/gear/armour/dw/arm-dw-chest-robe.png', 'art6/gear/armour/dw/arm-dw-chest-vest-crouch.png', 'art6/gear/armour/dw/arm-dw-chest-vest.png', 'art6/gear/armour/dw/arm-dw-glove-main-gauntlet.png', 'art6/gear/armour/dw/arm-dw-glove-main-wraps.png', 'art6/gear/armour/dw/arm-dw-glove-off-gauntlet.png', 'art6/gear/armour/dw/arm-dw-glove-off-wraps.png', 'art6/gear/armour/dw/arm-dw-helmet-helm.png', 'art6/gear/armour/dw/arm-dw-helmet-hood.png', 'art6/gear/armour/hm/arm-hm-boot-L-boot.png', 'art6/gear/armour/hm/arm-hm-boot-L-softboot.png', 'art6/gear/armour/hm/arm-hm-boot-R-boot.png', 'art6/gear/armour/hm/arm-hm-boot-R-softboot.png', 'art6/gear/armour/hm/arm-hm-boots-boot.png', 'art6/gear/armour/hm/arm-hm-boots-softboot.png', 'art6/gear/armour/hm/arm-hm-chest-plate-crouch.png', 'art6/gear/armour/hm/arm-hm-chest-plate.png', 'art6/gear/armour/hm/arm-hm-chest-robe-crouch.png', 'art6/gear/armour/hm/arm-hm-chest-robe.png', 'art6/gear/armour/hm/arm-hm-chest-vest-crouch.png', 'art6/gear/armour/hm/arm-hm-chest-vest.png', 'art6/gear/armour/hm/arm-hm-glove-main-gauntlet.png', 'art6/gear/armour/hm/arm-hm-glove-main-wraps.png', 'art6/gear/armour/hm/arm-hm-glove-off-gauntlet.png', 'art6/gear/armour/hm/arm-hm-glove-off-wraps.png', 'art6/gear/armour/hm/arm-hm-gloves-gauntlet.png', 'art6/gear/armour/hm/arm-hm-gloves-wraps.png', 'art6/gear/armour/hm/arm-hm-helmet-helm.png', 'art6/gear/armour/hm/arm-hm-helmet-hood.png', 'art6/gear/bases/base-cat-mage.png', 'art6/gear/bases/base-cat-rogue.png', 'art6/gear/bases/base-cat-warrior.png', 'art6/gear/bases/base-dwarf-archer.png', 'art6/gear/bases/base-dwarf-rogue.png', 'art6/gear/bases/base-dwarf-warrior.png', 'art6/gear/bases/base-elf-archer.png', 'art6/gear/bases/base-elf-mage.png', 'art6/gear/bases/base-elf-rogue.png', 'art6/gear/bases/base-elf-warrior.png', 'art6/gear/bases/base-human-archer.png', 'art6/gear/bases/base-human-mage.png', 'art6/gear/bases/base-human-rogue.png', 'art6/gear/bases/base-human-warrior.png', 'art6/gear/held/held-axe-r90.png', 'art6/gear/held/held-axe.png', 'art6/gear/held/held-bow.png', 'art6/gear/held/held-buckler.png', 'art6/gear/held/held-dagger-r90.png', 'art6/gear/held/held-dagger.png', 'art6/gear/held/held-mace-r90.png', 'art6/gear/held/held-mace.png', 'art6/gear/held/held-staff.png', 'art6/gear/held/held-sword-r90.png', 'art6/gear/held/held-sword.png', 'art6/gear/held/held-tome.png', 'art6/gear/held/held-tower.png']
T1=['art-skills/paper-tile@2x.webp', 'art-skills/paper-tile@3x.webp', 'art-skills/tab-skills@2x.webp', 'art-skills/tab-skills@3x.webp', 'art-intro/journal/book-open-zone1.webp', 'art-intro/journal/monsters/z1-bat.webp', 'art-intro/journal/monsters/z1-bigbug.webp', 'art-intro/journal/monsters/z1-fungus.webp', 'art-intro/journal/monsters/z1-rat.webp', 'art-intro/journal/monsters/z1-slime.webp', 'art-intro/journal/monsters/z1-spider.webp', 'art-intro/journal/monsters/z1-toad.webp', 'art6/camp/camp-arguing-weapons-cat.webp', 'art6/camp/camp-arguing-weapons-dwarf-cat.webp', 'art6/camp/camp-arguing-weapons-dwarf-elf-cat.webp', 'art6/camp/camp-arguing-weapons-elf-cat.webp', 'art6/camp/camp-arguing-weapons-human-cat.webp', 'art6/camp/camp-arguing-weapons-human-elf-cat.webp', 'art6/camp/camp-arguing-weapons.webp', 'art6/camp/camp-celebrating-cat.webp', 'art6/camp/camp-celebrating-dwarf-cat.webp', 'art6/camp/camp-celebrating-dwarf-elf-cat.webp', 'art6/camp/camp-celebrating-dwarf.webp', 'art6/camp/camp-celebrating-elf-cat.webp', 'art6/camp/camp-celebrating-elf.webp', 'art6/camp/camp-celebrating-human-cat.webp', 'art6/camp/camp-celebrating-human-elf-cat.webp', 'art6/camp/camp-celebrating-human.webp', 'art6/camp/camp-celebrating.webp', 'art6/camp/camp-eating-cat.webp', 'art6/camp/camp-eating-dwarf-cat.webp', 'art6/camp/camp-eating-dwarf-elf-cat.webp', 'art6/camp/camp-eating-dwarf.webp', 'art6/camp/camp-eating-elf-cat.webp', 'art6/camp/camp-eating-elf.webp', 'art6/camp/camp-eating-human-cat.webp', 'art6/camp/camp-eating-human-elf-cat.webp', 'art6/camp/camp-eating-human.webp', 'art6/camp/camp-eating.webp', 'art6/camp/camp-injured-cat.webp', 'art6/camp/camp-injured-dwarf-cat.webp', 'art6/camp/camp-injured-dwarf-elf-cat.webp', 'art6/camp/camp-injured-dwarf.webp', 'art6/camp/camp-injured-elf-cat.webp', 'art6/camp/camp-injured-elf.webp', 'art6/camp/camp-injured-human-cat.webp', 'art6/camp/camp-injured-human-elf-cat.webp', 'art6/camp/camp-injured-human.webp', 'art6/camp/camp-injured.webp', 'art6/tavern/tavern-1-cat.webp', 'art6/tavern/tavern-1-dwarf-cat.webp', 'art6/tavern/tavern-1-dwarf-elf-cat.webp', 'art6/tavern/tavern-1-dwarf.webp', 'art6/tavern/tavern-1-elf-cat.webp', 'art6/tavern/tavern-1-elf.webp', 'art6/tavern/tavern-1-human-cat.webp', 'art6/tavern/tavern-1-human-elf-cat.webp', 'art6/tavern/tavern-1-human.webp', 'art6/shop/owner-1.webp', 'art6/shop/owner-2.webp', 'art6/shop/owner-3.webp', 'art6/shop/owner-4.webp', 'assets-v2/maze-pbr/door_z1_albedo.webp', 'assets-v2/maze-pbr/door_z1_normal.webp', 'assets-v2/maze-pbr/door_z1_rme.webp', 'assets-v2/maze-pbr/door_z2_albedo.webp', 'assets-v2/maze-pbr/door_z2_normal.webp', 'assets-v2/maze-pbr/door_z2_rme.webp', 'assets-v2/maze-pbr/door_z3_albedo.webp', 'assets-v2/maze-pbr/door_z3_normal.webp', 'assets-v2/maze-pbr/door_z3_rme.webp', 'assets-v2/maze-pbr/door_z4_albedo.webp', 'assets-v2/maze-pbr/door_z4_normal.webp', 'assets-v2/maze-pbr/door_z4_rme.webp', 'assets-v2/maze-pbr/door_z5_albedo.webp', 'assets-v2/maze-pbr/door_z5_normal.webp', 'assets-v2/maze-pbr/door_z5_rme.webp', 'assets-v2/maze-pbr/camp_hearth_stone_albedo.webp', 'assets-v2/maze-pbr/camp_hearth_stone_normal.webp', 'assets-v2/maze-pbr/camp_hearth_stone_rme.webp', 'assets-v2/maze-pbr/tavern_timber_albedo.webp', 'assets-v2/maze-pbr/tavern_timber_normal.webp', 'assets-v2/maze-pbr/tavern_timber_rme.webp', 'assets-v2/maze-pbr/door_open_threshold_albedo.webp', 'assets-v2/maze-pbr/door_open_threshold_normal.webp', 'assets-v2/maze-pbr/door_open_threshold_rme.webp', 'assets-v2/maze-pbr/tavern_sign_emblem.webp', 'art-intro/cave/title.webp', 'art-intro/journal/book-zone1.webp', 'art-intro/menu/title-wall.webp', 'art-intro/brand/logo3-neon-chosen-v1.jpg', 'art-intro/brand/logo-sound-3-neon-glow.mp3', 'art-intro/brand/faith-badge-matthew-5-13-16.jpg', 'art6/treasure-room.webp', 'art6/cat-angry.webp', 'art6/cat-calm.webp', 'art6/cat-happy.webp', 'art6/cat-shock.webp', 'art6/dwarf-angry.webp', 'art6/dwarf-calm.webp', 'art6/dwarf-happy.webp', 'art6/dwarf-shock.webp', 'art6/elf-angry.webp', 'art6/elf-calm.webp', 'art6/elf-happy.webp', 'art6/elf-shock.webp', 'art6/knight-angry.webp', 'art6/knight-calm.webp', 'art6/knight-happy.webp', 'art6/knight-shock.webp', 'art6/tavern-1.webp', 'art6/zone1-01-rat-entrance.webp', 'art6/zone1-02-slime.webp', 'art6/zone1-03-spider-toward-tavern.webp', 'art6/fight/p-cat-mage.png', 'art6/fight/p-cat-rogue.png', 'art6/fight/p-cat-warrior.png', 'art6/fight/p-dwarf-archer.png', 'art6/fight/p-dwarf-rogue.png', 'art6/fight/p-dwarf-warrior.png', 'art6/fight/p-elf-archer.png', 'art6/fight/p-elf-mage.png', 'art6/fight/p-elf-rogue.png', 'art6/fight/p-elf-warrior.png', 'art6/fight/p-human-archer.png', 'art6/fight/p-human-mage.png', 'art6/fight/p-human-rogue.png', 'art6/fight/p-human-warrior.png', 'art6/fight/z1-bat.png', 'art6/fight/z1-bigbug.png', 'art6/fight/z1-fungus.png', 'art6/fight/z1-rat.png', 'art6/fight/z1-slime.png', 'art6/fight/z1-spider.png', 'art6/fight/z1-toad.png', 'music/title_intro.mp3', 'music/maze_zone1.mp3', 'art6/seam/archway-tavern-64.png', 'art6/seam/archway-tavern-glow-64.png', 'art6/seam/archway-tavern-128.png', 'art6/seam/archway-tavern-glow-128.png', 'art6/seam/archway-stone-mask-64.png', 'art6/seam/archway-stone-mask-128.png', 'art6/seam/safe-post-64.png', 'art6/seam/tints.json', 'art6/map/map-room-open-96.png', 'art6/map/map-door-closed-96.png', 'art6/map/map-camp-96.png', 'art6/map/map-tavern-96.png', 'art6/hud/compass-rose-144.png', 'art6/hud/compass-rose-48.png', 'art6/fight/z1-crayfish.png', 'art6/fight/z1-glowworm.png', 'art6/fight/z1-mole.png', 'art6/fight/z2-treant.png', 'art6/fight/z2-vine.png', 'art6/fight/z2-wasp.png', 'art6/fight/z3-banshee.png', 'art6/fight/z3-bonecrawler.png', 'art6/fight/z3-mimic.png', 'art6/fight/z4-cyclops.png', 'art6/fight/z4-hellhound.png', 'art6/fight/z4-lamia.png', 'art6/fight/z5-ashphoenix.png', 'art6/fight/z5-behemoth.png', 'art6/fight/z5-gorgon.png']
def tier2_count(pg):
    return pg.evaluate("""async([t2,t1])=>{const mc=await caches.open('sa-media-v1');const have=new Set((await mc.keys()).map(k=>new URL(k.url).pathname.replace(/^\\//,'')));
      return {t2:t2.length,cached:t2.filter(u=>have.has(u.split('?')[0])).length,t1:t1.length,t1cached:t1.filter(u=>have.has(u.split('?')[0])).length,media:(await mc.keys()).length};}""", [T2, T1])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    # ---------- Session A: legacy seed + activation + save integrity ----------
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "A")
    pg.goto(BASE + "__qa_seed")
    seed = pg.evaluate("""async fix=>{for(const k in fix)localStorage.setItem(k,fix[k]);
      const a=await caches.open('sota-s1-v99');await a.put('/art6/camp/camp-eating.webp',await fetch('/art6/camp/camp-eating.webp'));await a.put('/index.html',await fetch('/index.html'));
      const m=await caches.open('sota-s1-media');await m.put('/music/menu.mp3',await fetch('/music/menu.mp3'));
      await caches.open('sota-s1-code-v113');await caches.open('sa-code-v113');
      return await caches.keys();}""", FIX)
    before = ls_all(pg)
    R["steps"]["A_seeded_caches"] = seed; R["steps"]["A_seeded_save_keys"] = sorted(before)
    pg.goto(BASE + "index.html", wait_until="domcontentloaded", timeout=120000)
    wait_js(pg,"navigator.serviceWorker.controller!==null")
    pg.wait_for_timeout(3000)
    sw = pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>({active:r.active&&r.active.state,script:r.active&&r.active.scriptURL,controller:!!navigator.serviceWorker.controller}))")
    ci = caches_info(pg)
    mig = pg.evaluate("caches.open('sa-media-v1').then(async m=>({legacy_camp_eating_migrated:!!(await m.match('/art6/camp/camp-eating.webp')),legacy_menu_mp3_migrated:!!(await m.match('/music/menu.mp3')),index_html_in_media:!!(await m.match('/index.html'))}))")
    after = ls_all(pg)
    diff = {k: ("same" if before.get(k) == after.get(k) else "CHANGED/MISSING") for k in before}
    R["steps"]["A_sw"] = sw; R["steps"]["A_caches_after_activate"] = ci; R["steps"]["A_migration"] = mig
    R["steps"]["A_save_compare"] = diff; R["steps"]["A_save_identical"] = all(v == "same" for v in diff.values())
    R["steps"]["A_legacy_purged"] = not any(k.startswith("sota-s1-") for k in ci) and "sa-code-v113" not in ci
    R["steps"]["A_tier2"] = tier2_count(pg)
    SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(800)
    R["shots"].append(shot(pg, "p1_A_after_legacy_activation.png"))
    R["steps"]["A_mon"] = mon.dump(); c.close(); json.dump(R, open(OUT + "/logs/probe1_sw.json", "w"), indent=1, default=str)

    # ---------- Session B: Download All interrupt (offline mid-download) + resume; partial offline reload ----------
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "B")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    slow = {"on": True}
    def delay(route):
        if slow["on"]: time.sleep(0.25)
        route.continue_()
    c.route("**/*.webp", delay); c.route("**/*.mp3", delay); c.route("**/*.png", delay)
    boot(pg, saved=True)
    R["steps"]["B_state_after_continue"] = pg.evaluate("({title:SOTA.intro.titleOpen(),zone:SOTA.state().zone})")
    R["steps"]["B_saved_before"] = ls_all(pg)
    # open party screen so .ioff button is in DOM if not on title; we are in maze -> use SOTA_OFFLINE API and also real button when visible
    R["steps"]["B_status_initial"] = pg.evaluate("SOTA_OFFLINE.status()")
    pg.evaluate("SOTA_OFFLINE.start()")
    prog = []
    t0 = time.time()
    while time.time() - t0 < 90:
        st = pg.evaluate("SOTA_OFFLINE.status()"); prog.append([round(time.time()-t0, 1), st["cached"], st["downloading"]])
        if st["cached"] >= 40 and st["downloading"]: break
        pg.wait_for_timeout(300)
    R["steps"]["B_progress_before_interrupt"] = prog[-1]
    R["shots"].append(shot(pg, "p1_B_downloading_before_interrupt.png"))
    mon.offline = True; c.set_offline(True)
    tl = []
    t1 = time.time()
    while time.time() - t1 < 25:
        st = pg.evaluate("SOTA_OFFLINE.status()"); tl.append([round(time.time()-t1, 1), st["cached"], st["downloading"], st["paused"], st["error"]])
        if not st["downloading"] and time.time() - t1 > 2: break
        pg.wait_for_timeout(500)
    R["steps"]["B_offline_timeline"] = tl[::max(1, len(tl)//12)] + [tl[-1]]
    R["steps"]["B_status_after_interrupt"] = pg.evaluate("SOTA_OFFLINE.status()")
    R["steps"]["B_labels_after_interrupt"] = pg.evaluate("[...document.querySelectorAll('.ioff')].map(b=>[b.textContent,b.dataset.state])")
    R["steps"]["B_tier2_after_interrupt"] = tier2_count(pg)
    # UI responsiveness while interrupted
    R["steps"]["B_responsive_js"] = pg.evaluate("(()=>{const t=performance.now();let x=0;for(let i=0;i<1e6;i++)x+=i;return Math.round(performance.now()-t)})()")
    pg.evaluate("SOTA.act('right')"); pg.wait_for_timeout(500)
    R["steps"]["B_state_after_turn"] = pg.evaluate("SOTA.state()")
    R["shots"].append(shot(pg, "p1_B_interrupted_offline.png"))
    mon.offline = False; c.set_offline(False); pg.wait_for_timeout(1000)
    # resume
    pg.evaluate("SOTA_OFFLINE.refresh()"); pg.wait_for_timeout(800)
    R["steps"]["B_status_back_online_before_resume"] = pg.evaluate("SOTA_OFFLINE.status()")
    cached_at_resume = R["steps"]["B_status_back_online_before_resume"]["cached"]
    pg.evaluate("SOTA_OFFLINE.start()")
    prog2 = []; t2 = time.time()
    while time.time() - t2 < 240:
        st = pg.evaluate("SOTA_OFFLINE.status()"); prog2.append([round(time.time()-t2, 1), st["cached"], st["downloading"], st["done"], st["paused"], st["error"]])
        if st["done"] or (not st["downloading"] and time.time() - t2 > 3): break
        pg.wait_for_timeout(500)
    R["steps"]["B_resume_progress"] = prog2[::max(1, len(prog2)//12)] + [prog2[-1]]
    R["steps"]["B_cached_at_resume"] = cached_at_resume
    R["steps"]["B_status_after_resume"] = pg.evaluate("SOTA_OFFLINE.status()")
    R["steps"]["B_tier2_after_resume"] = tier2_count(pg)
    slow["on"] = False
    R["shots"].append(shot(pg, "p1_B_after_resume.png"))
    # If resume completed -> full; else record partial and do partial offline reload now
    full_after_resume = R["steps"]["B_status_after_resume"]["done"]
    saved_mid = ls_all(pg)
    # partial offline reload: if full, create partial by... we already passed partial stage. Do partial test only if not full.
    R["steps"]["B_mon"] = mon.dump()
    c.close(); json.dump(R, open(OUT + "/logs/probe1_sw.json", "w"), indent=1, default=str)

    # ---------- Session C: partial download -> offline reload ----------
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "C")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    slow["on"] = True
    c.route("**/*.webp", delay); c.route("**/*.mp3", delay); c.route("**/*.png", delay)
    boot(pg, saved=True)
    pg.evaluate("SOTA_OFFLINE.start()")
    t0 = time.time()
    while time.time() - t0 < 90:
        st = pg.evaluate("SOTA_OFFLINE.status()")
        if st["cached"] >= 60 and st["downloading"]: break
        pg.wait_for_timeout(300)
    pg.evaluate("SOTA_OFFLINE.cancel()"); pg.wait_for_timeout(1500)
    slow["on"] = False
    R["steps"]["C_status_partial"] = pg.evaluate("SOTA_OFFLINE.status()")
    R["steps"]["C_tier2_partial"] = tier2_count(pg)
    R["steps"]["C_caches_partial"] = caches_info(pg)
    saved_c = ls_all(pg)
    R["shots"].append(shot(pg, "p1_C_partial_download_paused.png"))
    mon.offline = True; c.set_offline(True)
    pg.goto(BASE + "index.html", wait_until="domcontentloaded", timeout=120000)
    wait_js(pg,'window.SOTA&&SOTA.rpg',60000)
    SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(1500)
    R["steps"]["C_offline_reload_title"] = pg.evaluate("({title:SOTA.intro.titleOpen(),buttons:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()).filter(Boolean)})")
    R["steps"]["C_offline_reload_sw_controller"] = pg.evaluate("!!navigator.serviceWorker.controller")
    R["shots"].append(shot(pg, "p1_C_partial_offline_reload_title.png"))
    try:
        tap(pg, "text=Continue"); pg.wait_for_timeout(1500)
        if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.longPress()")
        pg.wait_for_timeout(3000)
    except Exception as e:
        R["steps"]["C_continue_err"] = str(e)[:200]
    R["steps"]["C_offline_state"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live()?SOTA.rpg.live().party.map(c=>c.name):null})")
    R["steps"]["C_offline_status_label"] = pg.evaluate("SOTA_OFFLINE.status()")
    R["shots"].append(shot(pg, "p1_C_partial_offline_reload_ingame.png"))
    after_c = ls_all(pg)
    R["steps"]["C_save_compare"] = {k: ("same" if saved_c.get(k) == after_c.get(k) else "CHANGED/MISSING") for k in saved_c}
    R["steps"]["C_save_identical"] = all(v == "same" for v in R["steps"]["C_save_compare"].values())
    R["steps"]["C_offline_images_broken"] = pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src).slice(0,20)")
    R["steps"]["C_mon"] = mon.dump()
    mon.offline = False; c.set_offline(False)
    c.close(); json.dump(R, open(OUT + "/logs/probe1_sw.json", "w"), indent=1, default=str)

    # ---------- Session D: full download -> offline reload ----------
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "D")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    boot(pg, saved=True)
    pg.evaluate("SOTA_OFFLINE.start()")
    t0 = time.time()
    while time.time() - t0 < 240:
        st = pg.evaluate("SOTA_OFFLINE.status()")
        if st["done"] or (not st["downloading"] and time.time() - t0 > 3): break
        pg.wait_for_timeout(500)
    R["steps"]["D_status_full"] = pg.evaluate("SOTA_OFFLINE.status()")
    R["steps"]["D_tier2_full"] = tier2_count(pg)
    R["steps"]["D_caches_full"] = caches_info(pg)
    saved_d = ls_all(pg)
    mon.offline = True; c.set_offline(True)
    pg.goto(BASE + "index.html", wait_until="domcontentloaded", timeout=120000)
    wait_js(pg,'window.SOTA&&SOTA.rpg',60000)
    SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(1500)
    R["steps"]["D_offline_reload_title"] = pg.evaluate("({title:SOTA.intro.titleOpen(),buttons:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()).filter(Boolean)})")
    R["steps"]["D_offline_reload_sw_controller"] = pg.evaluate("!!navigator.serviceWorker.controller")
    R["shots"].append(shot(pg, "p1_D_full_offline_reload_title.png"))
    try:
        tap(pg, "text=Continue"); pg.wait_for_timeout(1500)
        if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.longPress()")
        pg.wait_for_timeout(3000)
    except Exception as e:
        R["steps"]["D_continue_err"] = str(e)[:200]
    R["steps"]["D_offline_state"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live()?SOTA.rpg.live().party.map(c=>c.name):null})")
    R["shots"].append(shot(pg, "p1_D_full_offline_reload_ingame.png"))
    # walk a bit offline to pull zone media from cache
    for k in ["fwd", "right", "fwd", "left"]:
        try: pg.evaluate(f"SOTA.act('{k}')"); pg.wait_for_timeout(400)
        except Exception: pass
    R["steps"]["D_offline_state_after_walk"] = pg.evaluate("SOTA.state()")
    R["shots"].append(shot(pg, "p1_D_full_offline_after_walk.png"))
    after_d = ls_all(pg)
    R["steps"]["D_save_compare"] = {k: ("same" if saved_d.get(k) == after_d.get(k) else "CHANGED/MISSING") for k in saved_d}
    R["steps"]["D_save_identical"] = all(v == "same" for v in R["steps"]["D_save_compare"].values())
    R["steps"]["D_offline_images_broken"] = pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src).slice(0,20)")
    R["steps"]["D_mon"] = mon.dump()
    c.close(); b.close()
json.dump(R, open(OUT + "/logs/probe1_sw.json", "w"), indent=1, default=str)
print(json.dumps(R, indent=1, default=str)[:9000])
