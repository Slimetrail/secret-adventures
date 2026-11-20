/* SA skill icons (t3335u; hold lifted for this update only, t3333u). Original 8-bit art by Graphics Lead, 2026-11-19/20 ET.
   16x16 inline pixel grids, drawn as SVG rects with crispEdges. No image files, no network.
   Same API style as item-icons.js: SOTA_SKILL_ICONS.svg(id), .has(id), .all().
   Letters: K outline, C class band, L/M/D light/mid/dark ramp, A kind or material accent, W highlight and pip fill, "." clear.
   Ranks: "<id>2" and "<id>3" (or svg(id, rank)) give the same base icon with 1 or 2 pips in the top-left pip spot (x0-6, y0-3),
   which every base icon keeps clear. The class band is the corner triangle at bottom right (x+y >= 25).
   Ids without art, and ranks outside 1-3 (svg(id,0), svg(id,4), "<id>4"), return "" from svg() and false from has(), so callers fall back to the skill name. Built by tools/build.py. */
(function(root){
"use strict";
const K="#1e140c",W="#e6dcc0";
const CLS={"warrior":"#b4483a","archer":"#4e7a3a","rogue":"#8c879c","mage":"#416bab"};
const NEW_IDS=["sunder","whirl","bulwark","crush","earth","lion","steelstorm","colossus","warlord","worldbreaker","gouge","fan","vanish","venomfang","nightblades","heartseeker","shadowdance","deathmark","eclipse","nightfall","piercing","scatter","eagle","longshot","thorns","huntmark","tempest","sunshot","meteor","comet","flame","renew","chain","ward","fallstar","blizzard","greatmend","sunfire","maelstrom","starfall"];
const OLD_IDS=["cleave","bash","rally","rage","quake","titan","stab","poison","smoke","flurry","shadow","assassin","aimed","volley","pin","hawk","rain","star","bolt","frost","mend","storm","nova","rift"];
const I={
 sunder:{c:"warrior",k:"phys",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#7a5634"},
  g:"..............K.|.............KWK|............KWLK|...........KWLK.|..KKK......KWK..|.KLLLK....KLLMK.|KLMMMLK..KDKMMMK|KLMMMMLKKDKMMMMK|.KLMMMMLMDKMMMK.|..KLMMMLDKMMMK..|..KLMMMLMDKMMK.K|...KLMMLDKMMK.KK|...KLMMDKMMMKKCK|...KAAAAAAAAKCCK|....KMMMMMMKCCCK|.....KKKKKKKKKKK"},
 whirl:{c:"warrior",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#a4adaa"},
  g:"................|..............K.|.........KKKKKLK|........KLMMMMDK|.....KKKLKKKKKK.|....KLMMDMMDWMK.|...KMKKKKKKKLK..|....KKLMMMMMDK..|....KMKKKKKKK...|.....KKWLMLDK...|.....KMKKKMK...K|......KKLMDK..KK|...K..KMKKKK.KCK|..KAKK.KKMKAKCCK|...KKAKKMK.KCCCK|.....K..K.KKKKKK"},
 bulwark:{c:"warrior",k:"guard",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#c9a24c"},
  g:"................|................|................|.......KKKKKK...|.....KKAAAAAAK..|....KLMMAALMMK..|....KMWMAAMWMK..|....KLLDAALLDK..|....KLMDAALMDK..|....KLDDAALDDK..|....KMWMAAMWMK.K|....KMLDAALLDKKK|.....KMDAALDKKCK|......KDAADKKCCK|.......KLDKKCCCK|........KKKKKKKK"},
 crush:{c:"warrior",k:"phys",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#7a5634"},
  g:"..........KK....|.........KLDKK..|.........KKKKMK.|........KLMMKKMK|.......KLDWLMKK.|......KLDWLMMLMK|.....KLMMLMMMMDK|......KMMMMMMDK.|.......KMMMMDK..|......KMAMDDKK..|.....KAAKKKKKMKK|....KAAK.....KKK|...KAAK......KCK|..KAAK......KCCK|.KDDK......KCCCK|..KK......KKKKKK"},
 earth:{c:"warrior",k:"phys",p:{"L":"#a09a86","M":"#6e6656","D":"#443f36","A":"#8b908c"},
  g:".............K..|............KDK.|...........KDK..|........KKKDK...|.......KAADK....|.KK...KWAAK.KK..|KLMK.KWAAAKKLMK.|KMDKKAAAAAAKMDK.|.KKKKKAAAAKKKK..|KLLLMKKAAKKLLMK.|KLMMMMKKKKLMMDKK|KLMMMMMKKLMMMDKK|KLMMMMMLLMMMDKCK|KMDDDDDDDDDDKCCK|.KKKKKKKKKKKCCCK|..........KKKKKK"},
 lion:{c:"warrior",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#7e3028"},
  g:"................|................|.............K..|.........K..KWK.|.....K..KWK.KLK.|....KWK.KLKKLDK.|....KLKKLDKKMK..|...KLDKKMK.KMK..|...KMK.KMKKLDK..|...KMKKLDKKMK...|..KLDKKMK.KDK..K|..KMK.KDKKMK..KK|..KDKKMK.KAK.KCK|.KMK.KAK..K.KCCK|.KAK..K....KCCCK|..K.......KKKKKK"},
 steelstorm:{c:"warrior",k:"phys",p:{"L":"#c3c6bd","D":"#50555a","A":"#7a5634"},
  g:"............KK..|........KK.KDDK.|.......KDDKKAAK.|.......KAAKDDDDK|...KK.KDDDDKLDK.|..KDDK.KLDKKLDK.|..KAAK.KLDKKLDK.|.KDDDDKKLDKKLDK.|..KLDK.KLDKKLDK.|..KLDK.KLDKKLDK.|..KLDK.KLDKKDK.K|..KLDK.KDK..K.KK|..KLDK..K....KCK|..KLDK......KCCK|..KDK......KCCCK|...K......KKKKKK"},
 colossus:{c:"warrior",k:"phys",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#7a5634"},
  g:"................|................|................|.......KK.KK....|....KKKWMKWMK...|...KWKKLKKLKLK..|..KLMKLDKLDKMK..|..KMDKMDKMDKMK..|..KKKKKKKKLLDK..|..KWLLLLLLMMDK..|..KDDDDDDDMMDK.K|..KMDDDDDDDDDKKK|...KKAAAAAAKKKCK|....KAAAAAAKKCCK|....KAAAAAAKCCCK|.....KKKKKKKKKKK"},
 warlord:{c:"warrior",k:"phys",p:{"L":"#b0584a","M":"#7a3028","D":"#481c18","A":"#8b908c"},
  g:"........K.......|.......KWKKKKKK.|.......KALLLLLDK|.......KALMMMDK.|.......KALMDDDK.|.......KALDWWK..|.......KALDWLMK.|.......KALMLMDK.|.......KAMDDDDDK|.......KAKKKKKK.|.......KAK.....K|.......KAK....KK|.......KAK...KCK|.......KAK..KCCK|.......KAK.KCCCK|........K.KKKKKK"},
 worldbreaker:{c:"warrior",k:"phys",p:{"L":"#a09a86","M":"#6e6656","D":"#443f36","A":"#8b908c"},
  g:"........KK......|.......KDDK.....|.......KDDK.....|.......KDDK.....|.....KKDDDDK....|....KLLDAALMK...|...KLDMDAALMMK..|...KDWLDAALMDK..|..KLWLMDAKLMMMK.|..KLLMMDKLMMMDK.|..KMMMMDKMMMMDKK|...KLMMMDKLMDKKK|...KMMMDKLMMDKCK|....KMMDDKMDKCCK|.....KKDKMKKCCCK|.......KKKKKKKKK"},
 gouge:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#7a5634"},
  g:"................|................|................|................|....KKK.........|...KLLDK........|..KLMDWLK.......|..KLDKKMK.......|..KMK.KDAK.K....|..KMK..KAAKAK...|..KDK...KAAAAK.K|...K....KAAKAAKK|.........KAAAKCK|..........KAKCCK|...........KCCCK|..........KKKKKK"},
 fan:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#7a5634"},
  g:"................|................|................|........K.......|...K...KLK..K...|..KMK..KMK.KLK..|...KLK.KMK.KMK..|...KDK.KMK.KDK..|....KLKKDKKMK...|.KKKKDKKAKMK.KK.|KLMMKKAKAKAKKLDK|.KKDAKKKK.KKADKK|...KKAKAAKKAKKCK|.....KKAAK.KKCCK|.......KK..KCCCK|..........KKKKKK"},
 vanish:{c:"rogue",k:"guard",p:{"L":"#8a92b4","M":"#666e94","D":"#4a5070","A":"#c9a24c"},
  g:"................|........KKK.....|.......KWWLK....|.......KWDDMK...|......KWKKKLMK..|.....KWLKKKLDK..|.....KWMKKKLDK..|.....KLDKKKLDK..|....KLMDAAALMMK.|....KLMMLLLMMDK.|...KLMMMMMMMMDKK|...KLMDMMDMMDDKK|...KMDKMDKMDKKCK|..KMKK.KK.KKKCCK|...KKMKLDKMKCCCK|.....K.KK.KKKKKK"},
 venomfang:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#a3a23a"},
  g:"...........KK...|..........KDDK..|..........KDDK..|.........KKDDKK.|........KDDDDDDK|........KLDDAKK.|........KMWMAK..|........KLLDK...|........KLDAK...|.......KLDAK....|.......KDAK....K|......KMAK....KK|......KAKK...KCK|.....K.KKAK.KCCK|....KAK..K.KCCCK|.....K....KKKKKK"},
 nightblades:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#77709a"},
  g:"................|.............K..|............KWK.|.............K..|.....K.....K....|....KLK...KLK...|..K.KMMK.KLDK...|.KWK.KMMKLDK.K..|..K...KLLDK.KWK.|......KLDDK.KK..|...K.KLDKMMKAK.K|..KAKLDK.KMMK.KK|...KDDK..KADDKCK|..KDDAK...KKKCCK|.KDKKK.....KCCCK|..K.......KKKKKK"},
 heartseeker:{c:"rogue",k:"phys",p:{"L":"#b0584a","M":"#7a3028","D":"#481c18","A":"#8b908c"},
  g:"................|.............K..|............KWK.|...........KAK..|.....KKK.KKAK...|....KLLMKMALK...|...KLWLMDALMMK..|...KLLMDALMMDK..|...KMMDALMMMDK..|....KDALMMMDK...|....KALMMMDK...K|..KKAKKMMDK...KK|.KDAK..KMK...KCK|.KADK..KDK..KCCK|..KK....K..KCCCK|..........KKKKKK"},
 shadowdance:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#77709a"},
  g:"................|................|........K.......|.......KWK......|......KLMK.K....|......KMK.KAK...|.....KLMKKAK....|....KLMKKADK....|...KLMKAADK.KK..|...KLMADDKKKAAK.|..KLMADKKAAAKK.K|.KDKADKAAKKK..KK|.KDDKAADDDK..KCK|.KDDDDDKKK..KCCK|KDKKKKK....KCCCK|.K........KKKKKK"},
 deathmark:{c:"rogue",k:"phys",p:{"L":"#cfc4a2","M":"#9a8d6c","D":"#5c533e","A":"#8b908c"},
  g:"................|.............K..|...........KKDK.|..........KDDK..|...KKKKKKKKADK..|..KLWLLLLDALK...|..KLMMMMDALDK...|..KMKMMMMDKMK...|..KLMKMMDKLDK...|..KLMMKDKLMDK...|..KLMMDKLMMDK..K|..KLMDKLKMMDK.KK|..KMDKLMMKLDKKCK|...KMMDDDMDKKCCK|....KKKKKKKKCCCK|..........KKKKKK"},
 eclipse:{c:"rogue",k:"phys",p:{"L":"#625c7c","M":"#3c3752","D":"#24202f","A":"#8b908c"},
  g:"................|..............K.|.............KAK|.......KKKKKKAKK|.....KKWWWWWAKK.|....KWLLLLDAKK..|...KWWLMMDAKWWK.|...KWLMMDAKLMWK.|...KWLMDAKLMDWK.|...KWMDAKLMMDWK.|...KWWAKLMMDWWKK|....KAKLDDDDWKKK|...KAKWWWWWWKKCK|..KAKKKKKKKKKCCK|.KAKK......KCCCK|..KK......KKKKKK"},
 nightfall:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","D":"#50555a","A":"#c8bf98"},
  g:"................|..........KK....|........KKAAK...|.......KAAAK....|...KK..KAWK.....|..KDDKKAWAK.....|..KDDKKAAAAK....|.KDDDDKKAAAAKK..|..KLDK.KAAAAAAK.|..KLDK..KKAAKK..|..KLDK.K..KK.K.K|..KLDKKWK...KWKK|..KLDK.K.....KCK|..KDK.......KCCK|...K.......KCCCK|..........KKKKKK"},
 piercing:{c:"archer",k:"phys",p:{"L":"#a5804f","M":"#6f5233","D":"#45311f","A":"#8b908c"},
  g:"................|........KKK.....|.......KLLMK....|.......KLMDK....|.......KLMDKKK..|.......KLMDKAAK.|.......KLMDKAAAK|......KKLDDDAAK.|.K.KKKDDDMDWKK..|KWKDDDKKLMDWK...|KDDKKK.KLMDK...K|KWWK...KLMDK..KK|.KK....KLMDK.KCK|.......KMDDKKCCK|........KKKKCCCK|..........KKKKKK"},
 scatter:{c:"archer",k:"phys",p:{"M":"#6f5233","A":"#8b908c"},
  g:".........K......|........KAK.....|.......KMAAKKK..|.......KMKKKAAK.|......KMK..KMAK.|......KMK.KMKK..|.....KMK.KMK..K.|.....KMKKMK..KAK|....KMKMMKKKKAAK|....KMMKKKMMMKK.|...KMMKKMMKKK..K|..KKMMMMKK....KK|.KWWMKKK.....KCK|KWWWK.......KCCK|.KWK.......KCCCK|..K.......KKKKKK"},
 eagle:{c:"archer",k:"guard",p:{"L":"#b3a58a","M":"#7a6a52","D":"#4a3e30","A":"#c9a24c"},
  g:"................|........KKK.....|.......KWWWKK...|.......KWKWAAK..|..K.K..KWWKKAKK.|.KLKLKKKLKKKLKLK|.KMKMKLLMLMKMKMK|.KMLMLMMMMMLMLDK|..KMMMMMMMMMMDK.|...KMDMMMMMDDK..|....KKMMDMDKK..K|......KMAMK...KK|.....KLMMMDK.KCK|....KMWDKDWMKCCK|.....KKK.KKKCCCK|..........KKKKKK"},
 longshot:{c:"archer",k:"phys",p:{"L":"#a5804f","M":"#6f5233","D":"#45311f","A":"#8b908c"},
  g:"................|........KKK.....|.......KMWLK....|.......KWKMDK...|......KWK.KKLK..|...K..KWK..KMDK.|..KWKKWKKKKKKAK.|...KDDDDDDDDDAAK|..KWKKWKKKKKKAK.|...K.KWK...KLDK.|......KWK.KKDK.K|.......KWKLDK.KK|.......KWLDK.KCK|........KWK.KCCK|.........K.KCCCK|..........KKKKKK"},
 thorns:{c:"archer",k:"phys",p:{"L":"#a5804f","M":"#6f5233","D":"#45311f","A":"#8b908c"},
  g:"................|............K...|...........KAKK.|..........K.KLDK|.........KAKLDK.|.......K..KLDK..|......KAKKLDK...|.......KLMDKAK..|......KLDKK.K...|...KKKLDKAK.....|..KAAKLDKK.....K|...KKLDK......KK|...KLDAK.....KCK|..KLDKK.....KCCK|...KK......KCCCK|..........KKKKKK"},
 huntmark:{c:"archer",k:"phys",p:{"L":"#cfc4a2","M":"#9a8d6c","D":"#5c533e","A":"#8b908c"},
  g:"................|.............KK.|............KAAK|.......KKK..KAK.|....KKKLLMKKKAK.|...KLLMMMDLDAK..|...KLDKLDKDAK...|..KLDKLDMDALMK..|..KLMLDWDALMDK..|..KLMDMDALDMDK..|..KMDKMMLDKLDK.K|...KLMKLDKLDK.KK|...KMDLMMLDDKKCK|....KKMDDDKKKCCK|......KKKK.KCCCK|..........KKKKKK"},
 tempest:{c:"archer",k:"phys",p:{"L":"#a09a86","M":"#6e6656","D":"#443f36","A":"#8b908c"},
  g:".........KKK....|........KLLMK...|.......KLMMDKK..|.......KLMMMLMK.|......KLMMMMMMMK|.....KLMMMMMMMDK|.....KMDDDMMDDK.|......KKKKMDKKK.|.....KAK..KK.KAK|....KAK..KAKKAK.|...KAK..KAKKAK.K|..KKAK.KAKKKAKKK|.KWAK.KKAKWAKKCK|.KWWKKWAKKWWKCCK|..KK.KWWK.KKCCCK|......KK..KKKKKK"},
 sunshot:{c:"archer",k:"phys",p:{"L":"#e0ad60","M":"#bb6c38","D":"#743222","A":"#8b908c"},
  g:"................|................|................|................|...........K....|........K.KLKK..|.......KMKKMKMK.|..KK....KKLMMKK.|.KWWKKKKKLWLMLMK|.KAAAAAAALLMMMDK|.KWWKKKKKMMMMDKK|..KK.....KMDDKKK|........KMKKKKCK|.........K..KCCK|...........KCCCK|..........KKKKKK"},
 meteor:{c:"archer",k:"phys",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#cf7f3e"},
  g:"................|................|................|........KK...K..|.......KAAK.KAK.|......KAAWKKAAAK|.....KAAWWKKAWK.|....KAAWWKKAWWK.|...KAAAWKKAAWK..|..KLMAWWKLLMAK..|.KLMMMAKLMMDK..K|.KLMMDAKKMDDK.KK|.KMMMDK..KKK.KCK|..KMDK......KCCK|...KK......KCCCK|..........KKKKKK"},
 comet:{c:"archer",k:"phys",p:{"L":"#dcc060","M":"#c06a34","D":"#7e2c22","A":"#8b908c"},
  g:".............KK.|............KAAK|.........KKKWWAK|........KLLAWAK.|.......KLLLAAK..|......KMLLLLLK..|.....KKMMLLLLK..|....KMKMMMLLK...|...KDDMMMMMK....|..KDDKDMKKK.....|...KKDKDMK.....K|...KDKDDK.....KK|..KDKKDK.....KCK|...K..K.....KCCK|...........KCCCK|..........KKKKKK"},
 flame:{c:"mage",k:"magic",p:{"L":"#e0ad60","M":"#bb6c38","D":"#743222","A":"#8a72b4"},
  g:"...........K....|..........KLK...|.........KLMMK..|.........KLMDK..|........KLMDWLK.|.......KLMDWLDK.|.......KMMMLDK..|.......KAMDDK...|......KAAKKK....|.....KAAK.......|....KAAK.......K|...KAAK.......KK|..KAAK.......KCK|.KAAK.......KCCK|.KAK.......KCCCK|..K.......KKKKKK"},
 renew:{c:"mage",k:"heal",p:{"L":"#a3c47c","M":"#5e8c45","D":"#33512a","A":"#7a5634"},
  g:"................|................|.........K.KKK..|........KWKLLMK.|...KKK...KLMMDK.|..KLLMK.KLMMDK..|..KLMMMKLKMDK...|..KMDDDKMKKK....|...KKKKKMK......|.......KMK......|.......KMK.....K|.....KKKDKKK..KK|....KAAAAAAAKKCK|...KAAAAAAAKKCCK|....KKKKKKKKCCCK|..........KKKKKK"},
 chain:{c:"mage",k:"magic",p:{"L":"#9fd2cc","M":"#4f9aa0","D":"#2b5862","A":"#8a72b4"},
  g:".............K..|............KLK.|...........KWDK.|..........KLDK..|.........KLDK...|.........KMKLK..|.........KMLDK..|........KLKDK...|......KKLMDK....|....KKLMMDKK....|...KLDKKMKLDKK.K|..KMKK.KMKKKMAKK|.KAK...KMK..KKCK|..K....KDK..KCCK|.......KAK.KCCCK|........K.KKKKKK"},
 ward:{c:"mage",k:"guard",p:{"L":"#9fd2cc","M":"#4f9aa0","D":"#2b5862","A":"#c9a24c"},
  g:"................|................|........KKK.....|.......KAAAK....|......KALMAAK...|.....KAALDMAAK..|....KAALDWLMAK..|....KALMDWMDAAK.|...KALMDWWWLDAK.|....KAMMMWLDAAK.|.....KAMDWLDAK.K|.....KAAMMDAK.KK|......KAAAAAKKCK|.......KKKKKKCCK|...........KCCCK|..........KKKKKK"},
 fallstar:{c:"mage",k:"magic",p:{"L":"#9fd2cc","M":"#4f9aa0","D":"#2b5862","A":"#8a72b4"},
  g:"...........K....|..........KAK...|.........KAK.K..|........KAK.KAK.|.........K.KAK..|.....K....KAK.K.|....KLK....K.KAK|....KMK.....KAK.|..KKLDMKK..KAK..|.KLMDWLMDK..K...|..KKMLDKK......K|....KMK.......KK|....KDK......KCK|.....K......KCCK|...........KCCCK|..........KKKKKK"},
 blizzard:{c:"mage",k:"magic",p:{"L":"#d4e4e6","M":"#8db2c0","D":"#4b6b7e","A":"#5fb0b0"},
  g:"................|................|.........K......|........KLK.....|.......KAMAK....|.....KK.KMK.KK..|....KAMKKDKKMAK.|.....KKMWWWMKK..|.......KWWWK....|.....KKMWWWMKK..|....KAMKKLKKMAKK|.....KK.KMK.KKKK|...K...KAMAK.KCK|..KAK...KDK.KCCK|...K.....K.KCCCK|..........KKKKKK"},
 greatmend:{c:"mage",k:"heal",p:{"L":"#a3c47c","M":"#5e8c45","D":"#33512a","A":"#c9a24c"},
  g:"................|................|................|........KKKK.K..|.......KWLMAKAK.|.......KLMDKAK..|....KKKKLMDKKKK.|...KWLLLMMMLLLMK|...KLMMMMMMMMMDK|...KMDDDMMMDDDDK|...KAKKKLMDKKKKK|....KAKKLMDK..KK|.....KAKLMDK.KCK|......KKMDDKKCCK|........KKKKCCCK|..........KKKKKK"},
 sunfire:{c:"mage",k:"magic",p:{"L":"#e0ad60","M":"#bb6c38","D":"#743222","A":"#8a72b4"},
  g:"................|........K.......|.......KLK......|.......KDKK.K...|......KAAAAKMK..|.....KALLLMAK...|....KALMDMMMAK..|..K.KALDWLMDAKK.|.KMKMAMWLMMDAKMK|..K.KALLMMMDAKK.|....KAMMMMMDAK.K|.....KAMDDDAK.KK|....KMKAAAAKMKCK|.....K.KLKK.KCCK|.......KDK.KCCCK|........K.KKKKKK"},
 maelstrom:{c:"mage",k:"magic",p:{"L":"#9fd2cc","M":"#4f9aa0","D":"#2b5862","A":"#8a72b4"},
  g:"................|................|................|.......KKKKK....|.....KKLMMMDK...|....KLDKKKKKMK..|....KDKLMMMKKLK.|...KLKKDAAMMKMK.|..KKMKKAAAKMKMK.|.KLKMMKMAAKMKMK.|.KDKKDKKKKLDKMKK|..KLKKLDKLDKKDKK|..KMMKKKMKKLDKCK|...KMMDKKKLDKCCK|....KKKLMDKKCCCK|.......KKKKKKKKK"},
 starfall:{c:"mage",k:"magic",p:{"L":"#a892c4","M":"#6b5992","D":"#3d315e","A":"#5fb0b0"},
  g:"............KK..|..........KKAAK.|.........KMAAK..|........KMWMK...|.........KMK....|.......KKAK.....|....K.KAAK......|...KLKAKK....K..|..KKDKK.....KAK.|.KLDWLDK..KKAK..|..KKLKK..KMAK..K|...KDK..KMWMK.KK|....K....KMK.KCK|..........K.KCCK|...........KCCCK|..........KKKKKK"},
 cleave:{c:"warrior",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#7a5634"},
  g:"................|..........KKKK..|.........KLLLMK.|........KLMMMMMK|.........KMMMMDK|.........KALMMDK|........KAALMMDK|.......KAALDMDK.|......KAAKKKDK..|.....KAAK...K...|....KAAK.......K|..KKAAK.KKK...KK|.KWWWKKKWWWK.KCK|..KAKWWWKKK.KCCK|...K.KKK...KCCCK|..........KKKKKK"},
 bash:{c:"warrior",k:"phys",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#a8884e"},
  g:"................|................|................|.......K......K.|.....KKLKK...KWK|....KLLMLMK.KWK.|...KLMDDDMMK.K..|..KLMDAAALMMKKK.|..KLMDAWALMDKWWK|..KLMDAMALMDKKK.|..KMMDAAALMDK..K|...KMMLLLMDKWKKK|....KMDMDDKKWKCK|.....KKDKK..KCCK|.......K...KCCCK|..........KKKKKK"},
 rally:{c:"warrior",k:"guard",p:{"L":"#cfc4a2","M":"#9a8d6c","D":"#5c533e","A":"#c9a24c"},
  g:"................|................|...........KKK..|..........KLLMK.|..........KADDK.|..........KADDK.|.........KLADDK.|........KLDADDK.|.......KLMDADDK.|......KLMDDAMDK.|.....KLMDADKKK.K|...KKLDDDKAK..KK|..KLLDAKK.K..KCK|.KLDDDKAK...KCCK|..KKKK.K...KCCCK|..........KKKKKK"},
 rage:{c:"warrior",k:"phys",p:{"L":"#9a9c98","M":"#646869","D":"#3a3d42","A":"#7e3028"},
  g:"........K.K.....|.......KAKLK....|........KLDWK...|.......KLDWLMK..|......KLMMLMMMK.|.....KKMMMMMMDK.|....KAKKMMMMDK..|.....K..KLMDK...|.......KDDDK..K.|......KDDKK..KAK|.....KDDK...K.KK|....KDDK...KAKKK|...KDDK.....KKCK|..KDDK......KCCK|..KDK......KCCCK|...K......KKKKKK"},
 quake:{c:"warrior",k:"phys",p:{"L":"#a09a86","M":"#6e6656","D":"#443f36","A":"#8b908c"},
  g:"................|................|...........KK...|..........KLMK..|..........KMDK..|...........KK...|..K.............|.KAK............|.KAK...K...KK...|..KAKKKWKKKAAK..|.KKKAAWWWAAKKK.K|KLLLLMKKKLLLLDKK|KMMMMMMKLMMMDKCK|.KMDDDDKMDDDKCCK|..KKKKKKKKKKCCCK|..........KKKKKK"},
 titan:{c:"warrior",k:"phys",p:{"L":"#c3c6bd","D":"#50555a","A":"#a8884e"},
  g:".............K..|............KLK.|...........KLDK.|..........KLDK..|.........KLDK...|........KLDK....|.......KLDK.....|...K..KLDK......|..KAKKLDK.......|...KALDK........|....KAK........K|...KDKAK......KK|..KDK.KAK....KCK|.KDK...K....KCCK|KDK........KCCCK|.K........KKKKKK"},
 stab:{c:"rogue",k:"phys",p:{"L":"#a5804f","M":"#6f5233","D":"#45311f","A":"#8b908c"},
  g:"................|................|................|................|............KK..|...KKK.....KWWK.|..KDDDK...KAAK..|..KDDDK..KAAK...|..KDDDK.KAAK....|.KKKDKKKWAK.....|KLLLMLDWWK.....K|KMMMMDKKMK....KK|.KLMMMLMK....KCK|.KMMMMMDK...KCCK|..KMDDDK...KCCCK|...KKKK...KKKKKK"},
 poison:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#a3a23a"},
  g:".............KK.|............KWWK|.........KKKDDK.|........KWWDDK..|.........KWKK...|........KLMWK...|.......KLMKK....|......KAAK......|.....KAAK.......|....KAAK........|...KAAK........K|...KAK........KK|..KWAAK......KCK|..KAAAK.....KCCK|...KAK.....KCCCK|....K.....KKKKKK"},
 smoke:{c:"rogue",k:"guard",p:{"L":"#b4b0a8","M":"#7c7872","D":"#4c4945","A":"#c9a24c"},
  g:"........KKK.....|.......KMMMKKK..|.......KMLMMMMK.|.......KMMMLMMK.|........KMMMMMK.|.......KMLMMMMK.|....KKKKMMMMKK..|...KMMMKMMMMMK..|..KMDDDAKMMLMMK.|.KMDWDDDMKMMMMK.|.KMAAAAAAKKMMK.K|.KMDDDDDDK.KK.KK|..KMDDDDK....KCK|...KMDDK....KCCK|....KKK....KCCCK|..........KKKKKK"},
 flurry:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","A":"#77709a"},
  g:"................|................|................|.........K......|....K...KWK.....|...KMK.KLK...K..|....KMKLKMK.KWK.|....KKLK.KMKLK..|...KALKMK.KLK...|..KAMK.KMKLKMK..|.KAMK..KALK.KWKK|..KK..KAMKWK.KKK|.....KAMK.K..KCK|......KK....KCCK|...........KCCCK|..........KKKKKK"},
 shadow:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#77709a"},
  g:"................|........K.......|.......KLK......|.......KLMK.....|.......KLDK.....|.......KLDK.K...|.......KLDKKAK..|....K..KLDKAK...|...KAKKDDDDK....|....KKKKDKK.....|..KKAAAAAAAKK..K|.KAAAAAAAAAAAKKK|.KAAAAAAAAAKKKCK|..KKKKKKKKK.KCCK|...........KCCCK|..........KKKKKK"},
 assassin:{c:"rogue",k:"phys",p:{"L":"#c3c6bd","D":"#50555a","A":"#7e3028"},
  g:"................|................|................|................|...K............|.KKDKKKKKKKKKK..|KDDKLLLLLLLLLDK.|KDDLDDDDDDDDDK..|.KKDKKKKKKKKK...|...K....KKKAAK..|.....KKKAAAKK..K|...KKAAAKKK...KK|..KAAKKK.KAK.KCK|...KKKAK..K.KCCK|......K....KCCCK|..........KKKKKK"},
 aimed:{c:"archer",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#a4adaa"},
  g:"................|........K.......|.......KAK......|.......KAKKK....|....KKKMALMMK...|...KLDKKAKKMMK..|...KMK..K..KMK..|..KKDK..K..KDKK.|.KAAAAKKWK.KAAAK|..KKLK..K..KLKK.|...KMK.....KMK.K|...KMMKKKKKLDKKK|....KMMDALMDKKCK|.....KKKAKKKKCCK|.......KAK.KCCCK|........K.KKKKKK"},
 volley:{c:"archer",k:"phys",p:{"M":"#6f5233","A":"#8b908c"},
  g:"................|................|................|.......K.....K..|......KWKKKKKAK.|.......KWMMMMAAK|......KWKKKKKAK.|.K.....K...K.K..|KWKKKKKKKKKAK...|.KWMMMMMMMMAAK..|KWKKKKKKKKKAK..K|.KK......K.K..KK|.KWKKKKKKAK..KCK|..KWMMMMMAAKKCCK|.KWKKKKKKAKKCCCK|..K......KKKKKKK"},
 pin:{c:"archer",k:"phys",p:{"M":"#9a8d6c","D":"#5c533e","A":"#8b908c"},
  g:"................|..........K...K.|.........KWK.KWK|..........KWKWK.|...........KAK..|...........KAK..|..........KAK...|..........KAK...|.........KAK....|..K.KK.K.KAK....|.KMKMMKMKAMKKK.K|KDMMMMMMMAMMDDKK|KDDDDDDDADDKDKCK|KDDKDDDDDDKDKCCK|.KDDKDDDDDDKCCCK|..KKKKKKKKKKKKKK"},
 hawk:{c:"archer",k:"phys",p:{"L":"#b3a58a","M":"#7a6a52","D":"#4a3e30","A":"#8b908c"},
  g:"................|...........KK...|..........KLWK..|........KKLDDK..|.......KLLDADK..|......KLDDALDK..|.....KLMDALDK...|.....KLDALDK....|....KDDALDK.....|....KLDADK......|...KLDAMK......K|....KAMK......KK|...KAKK......KCK|..KAK.......KCCK|.KAK.......KCCCK|..K.......KKKKKK"},
 rain:{c:"archer",k:"phys",p:{"M":"#6f5233","A":"#8b908c"},
  g:"................|..........K.K...|.........KWKWK..|..........KWK...|......K.K.KMK...|..K.KKWKWKKMK...|.KWKWKKWK.KMK...|..KWK.KMK.KMK...|..KMK.KMKKAAAK..|..KMK.KMK.KAK...|..KMK.KMK..K...K|..KMKKAAAK....KK|.KAAAKKAK....KCK|..KAK..K....KCCK|...K.......KCCCK|..........KKKKKK"},
 star:{c:"archer",k:"phys",p:{"L":"#c3c6bd","M":"#8b908c","D":"#50555a","A":"#a8884e"},
  g:"................|.........K...K..|........KAK.KWK.|.......KKAKK.K..|......KAAAAAK...|.......KAAAK....|......KAKKKAK...|.....K.KKDKK....|....KWK.KDK.....|.....K..KDK.....|........KDK....K|........KDK...KK|.......KLDMK.KCK|.......KMDDKKCCK|........KKKKCCCK|..........KKKKKK"},
 bolt:{c:"mage",k:"magic",p:{"L":"#a892c4","M":"#6b5992","D":"#3d315e","A":"#5fb0b0"},
  g:"................|................|.........KKK....|........KLMMK...|.......KLWWLMK..|.....K.KLLLMDK..|....KAKKMMMMDK..|...KAKK.KMDDK...|..KAKKAK.KKK....|.KAKKAKK........|..KKAKKAK......K|..KAKKAK......KK|.KAKKAK......KCK|..KKAK......KCCK|....K......KCCCK|..........KKKKKK"},
 frost:{c:"mage",k:"magic",p:{"L":"#d4e4e6","M":"#8db2c0","D":"#4b6b7e","A":"#5fb0b0"},
  g:"................|........K.......|.......KLK......|.......KMK...K..|......KLLWK.KAK.|......KLLLMK.K..|.....KLMLMDK....|...K.KLMLMDK....|..KLKKLMLMDK....|.KLMDKLMLDAK.K..|..KDKKLMLMMKKLKK|...K.KMMLMDKLDKK|....K.KMLDK.KKCK|...KAK.KMK..KCCK|....K..KDK.KCCCK|........K.KKKKKK"},
 mend:{c:"mage",k:"heal",p:{"L":"#cfc4a2","M":"#9a8d6c","D":"#5c533e","A":"#6e9e4e"},
  g:".............K..|............KWK.|...........KWK..|..........KWK...|.........KWK....|........KWK.....|..KKKKKKAKKKK...|.KLLLLLLALLLLK..|KAMAMMAMAMMAMAK.|KKAKKKKAKKKKAKK.|KAMAMMAMAMMAMAKK|.KDDDDDDDDDDDKKK|..KKKKKKKKKKKKCK|............KCCK|...........KCCCK|..........KKKKKK"},
 storm:{c:"mage",k:"magic",p:{"L":"#a892c4","M":"#6b5992","D":"#3d315e","A":"#8a72b4"},
  g:"................|................|.........KKK....|........KLMMKK..|.....KKKLAALLMK.|...KKLMLMLLMMMMK|..KLLDALMMMMMMDK|..KMMMLMMMMMMMDK|...KMDDDDDDDDDK.|....KKKKKKKWWK..|..........KWK..K|.........KWK..KK|..........KWKKCK|.........KWKKCCK|..........KKCCCK|..........KKKKKK"},
 nova:{c:"mage",k:"magic",p:{"L":"#a892c4","M":"#6b5992","D":"#3d315e","A":"#5fb0b0"},
  g:"................|........K.......|.......KLK......|.......KMK......|.....K.KMK.K....|....KMKKDKKMK...|.....KMKAKMK....|..KKKKKAAAKKKKK.|.KLMMDAAWAALMMDK|..KKKKKAAAKKKKK.|.....KMKAKMK...K|....KMKKLKKMK.KK|.....K.KMK.K.KCK|.......KMK..KCCK|.......KDK.KCCCK|........K.KKKKKK"},
 rift:{c:"mage",k:"magic",p:{"L":"#a892c4","M":"#6b5992","D":"#3d315e","A":"#5fb0b0"},
  g:"................|................|........K.......|.......KLK......|.......KMK......|.......KMK......|...K..KAMK.K....|..KLK.KAMKKLK...|..KDK.KLDKKMAK..|..KAKKLMDKKLMK..|..KLKKLMMLLMDK.K|.KLMMKLMMMDDK.KK|.KLMMLMMMDKK.KCK|KDDDDDDDDDDDKCCK|.KKDDDDDDDKKCCCK|...KKKKKKKKKKKKK"}
};
const PIPS=["KKKKKKK","KWWKWWK","KWWKWWK","KKKKKKK"];
const PIP_SPOT={x:0,y:0,w:7,h:4};
function parse(id,rank){if(typeof id!=="string")return null;let b=id,r=1;
 if(!I[b]){const m=/^(.+?)([23])$/.exec(id);if(!m||!I[m[1]])return null;b=m[1];r=+m[2];}
 if(rank!=null){if(rank!==1&&rank!==2&&rank!==3)return null;r=rank;}return {id:b,rank:r};}
