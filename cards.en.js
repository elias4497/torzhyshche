// ===== КАРТИ Й БАЛАНС: усі числа міняй тут =====
// r рідкість 1-4, w ширина на столі, cd секунди, fx: dmg шкода, sh щит, heal лікування, psn отрута, brn вогонь
// cry — Клич злиття: що стається, коли дві однакові речі зливаються
const ITEMS={
knife:{n:'Sacrificial Knife',r:1,w:1,cd:3,fx:{dmg:8},cry:['all','dmg',3]},
fang:{n:'Venom Fang',r:1,w:1,cd:4,fx:{psn:3},cry:['all','psn',1]},
candle:{n:'Tallow Candles',r:1,w:1,cd:4,fx:{brn:5},cry:['all','brn',2]},
vial:{n:'Blood Vial',r:1,w:1,cd:4,fx:{heal:34},once:1,uses:1,ug:1,am:'pot',low:1,cry:['hp',20]},
coin:{n:'Dead Man\'s Coins',r:1,w:1,cd:5,fx:{sh:12},cry:['gold',5]},
shroom:{n:'Corpse Mushrooms',r:1,w:1,cd:5,fx:{psn:3,heal:6},cry:['nb','psn',2]},
bomb:{n:'Bellringer\'s Bomb',r:1,w:1,cd:5,fx:{brn:17},once:1,am:'gun',cry:['foeBrn',10]},
dice:{n:'Bones of Fate',r:1,w:1,cd:3,fx:{dmg:8},rnd:1,cry:['gold',4]},
sword:{n:'Executioner\'s Sword',r:1,w:2,cd:5,fx:{dmg:30},cry:['self','dmg',12]},
shield:{n:'Sinner\'s Shield',r:1,w:2,cd:5,fx:{sh:35},bcSh:25,cry:['all','sh',5]},
skull:{n:'Whispering Skull',r:1,w:2,cd:6,fx:{psn:11},q:{spoil:2},slow:1.5,cry:['foePsn',8]},
xbow:{n:'Heretic\'s Crossbow',r:1,w:2,cd:5,fx:{dmg:11},multi:3,cry:['self','dmg',4]},
axe:{n:'Giant\'s Axe',r:1,w:3,cd:7,fx:{dmg:66},cry:['self','dmg',12]},
trap:{n:'Jaw Trap',r:1,w:3,cd:4.5,fx:{dmg:66},slow:4,once:1,uses:1,ug:1,am:'edge',cry:['self','dmg',10]},
bell:{n:'Funeral Bell',r:2,w:1,cd:4,charge:1.3,cry:['nbStart']},
key:{n:'Rusty Key',r:2,w:1,cd:5,fx:{sh:17},gold:2,cry:['slot']},
ring:{n:'Plague Ring',r:2,w:1,cd:5,fx:{psn:3},bcPsn:2,cry:['all','psn',1]},
doll:{n:'Voodoo Doll',r:2,w:1,cd:5,slow:1,thorns:7,q:{pay:4},cry:['self','thorns',4]},
glass:{n:'Hourglass',r:2,w:2,cd:4,haste:3.2,reNb:1,cry:['nbFast',.1]},
lantern:{n:'Soul Lantern',r:2,w:2,cd:6,fx:{brn:6},echo:.7,cry:['all','brn',3]},
heart:{n:'Beast Heart',r:2,w:2,cd:5,fx:{dmg:29,heal:15},cry:['hp',35]},
hammer:{n:'Inquisitor\'s Hammer',r:2,w:2,cd:6,fx:{dmg:42},breaker:1,cry:['nb','dmg',8]},
spider:{n:'Weaver',r:2,w:2,cd:5,fx:{psn:6},slow:1.2,cry:['foePsn',10]},
chalice:{n:'Sinner\'s Chalice',r:2,w:2,cd:6,fx:{heal:28},q:{share:.25},cleanse:1,cry:['all','heal',6]},
cauldron:{n:'Witch\'s Cauldron',r:2,w:3,cd:7,fx:{psn:7,brn:11},cry:['two','psn','brn',1]},
eyejar:{n:'All-Seeing Eye',r:3,w:1,cd:5,fx:{dmg:18},nbCrit:.25,cry:['nbCrit',.1]},
hand:{n:'Hand of Glory',r:3,w:1,cd:8,q:{singe:3},copy:1,copies:1,cry:['slot']},
book:{n:'Grimoire',r:3,w:2,cd:5,fx:{sh:30},copy:-1,cry:['slot']},
mask:{n:'Screaming Mask',r:3,w:2,cd:6,fx:{dmg:20},slowAll:2.6,q:{scare:1},bv:3,cry:['nbFast',.12]},
cage:{n:'Caged Raven',r:3,w:2,cd:4,fx:{dmg:7},multi:4,crit:.2,cry:['self','dmg',3]},
mirror:{n:'Mirror of Sorrow',r:3,w:2,cd:5,fx:{sh:26},thorns:8,cry:['self','thorns',6]},
coffin:{n:'Vampire\'s Coffin',r:3,w:3,cd:6,fx:{dmg:62},leech:.6,cry:['hp',50]},
crown:{n:'Crown of Betrayal',r:4,w:2,cd:4,fx:{dmg:14},grow:18,q:{drag:.1},bv:4,cry:['self','grow',5]},
scythe:{n:'Reaper\'s Scythe',r:4,w:3,cd:6,fx:{dmg:66},exec:1,cry:['self','dmg',14]},
dragon:{n:'Dragon Skull',r:4,w:3,cd:7,fx:{brn:6},start:1,cry:['all','brn',4]},
obelisk:{n:'Stone Circle',r:4,w:3,cd:6,fx:{sh:88},haste:2.5,cry:['lift']},
nails:{n:'Rusty Nails',r:1,w:1,cd:3,fx:{dmg:6},multi:2,cry:['self','dmg',3]},
torch:{n:'Torch',r:1,w:1,cd:4,fx:{dmg:5,brn:4},cry:['two','dmg','brn',1]},
leeches:{n:'Leeches',r:1,w:1,cd:4,fx:{dmg:13},leech:.6,cry:['hp',20]},
femur:{n:'Giant\'s Shinbone',r:1,w:1,cd:5,fx:{dmg:21},cry:['self','dmg',7]},
herbs:{n:'Herb Bundle',r:1,w:1,cd:4,fx:{heal:18},cleanse:1,once:1,uses:1,ug:1,am:'pot',low:1,cry:['all','heal',4]},
chain:{n:'Convict\'s Chain',r:1,w:2,cd:5,fx:{dmg:27},slow:1.4,cry:['self','dmg',9]},
fork:{n:'Rebel\'s Pitchfork',r:1,w:2,cd:5,fx:{dmg:17},multi:2,cry:['nb','dmg',6]},
barrel:{n:'Tar Barrel',r:1,w:3,cd:6,fx:{brn:16,sh:45},once:1,am:'gun',cry:['all','brn',2]},
compass:{n:'Dead Man\'s Compass',r:2,w:1,cd:5,fx:{dmg:8},haste:1.6,cry:['nbFast',.08]},
snake:{n:'Viper',r:2,w:1,cd:4,fx:{psn:4,dmg:3},cry:['self','psn',2]},
horn:{n:'Siege Horn',r:2,w:2,cd:7,fx:{dmg:19},charge:1.4,start:1,cry:['all','dmg',4]},
mace:{n:'Morningstar',r:2,w:2,cd:5,fx:{dmg:32},thorns:5,cry:['two','dmg','sh',3]},
scroll:{n:'Scroll of Debt',r:2,w:1,cd:5,fx:{sh:27},gold:3,once:1,uses:3,am:'holy',cry:['gold',8]},
rosary:{n:'Rosary of Repentance',r:2,w:1,cd:4,fx:{heal:7,sh:7},cry:['two','heal','sh',3]},
gargoyle:{n:'Gargoyle',r:2,w:3,cd:6,fx:{sh:46},thorns:9,cry:['self','thorns',8]},
scales:{n:'Scales of Judgment',r:3,w:2,cd:5,fx:{dmg:24,sh:18},crit:.3,cry:['nbCrit',.12]},
orb:{n:'Seer\'s Orb',r:3,w:2,cd:5,fx:{heal:17},copy:1,slow:1,cry:['slot']},
bat:{n:'Bat Wings',r:3,w:2,cd:4,fx:{dmg:11},multi:3,leech:.45,cry:['hp',40]},
stake:{n:'Aspen Stake',r:3,w:1,cd:5,fx:{dmg:25},exec:1,once:1,uses:1,ug:1,am:'edge',cry:['self','dmg',10]},
cannon:{n:'Cannon of Despair',r:3,w:3,cd:7,fx:{dmg:108},breaker:1,once:1,am:'gun',cry:['self','dmg',18]},
phoenix:{n:'Phoenix Ash',r:4,w:2,cd:5,fx:{brn:12,heal:58},once:1,am:'holy',low:1,cry:['hp',70]},
throne:{n:'Bone Throne',r:4,w:3,cd:5,fx:{sh:62},charge:2,cry:['nbStart']},
moon:{n:'Blood Moon',r:4,w:2,cd:5,fx:{dmg:30},nbCrit:.35,leech:.25,cry:['all','dmg',7]},
hydra:{n:'Hydra',r:4,w:3,cd:6,fx:{psn:10,dmg:10},multi:3,cry:['all','psn',2]},
wick:{n:'Wick',r:1,w:1,cd:4,fx:{brn:4},out:9,cry:['all','brn',2]},
powder:{n:'Powder Horn',r:1,w:1,cd:5,reload:'gun',cry:['nbFast',.1]},
kettle:{n:'Potion Kettle',r:1,w:1,cd:99,pas:1,brew:['balm','toxin','resin'],cry:['hp',15]},
whet:{n:'Whetstone',r:1,w:1,cd:99,pas:1,brew:['shard','patch','oil'],cry:['hp',15]},
censer:{n:'Censer',r:1,w:1,cd:5,fx:{sh:9},q:{purge:.35},cry:['all','sh',4]},
host:{n:'Holy Communion',r:2,w:1,cd:4,fx:{sh:26},once:1,uses:3,am:'holy',cry:['all','sh',5]},
sack:{n:'Looter\'s Sack',r:2,w:2,cd:5,fx:{dmg:31},per:15,cry:['self','dmg',9]},
smith:{n:'Armorer',r:3,w:2,cd:3,reloadAll:1,cry:['nbFast',.12]},
// q — особливі ефекти, їх рахує special() у engine.js, а пояснює QT нижче. bv — підказка боту, скільки ефект вартий
spade:{n:'Burial Spade',r:2,w:2,cd:5,fx:{dmg:32},q:{dig:2},bv:3,cry:['self','dmg',9]},
urn:{n:'Urn of Ashes',r:1,w:1,cd:5,fx:{sh:15},q:{shPer:5},bv:2,cry:['all','sh',5]},
mine:{n:'Buried Mine',r:3,w:2,cd:2,fx:{dmg:90},q:{amb:1},once:1,am:'gun',cry:['self','dmg',18]},
tower:{n:'Tower Shield',r:3,w:3,cd:6,fx:{sh:41},q:{bash:.4},bv:5,cry:['all','sh',6]},
gaunt:{n:'Plate Gauntlet',r:2,w:1,cd:6,q:{parry:1},bv:6,cry:['nbFast',.1]},
thornc:{n:'Crown of Thorns',r:3,w:2,cd:5,fx:{dmg:14},thorns:4,q:{thUp:2},bv:3,cry:['self','thorns',4]},
bellows:{n:'Bellows',r:2,w:2,cd:5,fx:{brn:4},q:{fan:.2},bv:4,cry:['all','brn',2]},
coal:{n:'Brazier',r:2,w:2,cd:5,fx:{brn:4},q:{brnHit:.4},bv:4,cry:['all','brn',2]},
rocket:{n:'Firework',r:3,w:1,cd:6,fx:{brn:5},q:{deton:0.8},bv:4,once:1,am:'gun',cry:['foeBrn',10]},
broom:{n:'Broom',r:1,w:2,cd:5,fx:{psn:5},q:{weak:3},bv:3,cry:['foePsn',8]},
frog:{n:'Frog Queen',r:2,w:1,cd:5,fx:{psn:1},q:{psnUp:0.3},bv:3,cry:['all','psn',1]},
sickle:{n:'Rusty Sickle',r:3,w:2,cd:5,fx:{dmg:22,psn:2},q:{wound:5},bv:2,cry:['two','dmg','psn',1]},
bblade:{n:'Bloody Blade',r:2,w:2,cd:5,fx:{dmg:46},q:{pay:6},cry:['self','dmg',14]},
crystal:{n:'Blood Crystal',r:3,w:1,cd:5,fx:{heal:11},q:{over:1},bv:3,cry:['all','heal',5]},
thirst:{n:'Thirsty Necklace',r:2,w:2,cd:5,fx:{dmg:28},leech:.3,q:{thirst:1},bv:3,cry:['self','dmg',8]},
pend:{n:'Pendulum',r:2,w:2,cd:6,fx:{dmg:20},q:{freeze:1.6},bv:5,cry:['nbFast',.1]},
gear:{n:'Cogwheel',r:1,w:1,cd:4,fx:{dmg:12},q:{accel:.1},bv:2,cry:['self','dmg',5]},
sundial:{n:'Sundial',r:3,w:2,cd:4.5,q:{last:1},bv:9,cry:['slot']},
// карти для дуелей, обрані разом із гравцем. pas — річ не заряджається, а діє сама, поки лежить на столі
forge:{n:'Forge',r:1,w:2,cd:5,fx:{sh:26,brn:4},cry:['two','sh','brn',2]},
sala:{n:'Salamander',r:3,w:2,cd:5,fx:{dmg:26},q:{brnHeal:.33},bv:4,cry:['self','dmg',7]},
ashcl:{n:'Ashen Cloak',r:4,w:2,cd:5,pas:1,q:{cinder:9},bv:9,cry:['all','brn',3]},
hexl:{n:'Hex',r:1,w:1,cd:4,q:{jinx:1},bv:3,cry:['nbFast',.1]},
purif:{n:'Crystal Potion',r:3,w:1,cd:5,fx:{heal:10},cleanse:1,cry:['all','heal',5]},
sabbat:{n:'Sabbath',r:4,w:3,cd:7,q:{coven:46},bv:10,cry:['foePsn',12]},
knight:{n:'Clockwork Knight',r:1,w:2,cd:5,fx:{sh:32},q:{accel:.1},bv:2,cry:['self','sh',9]},
bigben:{n:'Tower Clock',r:4,w:3,cd:6,q:{toll:2.5},bv:14,cry:['nbFast',.12]},
stopt:{n:'Stopped Time',r:3,w:3,cd:7,q:{halt:2.3},bv:12,cry:['nbFast',.12]},
rivet:{n:'Rivets',r:1,w:1,cd:5,fx:{sh:13},q:{thUp:1},bv:2,cry:['all','sh',4]},
hedge:{n:'Iron Hedgehog',r:2,w:1,cd:5,q:{quill:2.4},bv:4,cry:['self','thorns',3]},
mail:{n:'Spiked Mail',r:3,w:1,cd:5,thorns:3,q:{reflect:.25},bv:4,cry:['self','thorns',4]},
bones:{n:'Handful of Bones',r:1,w:1,cd:4,fx:{dmg:3},q:{horde:2},bv:2,cry:['self','dmg',4]},
hound:{n:'Grave Hound',r:2,w:2,cd:5,pas:1,fx:{dmg:22},q:{pack:3},bv:3,cry:['self','dmg',8]},
bking:{n:'Bone King',r:4,w:3,cd:7,q:{throng:20},bv:11,cry:['all','dmg',5]},
cloak:{n:'Night Cloak',r:1,w:1,cd:4,fx:{sh:22},q:{pay:3,cape:3},cry:['self','sh',6]},
gazeh:{n:'Hypnotic Gaze',r:3,w:2,cd:6,fx:{dmg:26},q:{daze:.25},bv:4,cry:['nbFast',.1]},
oath:{n:'Blood Oath',r:4,w:2,cd:5,pas:1,q:{oath:.36},bv:11,cry:['all','dmg',5]},
dart:{n:'Poison Dart',r:1,w:1,cd:4,fx:{dmg:8,psn:2},cry:['two','dmg','psn',1]},
meat:{n:'Rotten Meat',r:2,w:2,cd:5,fx:{psn:10},q:{spoil:1},cry:['foePsn',9]},
flint:{n:'Flint',r:1,w:1,cd:4,fx:{brn:3},q:{kindle:1},bv:1,cry:['all','brn',2]},
band:{n:'Bandages',r:1,w:1,cd:5,fx:{heal:13},stanch:1,cry:['all','heal',4]},
salt:{n:'Salt',r:2,w:1,cd:4,q:{salt:3},bv:4,cry:['nbFast',.1]},
pitch:{n:'Sticky Pitch',r:2,w:1,cd:5,q:{tar:2.6},bv:4,cry:['nbFast',.1]},
dsword:{n:'Double-Edged Sword',r:3,w:2,cd:5,fx:{dmg:46},q:{pay:8},cry:['self','dmg',14]},
// ДРІБНИЧКИ (r:0): лише в рідкісного лоточника, у колоду не беруться. sale — що дає продаж замість монет, sv — скільки
sugar:{n:'Sugar Skull',r:0,w:1,cd:99,pr:3,sale:'hp',sv:8},
stone:{n:'Small Whetstone',r:0,w:1,cd:99,pr:3,sale:'dmg',sv:4},
resin:{n:'Ember Resin',r:0,w:1,cd:99,pr:3,sale:'brn',sv:2},
toxin:{n:'Drop of Plague',r:0,w:1,cd:99,pr:3,sale:'psn',sv:1},
balm:{n:'Healing Salve',r:0,w:1,cd:99,pr:3,sale:'heal',sv:5},
patch:{n:'Forged Patch',r:0,w:1,cd:99,pr:3,sale:'sh',sv:6},
holyw:{n:'Holy Water',r:0,w:1,cd:99,pr:4,sale:'clean',sv:1},
pouch:{n:'Dead Man\'s Pouch',r:0,w:1,cd:99,pr:4,idle:1},
bank:{n:'Piggy Bank',r:0,w:1,cd:99,pr:5,idle:1,gold:3},
root:{n:'Living Root',r:0,w:1,cd:99,pr:5,idle:1,up:6},
// ТРОФЕЇ: особливі речі ворогів, їх не буває в трунах
jaw:{n:'Rotten Jaw',r:5,w:1,cd:3,fx:{dmg:11},leech:.5,cry:['self','dmg',7]},
idol:{n:'Horned Idol',r:5,w:1,cd:5,fx:{brn:5},charge:.6,cry:['all','brn',2]},
syringe:{n:'Plague Syringe',r:5,w:1,cd:5,fx:{psn:8},bcPsn:3,once:1,uses:2,am:'pot',cry:['foePsn',12]},
helm:{n:'Empty Helm',r:5,w:2,cd:5,fx:{sh:41},thorns:7,cry:['all','sh',7]},
tongue:{n:'Mimic\'s Tongue',r:5,w:2,cd:4,fx:{dmg:32},slow:1.5,cry:['gold',9]},
ember:{n:'Burning Heart',r:5,w:2,cd:5,fx:{brn:13},echo:.5,cry:['all','brn',3]},
tentacle:{n:'Abyssal Tentacle',r:5,w:2,cd:4,fx:{dmg:13,psn:2},multi:3,cry:['self','dmg',5]},
boghand:{n:'Bog Hand',r:5,w:2,cd:5,fx:{psn:5,heal:19},cry:['all','psn',1]},
fist:{n:'Stone Fist',r:5,w:3,cd:7,fx:{dmg:58,sh:40},breaker:1,cry:['two','dmg','sh',6]},
feather:{n:'Prophetic Feather',r:5,w:1,cd:4,fx:{dmg:13},nbCrit:.3,cry:['nbCrit',.15]},
cocoon:{n:'Living Cocoon',r:5,w:2,cd:5,fx:{psn:11},slowAll:2.5,once:1,uses:2,am:'pot',cry:['nbFast',.12]},
bouquet:{n:'Dead Bouquet',r:5,w:2,cd:5,fx:{heal:26,psn:3},cry:['hp',45]},
cleaver:{n:'Butcher\'s Cleaver',r:5,w:2,cd:5,fx:{dmg:39},exec:1,cry:['self','dmg',15]},
puppet:{n:'Marionette',r:5,w:2,cd:5,fx:{dmg:10},copy:-1,charge:1,cry:['slot']},
scepter:{n:'King\'s Scepter',r:5,w:3,cd:6,fx:{dmg:46,sh:36},start:1,cry:['lift']},
claw:{n:'Dragon Claws',r:5,w:3,cd:6,fx:{dmg:20,brn:9},multi:2,cry:['two','dmg','brn',4]},
artery:{n:'Living Artery',r:5,w:3,cd:5,fx:{dmg:36,heal:32},leech:.4,cry:['hp',90]},
// нові дрібнички лише в кінець: журнал боїв пам’ятає речі за номером
shard:{n:'Broken Stone',r:0,w:1,cd:99,pr:2,sale:'dmg',sv:2},
oil:{n:'Blade Oil',r:0,w:1,cd:99,pr:3,sale:'crit',sv:6},
// 18 спільних речей: ефекти вибрав сам автор гри. at — у якого ще торговця лежить, якщо за числами не видно
knuck:{n:'Forged Fist',r:2,w:2,cd:5,fx:{dmg:26},q:{guard:24},bv:2,cry:['two','dmg','sh',3]},
gate:{n:'Graveyard Gate',r:3,w:3,cd:5.5,fx:{sh:74},q:{fall:100},bv:3,cry:['all','sh',6]},
prayer:{n:'Knight\'s Prayer',r:2,w:1,cd:5,pas:1,bcSh:30,q:{bless:.35},bv:4,cry:['all','sh',4]},
rat:{n:'Rat King',r:3,w:2,cd:5,q:{swarm:8},at:'m0',bv:6,cry:['nbFast',.1]},
needles:{n:'Needle Pouch',r:1,w:1,cd:3.5,fx:{dmg:3},multi:2,q:{needle:1},bv:1,cry:['self','dmg',2]},
pipe:{n:'Ratcatcher\'s Pipe',r:2,w:1,cd:5,pas:1,q:{piper:.13},at:'m2',bv:4,cry:['nbFast',.08]},
plinth:{n:'Stone Pedestal',r:2,w:1,cd:5,pas:1,q:{plinth:.32},at:'m0',bv:4,cry:['nb','dmg',8]},
ladder:{n:'Strike Eater',r:3,w:2,cd:5,fx:{dmg:27},q:{curb:1},bv:3,cry:['self','dmg',8]},
block:{n:'Chopping Block',r:3,w:3,cd:8,fx:{dmg:70},q:{grudge:1},bv:3,cry:['self','dmg',18]},
ptorch:{n:'Plague Torch',r:2,w:2,cd:4,fx:{psn:3,brn:6},q:{alt:1},bv:1,cry:['two','psn','brn',1]},
gas:{n:'Swamp Gas',r:2,w:1,cd:6,q:{gas:.3},at:'m1',bv:4,cry:['all','psn',1]},
smoke:{n:'Smoking Censer',r:1,w:2,cd:6,fx:{psn:3,brn:6},cry:['two','psn','brn',1]},
bclock:{n:'Broken Clock',r:2,w:1,cd:5,pas:1,q:{early:7},at:'m2',bv:4,cry:['nbFast',.08]},
metro:{n:'Metronome',r:3,w:1,cd:5,pas:1,q:{beat:7},at:'m2',bv:4,cry:['nbCrit',.08]},
drill:{n:'Sand Drill',r:2,w:2,cd:5,fx:{dmg:28},q:{snag:1.5},at:'m2',bv:3,cry:['self','dmg',8]},
bcup:{n:'Bone Chalice',r:2,w:1,cd:4,fx:{heal:11},q:{fill:.15},at:'m1',bv:4,cry:['all','heal',4]},
iou:{n:'Promissory Note',r:3,w:1,cd:5,pas:1,q:{iou:.34},bv:6,cry:['gold',6]},
jester:{n:'Jester\'s Mask',r:2,w:1,cd:4,q:{joke:1},at:'m0',bv:4,cry:['nbCrit',.08]}};
const COLL=Object.keys(ITEMS).filter(k=>ITEMS[k].r<5&&ITEMS[k].r>0),GOODS=Object.keys(ITEMS).filter(k=>ITEMS[k].r===0),TROPH=Object.keys(ITEMS).filter(k=>ITEMS[k].r===5);
const RAR=['Trinket','Common','Rare','Epic','Legendary','Trophy'],RC=['#7fd0a8','#b9a48d','#4fa3f0','#c06bf5','#ffab2e','#ff5f7f'];
const STARTER=['knife','fang','candle','vial','coin','shroom','bomb','sword','shield','skull','xbow','trap'];
// КЛАСИ: ці карти належать лише своєму герою. Решта — спільні. Перші п’ять кожного героя видаються одразу
const CLASS={
h0:['femur','nails','key','scroll','sack','smith','cannon','spade','urn','mine','bones','hound','bking'],
h4:['chain','mace','hammer','gargoyle','mirror','obelisk','throne','gaunt','tower','thornc','rivet','hedge','mail'],
h3:['torch','wick','barrel','lantern','hand','phoenix','dragon','bellows','coal','rocket','forge','sala','ashcl'],
h2:['snake','ring','doll','skull','spider','cauldron','hydra','broom','frog','sickle','hexl','purif','sabbat'],
h1:['leeches','heart','chalice','bat','cage','coffin','moon','bblade','thirst','crystal','cloak','gazeh','oath'],
h5:['compass','bell','glass','horn','eyejar','orb','book','gear','pend','sundial','knight','bigben','stopt']};
// їх зараз отримують усі одразу, щоб перевірити в дуелях
const NEW25=['forge','sala','ashcl','hexl','purif','sabbat','knight','bigben','stopt','rivet','hedge','mail','bones','hound','bking','cloak','gazeh','oath','dart','meat','flint','band','salt','pitch','dsword'],NEW18=['knuck','gate','prayer','rat','needles','pipe','plinth','ladder','block','ptorch','gas','smoke','bclock','metro','drill','bcup','iou','jester'];
const CLS={};for(const h in CLASS)for(const k of CLASS[h])CLS[k]=h;
// СВЯТІ Й ПРОКЛЯТІ: продає лише свій торговець. Прокляте сильніше за звичайне, але має кару
const SETS={holy:['censer','host','rosary','prayer','holyw','urn','bell','hammer','phoenix'],curs:['iou','meat','crown','mask','chalice','oath','doll','skull','hand']},SETOF={};for(const k in SETS)for(const i of SETS[k])SETOF[i]=k;
const COMMON=COLL.filter(k=>!CLS[k]),OWNMIN=5,poolOf=h=>COLL.filter(k=>!CLS[k]||CLS[k]===h),alienOf=h=>COLL.filter(k=>CLS[k]&&CLS[k]!==h);
// початкова колода героя: п’ять класових і сім спільних
const DEF={
h0:['knife','bomb','powder','trap','whet','vial','coin'],h4:['shield','coin','sword','xbow','trap','vial','knife'],h3:['candle','bomb','powder','knife','shield','vial','coin'],
h2:['fang','shroom','vial','kettle','candle','shield','sword'],h1:['vial','knife','sword','shroom','xbow','shield','kettle'],h5:['knife','xbow','sword','candle','shield','fang','coin']};
for(const h in DEF)DEF[h]=CLASS[h].slice(0,OWNMIN).concat(DEF[h]);
// пояснення особливих ефектів простими словами: L росте з рівнем повільно, M швидко
const n1=v=>String(Math.round(v*10)/10),pc=v=>Math.round(v*100)+'%';
const purV=(v,t)=>Math.min(.8,v*(1+.3*(t-1)));
const QT={purge:(v,L,M,t)=>['Holy smoke:',`removes ${pc(purV(v,t))} of your poison, fire and bleeding`],dig:(v)=>['Digs up:',v===2?'every second action recharges one of your used items':`one action in ${v} recharges one of your used items`],shPer:(v,L,M)=>['Ashes:',`+${Math.round(v*M)} more shield for each time a limited item fired this fight`],amb:()=>['Ambush:','waits until you are below half health, then explodes'],
bash:(v,L)=>['Shield bash:',`hits for ${pc(v*L)} of your shield, the shield is not spent`],parry:(v,L,M,t)=>['Block:',t>2?'the enemy\'s next two hits deal no damage':'the enemy\'s next hit deals no damage'],thUp:(v,L,M)=>['Grows spikes:',`your thorns +${Math.round(v*M)} until the fight ends`],
fan:(v,L)=>['Fans flames:',`fire on the enemy is ${pc(v*L)} stronger`],brnHit:(v,L)=>['Heat:',`also hits for ${pc(v*L)} of the fire burning on the enemy`],deton:(v,L)=>['Explosion:',`damage equal to ${pc(v*L)} of the fire on the enemy, past the shield. The fire stays`],
weak:(v,L)=>['Weakness:',`enemy weapons hit a quarter weaker for ${n1(v*L)} s`],psnUp:(v,L)=>['Brews poison:',`poison on the enemy +${pc(v*L)}, at least +2`],wound:(v,L)=>['Wound:',`the enemy heals half as much for ${n1(v*L)} s`],
pay:(v,L,M)=>['Blood price:',`each action costs you exactly ${v} health`],cape:v=>['Blood ward:',`in a fight any blood price, souls included, costs you at most ${v} health`],over:()=>['Overflow:','excess healing becomes shield while this is on the table'],thirst:()=>['Thirst:','the less health you have, the harder it hits, up to ×2'],
freeze:(v,L)=>['Time stop:',`an enemy item freezes for ${n1(v*L)} s`],accel:(v)=>['Speeds up:',`${pc(v)} faster after each action, up to 6 times`],last:()=>['Repeat:','repeats the last action of your other item'],
brnHeal:(v,L)=>['Warmth:',`heals you for ${pc(v*L)} of the fire burning on the enemy`],cinder:(v,L,M,t)=>['Ash:',`when another of your items sets the enemy on fire, you gain ${cind(v,t)} shield`],
jinx:(v,L,M,t)=>['Hex:',`the next action of ${t>2?'two random enemy items':'a random enemy item'} is half as strong`],coven:(v,L,M)=>['Sabbath:',`${Math.round(v*M)} damage for each enemy item that is slowed, frozen, cursed or hexed right now`],
toll:(v,L,M,t)=>['Clock strike:',`all your other items gain ${n1(tollV(v,t))} s of charge`],halt:(v,L,M,t)=>['Time stop:',`all enemy items freeze for ${n1(haltV(v,t))} s, and yours charge at half speed for 1.5 s`],
quill:(v,L)=>['Needles:',`hits with the power of your thorns times ${n1(v*L)}`],reflect:(v,L,M,t)=>['Reflects:',`for 1 s reflects ${pc(refV(v,t))} of weapon damage back at the enemy`],
horde:(v,L,M)=>['Pack:',`+${Math.round(v*M)} more damage for each small item on your table`],pack:(v)=>['Hound:',`leaps at the enemy after every ${v} actions of your small items`],
throng:(v,L,M)=>['Army:',`${Math.round(v*M)} damage for each item on your table, but its neighbors lose 1 s of charge`],
daze:(v,L,M,t)=>['Hypnosis:',`the enemy item closest to acting loses ${pc(dazeV(v,t))} of its charge`],oath:(v,L,M,t)=>['Oath:',`all your weapons are ${pc(oathV(v,t))} stronger, but you lose 2 health every second`],
spoil:v=>['Curse:',`each action also gives you ${v} poison`],drag:v=>['Curse:',`neighbor items are ${pc(v)} slower`],scare:v=>['Curse:',`your items freeze for ${v} s at the start of a fight`],share:v=>['Curse:',`the enemy heals for ${pc(v)} of it`],singe:v=>['Curse:',`each action burns you too: ${v} fire`],kindle:(v,L,M)=>['Kindles:',`each action adds +${Math.max(1,Math.round(v*M))} fire until the fight ends`],
salt:(v,L)=>['Salt in wounds:',`for ${n1(v*L)} s enemy shields and healing are 40% weaker`],guard:(v,L,M)=>['Guard:',`if you have no shield, gives ${Math.round(v*M)} more shield`],fall:(v,L,M)=>['The gate falls:',`the first time the enemy breaks your shield in a fight, they take ${Math.round(v*M)} damage`],bless:(v,L,M,t)=>['Blessing:',`all shield you gain is ${pc(upV(v,t))} larger`],
swarm:(v,L,M)=>['Swarm:',`deals ${Math.round(v*M)} damage for each small item on your table`],needle:(v,L,M)=>['Needles:',`each hit is ${Math.round(v*M)} stronger for every other small item on your table`],piper:(v,L,M,t)=>['Small ones first:',`your small items are ${pc(upV(v,t))} faster, large ones 10% slower`],
plinth:(v,L,M,t)=>['Support:',`one large item next to it is ${pc(upV(v,t))} stronger`],curb:(v,L,M,t)=>['Knocks out hits:',`the next action of every multi-hit enemy item has ${t>2?2:1} ${t>2?'hits':'hit'} fewer`],grudge:()=>['Revenge:','charges twice as fast while you are below half health'],alt:()=>['In turns:','fire one time, poison the next'],
gas:(v,L)=>['Gas blast:',`if the enemy is poisoned, deals ${pc(v*L)} of the damage poison did to them in the last 6 s`],early:(v,L,M,t)=>['Good start:',`for the first ${n1(upV(v,t))} s of a fight the item to the right charges twice as fast`],beat:(v,L,M,t)=>['On the beat:',`action number ${v+1-t} on your table is always doubled, then the count restarts`],snag:(v,L)=>['Bogs down:',`the enemy's fastest item is slowed for ${n1(v*L)} s`],
fill:(v,L,M,t)=>['Fills up:',`each time you have lost half of your health in total, your healing gets ${pc(upV(v,t))} stronger until the fight ends`],iou:(v,L,M,t)=>['Payback:',`you start the fight with 85% health, but all your weapons are ${pc(upV(v,t))} stronger`],
joke:(v,L,M)=>['Joke:',`does one random thing: ${Math.round(20*M)} damage, ${Math.round(20*M)} healing or ${Math.round(3*M)} poison`],tar:(v,L)=>['Sticks:',`two random enemy items are slowed for ${n1(v*L)} s`]};
// кровотеча: шанс на кожен удар по ворогу без щита. BLV здоров'я щосекунди, до кінця бою або до бинта; рани додаються
const BLV=5,BL={};for(const[c,l]of[[.05,'knife nails needles snake jaw cage thornc feather leeches'],[.1,'xbow dart hound bat tentacle trap'],[.15,'sword mace fork axe scythe sickle bblade dsword stake spade claw cleaver block hydra']])for(const k of l.split(' '))BL[k]=c;
// як ефекти ростуть із рівнем t
const upV=(v,t)=>v*(1+.4*(t-1)),cind=(v,t)=>Math.round(v*(1+.75*(t-1))),tollV=(v,t)=>v*(1+.3*(t-1)),haltV=(v,t)=>v*(1+.25*(t-1)),refV=(v,t)=>v+.1*(t-1),dazeV=(v,t)=>v*(1+.4*(t-1)),oathV=(v,t)=>v*(1+.35*(t-1));
const QC={purge:'cleanse',bless:'+shield',swarm:'swarm',piper:'small',plinth:'prop',gas:'gas',early:'start',beat:'×2',fill:'+heal',iou:'+power',joke:'?',parry:'block',last:'copy',jinx:'½',coven:'sabbath',toll:'+charge',halt:'stop',quill:'needles',reflect:'reflect',throng:'army',oath:'+power',cinder:'ash',salt:'salt',tar:'pitch'};
const deckBad=(d,h)=>!Array.isArray(d)||d.length!==DECK||new Set(d).size!==DECK||!d.every(k=>poolOf(h).includes(k))||d.filter(k=>CLS[k]).length<OWNMIN;
const DECK=12;
const MULT=[0,1,1.9,3.4,6],MULT1=[0,1,1.5,2.1,2.8], /* одноразові ростуть повільніше: інакше вбивають одним ударом */ TIER=['','Rust','Iron','Silver','Blood'];
const COPIES=[1,3,7,14],MASTER=.12;                 // копії для майстерності, +12% за рівень
const CFG={hp:140,shopD:.6,shopO:.5,shopP:.2,hpWin:45,hpDuel:80,gold:14,hearts:3,table:[6,7,8,9,10,10,10,10],stash:8,reroll:1,price:[0,2,4,6],income:w=>7+w,souls:3,soulT:3,push:1.2,pull:1,dark:60,end:85,bones:w=>6+2*w,clear:60,lossB:3,eliteB:10};
// закляття: g золото, hp здоров’я; числа множаться на розмір речі та її рівень
const ENCH={
sharp:{n:'Sharpening',k:'dmg',v:5,g:5},venom:{n:'Rot',k:'psn',v:1,g:6},ember:{n:'Ember',k:'brn',v:3,g:5},ward:{n:'Ward',k:'sh',v:6,g:4},balm:{n:'Salve',k:'heal',v:6,g:4},
swift:{n:'Agility',f:{fast:.18},t:'recharges 18% faster',g:7},herald:{n:'Herald',f:{start:1},t:'acts right at the start of a fight',g:7},
leech:{n:'Thirst',f:{leech:.35},t:'heals you for 35% of damage dealt',need:'dmg',g:6},twin:{n:'Twin',f:{third:1},t:'every third activation is doubled',g:8},crit:{n:'Evil Eye',f:{crit:.3},t:'30% chance of a double action',g:7},
echo:{n:'Echo',f:{echo:.6},t:'charges 0.6 s each time a neighbor acts',g:6},thorn:{n:'Thorns',f:{thorns:4},t:'the enemy takes 4 damage for each hit on you',g:5},grow:{n:'Hunger',f:{grow:4},t:'+4 damage after each activation',need:'dmg',g:7},chain:{n:'Shackles',f:{slow:1},t:'slows an enemy item for 1 s',g:5},greed:{n:'Greed',f:{gold:2},t:'+2 coins after a fight',g:5}};
const CURSES={
rot:{n:'Rotten blood',f:n=>`you start each fight with ${5*n} poison`},pyre:{n:'Black fever',f:n=>`you start each fight with ${14*n} fire`},chains:{n:'Burden',f:n=>`your items are ${5*n}% slower`},wrath:{n:'Revenge',f:n=>`enemies have +${9*n}% health`},debt:{n:'Debt',f:n=>`−${2*n} coins after each fight`},hollow:{n:'Void',f:n=>`you have ${6*n}% less health in fights`},
dull:{n:'Rust',f:n=>`your weapons: −${3*n} damage`},leak:{n:'Crack',f:n=>`your shields are ${12*n}% weaker`},toll:{n:'Toll',f:n=>`goods cost ${n} more`}};
// у дуелі здоров’я більше, тому й числа реліквій ростуть разом із ним
const rsc=v=>Math.round(v*(G?.R?.mode==='duel'?DSC(G.R.wins):1));
const RELICS=[
{n:'Butcher\'s Stone',t:'all weapons: +4 damage'},{n:'Swamp Stone',t:'poison items: +2 poison'},{n:'Ash Stone',t:'fire items: +3 fire'},{n:'Sentinel Stone',t:'shields: +6'},{n:'Healer\'s Stone',t:'healing: +7'},{n:'Heart of Stone',get t(){return`+${hpv(70)} health`}},
{n:'Miser\'s Stone',t:'+3 coins after a fight'},{n:'Haggler\'s Stone',t:'restocking is 1 coin cheaper, the first one is free'},{n:'Wall Stone',get t(){return`you start a fight with ${rsc(45)} shield`}},{n:'Plague Stone',get t(){return`the enemy starts a fight with ${Math.round(7*(1+(rsc(100)/100-1)*.4))} poison`}},{n:'Thunder Stone',get t(){return`every 4 seconds lightning hits the enemy for ${rsc(9)}`}},{n:'Will Stone',t:'your souls are 50% stronger'},
{n:'Stone of the Small',t:'small items are 15% faster'},{n:'Giant\'s Stone',t:'large items are 25% stronger, limited ones 12%'},{n:'Vanguard Stone',t:'the first item on the left acts at the start of a fight'},{n:'Stone of the Last',t:'the last item on the right: every third activation is doubled'},{n:'Pact Stone',t:'enchantments are a third cheaper'},{n:'Stone of Plenty',t:'merchants carry one more item'},
{n:'Merging Stone',get t(){return`each merge: +${hpv(10)} health`}},{n:'Stone of Despair',get t(){return`the first time you drop below half health: ${rsc(90)} shield`}},
{n:'Stone of Fury',t:'while you are below half health, all your weapons hit twice as hard'},{n:'Stone of Last Breath',t:'the first time you drop below half health, all your items act at once'},{n:'Swarm Stone',t:'small items: +20% chance of a double action'},{n:'Squad Stone',t:'medium items are 20% stronger'},{n:'Stone of Edges',t:'the first and last items on the table are 30% stronger'},{n:'Conspirator\'s Stone',t:'for each active combo all items are 7% stronger'},
{n:'Stone of Repetition',t:'the first limited item used up in a fight recharges at once'}];
// торговці: f — що продає. th: лише за своєю темою, частина з твоєї колоди, решта нове для твого героя
const SHOPS=[
{id:'m0',n:'Toothless Armorer',d:'Weapons only',say:'Sharp. Very sharp.',th:1,f:I=>I.fx?.dmg||I.at==='m0'||I.brew?.includes('shard')},
{id:'m1',n:'Swamp Herbalist',d:'Poison and healing',say:'One kills, the other saves.',th:1,f:I=>I.fx?.psn||I.fx?.heal&&!I.fx.dmg||I.at==='m1'||I.brew?.includes('balm')},
{id:'m2',n:'Candlemaker',d:'Fire and time magic',say:'Even the dead need light.',th:1,f:I=>I.fx?.brn||I.charge||I.haste||I.echo||I.copy||I.at==='m2'},
{id:'m3',n:'Horned Fortune Teller',d:'Anything from your deck, rare more often',say:'I have already seen your choice.',f:()=>1,rare:1},
{id:'m4',n:'Plague Doctor',d:'Shields, thorns, healing',say:'Cheaper than a funeral.',th:1,f:I=>(I.fx?.sh||I.fx?.heal||I.thorns||I.at==='m4')&&!I.fx?.dmg},
{id:'m5',n:'Wanderer',d:'Only other heroes\' items',say:'These still seek an owner.',alien:1,rareS:1,f:()=>1},
{id:'m6',n:'Black Market',d:'Level II, paid in blood',say:'Gold? No. Give me your hand.',up:1,blood:1,f:()=>1},
{id:'m7',n:'Trophy Collector',d:'Special items of your foes',say:'Their owners no longer mind.',tro:1,f:()=>1},
{id:'m8',n:'Stingy Collector',d:'Rare items only, expensive',say:'Do not touch.',top:1,f:()=>1},
{id:'m10',n:'Old Priest',d:'Holy items, curse removal',say:'Come in, child. It is safe here.',th:1,set:'holy',f:()=>1},
{id:'m11',n:'Cursed Peddler',d:'Cursed items: power at a price',say:'Take it. You\'ll learn the price later.',th:1,set:'curs',f:()=>1},
{id:'m9',n:'One-Eyed Gunner',d:'Limited items and recharging',say:'Goes bang once. With powder, twice.',ammo:1,f:()=>1}];
// речі гармаша: одноразові (1×) і те, чим їх перезаряджають. У звичайних зброярів і знахарів їх немає
// am — чим живиться одноразова річ, TOOL — хто саме її перезаряджає
const TOOL={gun:'powder'},AMW={gun:'a powder item',pot:'a potion or herbs',edge:'a trap or stake',holy:'a holy item'},RELOAD=[...Object.values(TOOL),'smith','glass'],AMMO=i=>!!(ITEMS[i].once||ITEMS[i].reload||ITEMS[i].reloadAll);
// зілля спрацьовує кілька разів за бій: uses, а з ug ще +1 за кожен рівень
const USES=x=>{const I=ITEMS[x.id];return I.uses?I.uses+(I.ug?x.t:0):1};
// казанок у торбі: на кожному новому кроці дня з невеликим шансом варить дрібничку
const BRC=[0,0,.1,.16,.22],BRG=3; // BRG — на цьому кроці без удачі дрібничка гарантована
const fits=(tool,id)=>!!ITEMS[id].once&&(ITEMS[tool].reload?ITEMS[tool].reload===ITEMS[id].am:tool==='smith'||tool==='glass');
// варіанти подій: [назва, опис, ціна в монетах]
const OPT={
drink:['Drink','+25 health',0],bath:['Bathe','+40 health',3],wish:['Toss coins','a random enchantment on a random item',4],clean:['Wash','remove one curse',4],atone:['Atone','remove all curses, −25 health',0],
blood:['Give blood','−25 health, a random item +1 level',0],blood2:['Great sacrifice','−40 health and a curse, two random items +1 level',0],steal:['Rob','−10 health, +8 coins',0],pray:['Pray','a relic and a curse',0],sellblood:['Sell blood','−30 health, +13 coins',0],
forge:['Reforge','the first item on the table +1 level',9],sharp:['Sharpen','all weapons +4 damage',3],melt:['Melt down','the first item disappears, +12 coins',0],oil:['Oil it','a random item is 12% faster',3],plate:['Reinforce','all shields +6',3],
bite:['Reach inside','55%: a level II item, else −18 health',0],feed:['Feed it','a random item from your deck',2],loot:['Plunder','+6 coins and a curse',0],
bet:['Bet 5','50%: get 12 coins',5],betHp:['Bet blood','50%: a relic, else −25 health',0],allin:['All in','50%: double your coins, else lose half',0],cheat:['Cheat','+5 coins and a curse',0],
dup:['Reach out','a copy of a random item from the table and a curse',0],gaze:['Gaze','+18 health',0],smash:['Shatter','all weapons +3 damage, −12 health',0],change:['Swap','a random item becomes another of the same level',0],
nap:['Sleep','+45 health',4],coins4:['Search','+4 coins',0],eat:['Eat something','50%: +50 health, else −20',0],spores:['Gather poison','poison items +1 poison',2],salve:['Brew salve','all healing +5',2],
item2:['Unlock','a level II item from your deck',6],ram:['Break it down','−18 health, a level II item from your deck',0],listen:['Listen','+10 health',0],web:['Let it bite','−15 health, a random item gains Agility',0],burn:['Set on fire','fire items +2 fire',2],
toll:['Ring the bell','the first item on the table gains Herald',5],fireNext:['Send fever','the next enemy starts with 25 fire',2],psnNext:['Send plague','the next enemy starts with 12 poison',2],
relBuy:['Buy the stone','a relic chosen by fate',10],trophy:['Take what\'s not yours','a trophy item and a curse',0],spirit:['Let the soul in','+60 health and a curse',0],two:['Two trifles','two random items from your deck',5],eye:['Open the eye','first item: +1 enchantment slot',3],bones:['Gather bones','+8 bones',0],
purse5:['Pick up','+6 coins',0],purse9:['Take it all','+11 coins and a curse',0],kind:['Return to owner','+25 health',0],dig7:['Dig till evening','+8 coins',0],dig11:['Dig all night','+13 coins, −20 health',0],digBet:['Dig at random','50%: +16 coins, else nothing',0],
pawn:['Pawn an item','the first item on the table is gone, you get double its price',0],blood9:['Pawn blood','+10 coins, −18 health',0],loan:['Take a loan','+14 coins and the Debt curse',0],bounty:['Take the job','+12 coins if you win the next big fight',0],courier:['Deliver a letter','+6 coins',0],snitch:['Inform on a foe','+10 coins and the Revenge curse',0]};
// лавки: товар не оновлюється. kind каже, що саме там лежить
const STALLS=[
{id:'s0',n:'Traveling Hawker',d:'A rare guest: trinkets for sale',say:'Buy it to sell it. I know how that sounds.',kind:'goods'},
{id:'s1',n:'Knife Grinder',d:'Three small weapons',say:'Sharp and cheap.',kind:'small'},
{id:'s2',n:'Coffin Maker',d:'Two large items',say:'The customer never came.',kind:'big'},
{id:'s3',n:'Twins',d:'A pair of identical items',say:'They miss each other.',kind:'pair'},
{id:'s4',n:'Blind Seller',d:'Wrapped items at half price',say:'What\'s inside? I can\'t see either.',kind:'blind'},
{id:'s5',n:'Enchanted Stall',d:'Items already enchanted',say:'It glows like that by itself.',kind:'ench'},
{id:'s6',n:'Old Ragman',d:'Simple items at half price',say:'Not new, but yours.',kind:'cheap'},
{id:'s7',n:'Master Smith',d:'One high-level item',say:'One a month. This is the last.',kind:'high'},
{id:'s8',n:'Hunter',d:'Trophies from foes',say:'It is still twitching.',kind:'troph'},
{id:'s9',n:'Beggar Woman',d:'One item for free',say:'Take one. Only one.',kind:'free'}];
// місця: ns торговці з оновленням, st лавки, ev події, f бій: n ворог, e елітний, b бос
// from — з якого бою доступне. Зачароване продають не раніше третього бою забігу (у дуелі з другого раунду)
const EARLY=2,LATE={s5:2,mage:2,s7:1,s8:1,m7:1,wish:2,toll:2,web:2,eye:2};
const LOCS=[
{id:'l0',n:'Night Market',d:'Many merchants, no danger',ns:['m0','m1','m2','m3','m4','m5','m7','m8'],k:2,st:2,ev:['dice','scroll','scales'],e:1},
{id:'l1',n:'Black Forest',d:'Herbs, poison, a random foe',ns:['m1','m5','m2'],k:1,st:1,sl:['s6','s8','s9','s1'],ev:['shroom','spider','well','gargoyle'],e:2,f:'n'},
{id:'l2',n:'Old Graveyard',d:'Relics, curses and a boss',ns:['m7','m6'],k:1,st:1,sl:['s2','s9','s8','s4'],ev:['coffin','altar','bouquet','bell'],e:2,f:'b'},
{id:'l3',n:'Ruined Castle',d:'Weapons, a forge, an elite foe',ns:['m0','m4'],k:1,st:1,sl:['s7','s1','s2','s5'],ev:['anvil','throne','key','phoenix'],e:2,f:'e'},
{id:'l4',n:'Enchantress Tower',d:'Enchantments, odd items, a foe',from:2,ns:['m3','m2'],k:1,st:1,sl:['s5','s4','s3'],ev:['orb','mirror','moon'],e:1,mage:1,f:'n'},
{id:'l5',n:'Blind Harbor',d:'Contraband, risk, an elite foe',ns:['m5','m6','m8'],k:1,st:2,ev:['key','f6','dice','scroll'],e:1,f:'e'}];
const STEPS=4;
const EVENTS=[
{id:'mage',n:'Enchantress',d:'Enchantments for one item',say:'Choose an item on the table or in the bag. I\'ll name the price.',mage:1,o:[]},
{id:'well',n:'Well of Souls',d:'Health, magic, cleansing',say:'Something looks up at you from below.',o:['drink','wish','clean','bath','spirit','eye']},
{id:'altar',n:'Blood Altar',d:'Blood for power',say:'The bowl is waiting.',o:['blood','steal','pray','blood2','sellblood']},
{id:'anvil',n:'Abandoned Forge',d:'Strengthen your items',say:'The metal is still hot.',o:['forge','sharp','melt','oil','plate']},
{id:'f6',n:'Hungry Chest',d:'Risk and loot',say:'It licks its lips.',o:['bite','feed','loot','two','trophy']},
{id:'dice',n:'Game of Dice',d:'Gold or life',say:'The skull shakes the cup.',o:['bet','betHp','cheat','allin']},
{id:'mirror',n:'Mirror of Sorrow',d:'Doubling at a price',say:'Your reflection smiled first.',o:['dup','gaze','smash','change']},
{id:'coffin',n:'Someone\'s Grave',d:'Treasure and trouble',say:'The soil is still fresh.',o:['pray','nap','coins4','trophy','bones']},
{id:'shroom',n:'Mushroom Glade',d:'To eat or not to eat',say:'They glow and whisper.',o:['eat','spores','coins4','salve']},
{id:'key',n:'Locked Door',d:'What\'s behind it?',say:'Someone knocks from inside.',o:['item2','ram','listen','two']},
{id:'spider',n:'Weaver\'s Lair',d:'Webs and magic',say:'The threads tremble at your step.',o:['web','burn','loot','psnNext']},
{id:'bell',n:'Mute Belfry',d:'The start of a fight',say:'A bell without a tongue. Yet it hums.',o:['toll','fireNext','coins4','listen']},
{id:'scales',n:'Scales of Judgment',d:'Everything has weight',say:'One pan has already sunk.',o:['change','atone','sellblood','relBuy']},
{id:'orb',n:'Seer\'s Tent',d:'The future for money',say:'I see a fight. You won\'t like it.',o:['eye','psnNext','fireNext','wish']},
{id:'throne',n:'Empty Throne',d:'Power and burden',say:'Sit. It has waited long.',o:['blood2','pray','nap','spirit']},
{id:'moon',n:'Blood Moon',d:'The night changes things',say:'The shadows fall the wrong way.',o:['dup','blood','change','smash']},
{id:'gargoyle',n:'Stone Guardian',d:'Protection and riddles',say:'It blinked. It surely blinked.',o:['plate','listen','trophy','ram']},
{id:'scroll',n:'Loan Shark',d:'Money now, trouble later',say:'Sign here. And here. And here, in blood.',o:['cheat','relBuy','two','loot']},
{id:'phoenix',n:'Ashes',d:'Fire remembers',say:'Something breathes under the ash.',o:['burn','fireNext','bones','bath']},
{id:'bouquet',n:'Wedding of the Dead',d:'Dances and gifts',say:'Music plays, but there are no musicians.',o:['nap','eat','bet','salve']},
{id:'g1',n:'Lost Purse',d:'Coins right on the road',say:'Heavy. And still warm.',gold:1,o:['purse5','purse9','kind']},
{id:'g2',n:'Gravedigger\'s Work',d:'Earn with a spade',say:'Graves don\'t dig themselves.',gold:1,o:['dig7','dig11','digBet']},
{id:'g3',n:'Pawnbroker',d:'Money for a pledge',say:'Everything has a price. So do you.',gold:1,o:['pawn','blood9','loan']},
{id:'g4',n:'Notice Board',d:'Work and orders',say:'Wanted alive. Or not quite.',gold:1,o:['bounty','courier','snitch']}];
// вороги: sig — особлива річ, p — решта, lv — на яких боях трапляється, tr — риса
const FOES=[
{id:'f0',n:'Hungry Corpse',sig:'jaw',lv:[0,2],p:['femur','knife','leeches','nails'],tr:{t:'Heals for 15% of damage dealt',leech:.15}},
{id:'f8',n:'Bog Ghoul',sig:'boghand',lv:[0,3],p:['herbs','shroom','fang','snake','leeches'],tr:{t:'You start the fight poisoned',psn:2}},
{id:'f1',n:'Horned Cultist',sig:'idol',lv:[0,3],p:['torch','candle','bomb','wick','hand'],tr:{t:'You start the fight on fire',brn:7}},
{id:'f12',n:'Dead Bride',sig:'bouquet',lv:[1,4],p:['rosary','vial','chalice','herbs','shroom'],tr:{t:'+20% health',hp:.2}},
{id:'f2',n:'Plague Witch',sig:'syringe',lv:[1,4],p:['fang','skull','ring','snake','cauldron','shroom'],tr:{t:'You start the fight poisoned',psn:3}},
{id:'f13',n:'Butcher',sig:'cleaver',lv:[1,5],p:['chain','femur','fork','axe','heart','stake'],tr:{t:'below half health it hits twice as hard',rage:1}},
{id:'f10',n:'Prophetic Raven',sig:'feather',lv:[2,5],p:['cage','eyejar','xbow','nails','dice','scales'],tr:{t:'Its items are 12% faster',fast:.12}},
{id:'f3',n:'Faceless Knight',sig:'helm',lv:[2,6],p:['shield','sword','mace','hammer','coin','horn'],tr:{t:'Starts the fight with a shield',sh:35}},
{id:'f6',n:'Hungry Chest',sig:'tongue',lv:[2,6],p:['key','coin','scroll','trap','dice','cage'],tr:{t:'After a win: +4 coins',gold:4}},
{id:'f14',n:'Puppeteer',sig:'puppet',lv:[3,6],p:['doll','mask','bell','compass','xbow','hand'],tr:{t:'Its items are 12% faster',fast:.12}},
{id:'f11',n:'Mother Weaver',sig:'cocoon',lv:[3,6],p:['spider','ring','fang','doll','skull','mask'],tr:{t:'You start the fight poisoned',psn:2}},
{id:'f9',n:'Stone Golem',sig:'fist',lv:[3,6],p:['gargoyle','shield','mirror','coin','obelisk'],tr:{t:'Thorns: you take damage for each hit',th:6}},
{id:'f4',n:'Burning Skull',sig:'ember',lv:[4,6],p:['lantern','candle','barrel','torch','cauldron','dragon'],tr:{t:'You start the fight on fire',brn:5}},
{id:'f5',n:'Eye of the Abyss',sig:'tentacle',lv:[4,6],p:['orb','glass','mask','eyejar','book','spider'],tr:{t:'Starts the fight with a shield',sh:50}}];
const BOSSES=[
{id:'f7',n:'King of Graves',sig:'scepter',p:['crown','throne','knife','stake','mace','scales'],tr:{t:'below half health it hits twice as hard',rage:1}},
{id:'b1',n:'Bone Serpent',sig:'claw',p:['dragon','torch','lantern','bat','bomb','candle'],tr:{t:'You start the fight on fire',brn:6}},
{id:'b2',n:'Heart of the Market',sig:'artery',p:['moon','heart','leeches','phoenix','vial','snake'],tr:{t:'Heals for 20% of damage dealt',leech:.2}}];
const FOE={hp:[135,262,440,690,1000,1330,1700,2100],w:[3,4,6,7,8,9,10,10],t:[1,1,1.15,1.5,1.7,1.9,2.1,2.3]};
const HEROES=[
{id:'h0',tap:k=>['recharges a used item, gives any other +50% for its next action (limited: +25%)','its next action is half as strong'],hp:157,st:'Fast combos and many items',n:'Gravedigger',c:0,s:'femur',p:'merchants carry one more item',a:'Spade',t:k=>'items +2.5 s of charge (except limited), one recharges'},
{id:'h4',tap:k=>[`+${13+6*k} shield`,`a hit for ${10+6*k} damage`],hp:135,st:'Defense: shields and thorns',n:'Iron Maiden',c:0,s:'hedge',p:'starts with a shield and thorns, poison and fire are a third weaker',pt:k=>`${35+16*k} shield at the start, ${3+k} thorns, poison and fire on you are a third weaker`,a:'Armor',t:k=>`${75+45*k} shield`},
{id:'h3',tap:k=>[`its next action also burns: +${7+3*k} fire`,`${2+1*k} fire on the enemy at once`],hp:129,st:'Fire: fast pressure',n:'Arsonist',c:0,s:'torch',p:'fire items: +1 fire',a:'Flash',t:k=>`${12+7*k} fire on the enemy`},
{id:'h2',tap:k=>[`its next action also poisons: +${Math.round(7+1.6*k)} poison`,`the item is jinxed: when it acts, the enemy takes ${Math.round(8+1.6*k)} poison`],hp:158,st:'Poison: the longer the fight, the worse for the enemy',n:'Witch',c:0,s:'fang',p:'poison items: +1 poison',a:'Cursed brew',t:k=>`enemy poison ×1.5 and +${9+3*k} more`},
{id:'h1',tap:k=>['you pay exactly 10 health, next action +70% (limited: +35%)',`drains ${8+5*k} health`],hp:168,st:'Vampire: hits and heals',n:'Blood Count',c:0,s:'leeches',p:'heals for 12% of the damage that reaches enemy health',a:'Bite',t:k=>`${30+23*k} damage and as much healing`},
{id:'h5',tap:k=>['speeds up by 1.2 s','rewinds by 1 s'],hp:206,st:'Time: you are fast, the enemy is not',n:'Clockmaker',c:0,s:'compass',p:'all items are 10% faster',a:'Halt!',t:k=>'enemy items are half as fast for 3 s'}];
const PACKS=[
{id:'p0',n:'Wooden Coffin',c:100,k:4,o:[56,32,10,2],g:2,d:'4 cards, at least one rare'},
{id:'p1',n:'Iron Coffin',c:220,k:5,o:[36,42,17,5],g:3,d:'5 cards, at least one epic'},
{id:'p2',n:'Golden Coffin',c:480,k:5,o:[10,46,31,13],g:4,d:'5 cards, at least one legendary'}];