function palOf(e){return Object.assign({K:K,C:CLS[e.c],W:W},e.p);}
function rows(id,rank){const q=parse(id,rank);if(!q)return null;const R=I[q.id].g.split("|");
 if(q.rank<2)return R;const w=q.rank===2?4:7;return R.map((row,y)=>y<4?PIPS[y].slice(0,w)+row.slice(w):row);}
function rects(R,pal){let r="";R.forEach((row,y)=>{let x=0;while(x<row.length){const ch=row[x],c=pal[ch];if(!c||ch==="."){x++;continue;}let e=x+1;while(e<row.length&&row[e]===ch)e++;r+='<rect x="'+x+'" y="'+y+'" width="'+(e-x)+'" height="1" fill="'+c+'"/>';x=e;}});return r;}
function svg(id,rank){const q=parse(id,rank);if(!q)return "";const e=I[q.id];
 return '<svg class="sic-svg" data-icon-id="'+q.id+(q.rank>1?q.rank:"")+'" data-skill-id="'+q.id+'" data-rank="'+q.rank+'" data-class="'+e.c+'" data-kind="'+e.k+'" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">'+rects(rows(q.id,q.rank),palOf(e))+'</svg>';}
function has(id){return !!parse(id);}
function all(){const o={};for(const id of Object.keys(I)){const e=I[id];o[id]={body:rects(rows(id,1),palOf(e)),w:16,h:16,cls:e.c,kind:e.k};}return o;}
const API={svg:svg,has:has,all:all,rows:rows,rank:parse,palette:id=>{const q=parse(id);return q?palOf(I[q.id]):null;},NEW_IDS:NEW_IDS.slice(),OLD_IDS:OLD_IDS.slice(),PIP_SPOT:PIP_SPOT};
root.SOTA_SKILL_ICONS=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
