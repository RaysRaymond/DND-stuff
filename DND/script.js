/* script.js — Registry of the Touched: filing, readings, manual */
"use strict";

const ARTS = [
  { name:"Eldritch blast", kind:"cantrip", level:1, note:"attack d20+{atk} · {beams} beam(s) × {tier}d10 force — “a void bolt”",
    plain:"Your reliable attack. You point and a bolt of condensed void strikes one creature. It never runs out — cantrips are free forever, and at higher levels it fires several beams.",
    use:"One action. Free (cantrip). Range 120 ft. Each beam is a separate attack roll.",
    roll:"attack", dice:"{tier}d10", dtype:"force", extra:"At level 5 it fires 2 beams, 11 fires 3, 17 fires 4; each beam can crit on its own.",
    tip:"Use this every turn when you have nothing better to spend a slot on.", terms:["cantrip","attack","ac","action","crit"] },
  { name:"Mind sliver", kind:"cantrip", level:1, note:"intelligence save {dc} · {tier}d6 psychic · their next save −1d4",
    plain:"A splinter of void in one creature's mind. It hurts a little and, more importantly, leaves them rattled: their next saving throw is easier for your whole party to land.",
    use:"One action. Free. 60 ft.", roll:"save:intelligence", dice:"{tier}d6", dtype:"psychic",
    extra:"On a failure they also subtract 1d4 from their next save before the end of your next turn.",
    tip:"Cast it just before a friend unleashes a big save-or-lose spell.", terms:["cantrip","save","dc","action"] },
  { name:"Toll the dead", kind:"cantrip", level:1, note:"wisdom save {dc} · {tier}d12 necrotic, {tier}d8 if unwounded · a bell of void",
    plain:"A sound like a funeral bell that only the target hears. Wounded creatures take the bigger die — the void finishes what was started.",
    use:"One action. Free. 60 ft.", roll:"save:wisdom", dice:"{tier}d12", dtype:"necrotic",
    extra:"If the target is at full health it takes {tier}d8 instead; if already hurt, {tier}d12.",
    tip:"Aim at anything already bleeding.", terms:["cantrip","save","dc","hp"] },
  { name:"Mage hand", kind:"cantrip", level:1, note:"a hand of condensed void · 30 ft · 10 lb",
    plain:"A small floating hand of void that fetches, opens and carries up to 10 pounds. It cannot attack or lift anything heavy.",
    use:"One action to create, then an action to command. 30 ft, lasts 1 minute.", roll:"none",
    tip:"Open suspicious chests from across the room.", terms:["cantrip","action"] },
  { name:"Minor illusion", kind:"cantrip", level:1, note:"a sound or an image of void · 1 minute",
    plain:"A fake sound or a small fake image — a whisper, a crate, a closed door. A creature that inspects it and beats your DC sees through it.",
    use:"One action. Free. 30 ft, 1 minute.", roll:"none",
    extra:"Inspectors roll Intelligence (Investigation) against your spell DC to disbelieve.",
    tip:"Hide behind a fake wall, or fake a guard's voice down the corridor.", terms:["cantrip","dc","action"] },
  { name:"Prestidigitation", kind:"cantrip", level:1, note:"small void tricks · sensory marks",
    plain:"Tiny harmless tricks: clean or soil something, chill or warm it, light a candle, leave a small mark or trinket. Pure flavour, no combat power.",
    use:"One action. Free. 10 ft; some effects last up to an hour.", roll:"none",
    tip:"Clean the blood off before talking to the guard.", terms:["cantrip","action"] },
  { name:"Chill touch", kind:"bloodline", level:1, free:true, note:"attack d20+{atk} · {tier}d10 necrotic · healing denied",
    plain:"A skeletal hand of void grips one creature: it hurts, and until your next turn the target cannot regain hit points by any means. Free from your bloodline, so it never costs a filing slot.",
    use:"One action. Free (bloodline cantrip). 120 ft.", roll:"attack", dice:"{tier}d10", dtype:"necrotic",
    extra:"On a hit the target cannot regain HP until the start of your next turn.",
    tip:"Your free attack — and the answer to anything that heals.", terms:["cantrip","attack","hp"] },
  { name:"False life", kind:"bloodline", level:3, free:true, note:"2d4+4 temporary hit points · the void pads the wound",
    plain:"A padding of void over your wounds: temporary hit points that soak the next hits before your real health is touched.",
    use:"One action. Free once per long rest (bloodline), or spend a slot. Self, 1 hour.", roll:"none",
    extra:"Grants 2d4+4 temporary HP; +5 per slot level above 1.",
    tip:"Cast before kicking the door in.", terms:["temp","slot","rest","action"] },
  { name:"Ray of enfeeblement", kind:"bloodline", level:5, free:true, note:"constitution save {dc} · concentration · their weapon harm halved",
    plain:"A ray that saps one creature's strength: while it lasts, its weapon attacks deal only half damage. Free from your bloodline once per long rest.",
    use:"One action. 60 ft. Concentration, up to 1 minute.", roll:"attack",
    extra:"On a hit the target's Strength-based weapon damage is halved; it repeats a Constitution save at the end of each turn to end it.",
    tip:"Put it on the big sword, not the spellcaster.", terms:["attack","concentration","save","action"] },
  { name:"Hex", kind:"1st", level:1, note:"concentration · +1d6 necrotic per hit on one marked target",
    plain:"A curse mark on one creature. Every time you hit it with an attack, add 1d6 necrotic. It also suffers disadvantage on one ability of your choice — pick Strength or Dexterity to help grabs and shoves.",
    use:"Bonus action. 90 ft. Concentration, 1 hour (longer with higher slots). When the target drops you may re-mark a new one as a bonus action.", roll:"none",
    extra:"The extra 1d6 applies to each hit, including each Eldritch Blast beam.",
    tip:"Keep it up all fight; re-mark when the target dies.", terms:["bonus","concentration","advantage","slot"] },
  { name:"Arms of Hadar", kind:"1st", level:1, note:"strength save {dc} · 2d6 necrotic within 10 ft · reactions suppressed",
    plain:"Tendrils of void erupt from you and lash everything within 10 feet. Failures take necrotic damage and cannot take reactions until their next turn.",
    use:"One action. Costs a slot. Self, 10-ft radius, instant.", roll:"save:strength", dice:"2d6", dtype:"necrotic",
    extra:"+1d6 per slot level above 1. Half damage on a successful save.",
    tip:"Your panic button when surrounded.", terms:["action","slot","save","reaction"] },
  { name:"Armor of Agathys", kind:"1st", level:1, note:"5 temporary hit points · attackers take 5 cold while they last",
    plain:"A shell of cold void: you gain 5 temporary hit points, and any creature that hits you in melee takes 5 cold while the shell lasts. No concentration.",
    use:"One action. Costs a slot. Self, 1 hour.", roll:"none",
    extra:"+5 temp HP and +5 cold per slot level above 1.",
    tip:"Cast before a brawl; it punishes every punch.", terms:["temp","slot","action"] },
  { name:"Cause fear", kind:"1st", level:1, note:"wisdom save {dc} · concentration · one creature frightened of the void",
    plain:"One creature that can see you must save or be frightened: disadvantage on checks and attacks while it sees you, and it cannot willingly move closer.",
    use:"One action. Costs a slot. 60 ft. Concentration, 1 minute; repeats the save at the end of its turns.", roll:"save:wisdom",
    tip:"Frighten the melee brute so it swings badly and backs off.", terms:["save","concentration","advantage","condition"] },
  { name:"Charm person", kind:"1st", level:1, note:"wisdom save {dc} · one humanoid charmed · the void whispers kindly",
    plain:"One humanoid regards you as a friendly acquaintance until the spell ends — then it knows it was charmed and may be angry.",
    use:"One action. Costs a slot. 30 ft, 1 hour. Wisdom save (with advantage if you are fighting it).", roll:"save:wisdom",
    tip:"Talk your way past a guard; not a combat spell.", terms:["save","condition","advantage"] },
  { name:"Darkness", kind:"2nd", level:3, note:"concentration · a 15 ft sphere of void-black · devil's sight pierces it",
    plain:"A 15-foot sphere of total void-black. Even darkvision cannot see through it; creatures inside are effectively blind.",
    use:"One action. Costs a slot. 60 ft. Concentration, 10 minutes.", roll:"none",
    tip:"With Devil's Sight you see through it and they don't — attack with advantage all fight.", terms:["concentration","advantage","action"] },
  { name:"Misty step", kind:"2nd", level:3, note:"bonus action · step through a fold of void · 30 ft",
    plain:"You fold through the void and reappear up to 30 feet away in a space you can see. No concentration, no trace.",
    use:"Bonus action. Costs a slot. Self.", roll:"none",
    tip:"Escape a grapple or reach the high ledge without provoking attacks.", terms:["bonus","slot"] },
  { name:"Mirror image", kind:"2nd", level:3, note:"three void afterimages absorb strikes",
    plain:"Three illusory duplicates of you. When something attacks you, roll to see if it hits a duplicate instead; duplicates pop when struck.",
    use:"One action. Costs a slot. Self, 1 minute. No concentration.", roll:"none",
    tip:"Defence that never competes with Hex for concentration.", terms:["action","slot","concentration"] },
  { name:"Hold person", kind:"2nd", level:3, note:"wisdom save {dc} · concentration · one humanoid bound motionless",
    plain:"One humanoid is frozen rigid — paralysed. Attacks against it within 5 feet are automatic crits; it repeats the save each turn.",
    use:"One action. Costs a slot. 60 ft. Concentration, 1 minute.", roll:"save:wisdom",
    tip:"Freeze the humanoid boss, then walk up and crit.", terms:["save","concentration","crit","condition"] },
  { name:"Invisibility", kind:"2nd", level:3, note:"concentration · one creature unseen until it strikes",
    plain:"One creature becomes unseen until it attacks or casts a spell. Great for scouting and for one perfect ambush.",
    use:"One action. Costs a slot. Touch. Concentration, 1 hour.", roll:"none",
    tip:"Scout ahead alone; end it by striking from hiding for advantage.", terms:["concentration","advantage","action"] },
  { name:"Counterspell", kind:"3rd", level:5, note:"reaction · void one enemy casting as it happens (miasma, partial)",
    plain:"When a creature within 60 feet starts casting, you can use your reaction to void the spell. This is your Miasma, one spell at a time.",
    use:"Reaction, taken when you see a spell being cast. Costs a slot of 3rd or higher.", roll:"special",
    extra:"If the spell is 3rd level or lower it fails automatically. Higher: roll d20 + your Charisma modifier against 10 + the spell's level.",
    tip:"Save your reaction for the enemy caster's big moment.", terms:["reaction","slot","check"] },
  { name:"Hunger of Hadar", kind:"3rd", level:5, note:"concentration · an opened sphere of void: blackness, cold, tentacles",
    plain:"You open a 20-foot sphere of the void itself: blackness, cold and tentacles. Creatures inside are blinded, take cold at the start of their turn, and acid from tentacles at the end on a failed save. The area is difficult terrain.",
    use:"One action. Costs a slot. 150 ft. Concentration, 1 minute.", roll:"save:dexterity", dice:"2d6", dtype:"acid",
    extra:"Also 2d6 cold to anything starting its turn inside; no save against the cold.",
    tip:"Drop it on a doorway and hold the line — nothing crosses happily.", terms:["concentration","save","condition","action"] },
  { name:"Vampiric touch", kind:"3rd", level:5, note:"concentration · 3d6 necrotic · half the harm returns as health",
    plain:"Your touch drains life: 3d6 necrotic, and you heal half the damage dealt. Repeat each turn while concentrating. The leeching touch made real.",
    use:"One action. Costs a slot. Self. Concentration, 1 minute.", roll:"attack", dice:"3d6", dtype:"necrotic",
    extra:"+1d6 per slot level above 3; you heal half the necrotic dealt each hit.",
    tip:"Sustain yourself in a long fight.", terms:["attack","concentration","hp"] },
  { name:"Fear", kind:"3rd", level:5, note:"wisdom save {dc} · a cone of dread · the struck drop what they hold",
    plain:"A 30-foot cone of dread. Creatures that fail drop what they hold and are frightened, fleeing away from you.",
    use:"One action. Costs a slot. Self, 30-ft cone. Concentration, 1 minute.", roll:"save:wisdom",
    tip:"Make a whole pack drop weapons and run.", terms:["save","concentration","condition"] },
  { name:"Hypnotic pattern", kind:"3rd", level:5, note:"charisma save {dc} · a weaving of void threads · creatures stand rapt",
    plain:"A weaving pattern of void threads in a 10-foot cube. Failures stand charmed, incapacitated and speed 0 — rapt — until damaged or shaken.",
    use:"One action. Costs a slot. 120 ft. Concentration, 1 minute.", roll:"save:charisma",
    tip:"The strongest 'win the fight' button at this rank; ends for a creature if anyone hurts it.", terms:["save","concentration","condition"] },
  { name:"Banishment", kind:"4th", level:7, note:"charisma save {dc} · exile one creature into the quiet below",
    plain:"One creature is exiled to a harmless demiplane for the duration. If it is not native to this plane and you hold the full minute, it stays gone.",
    use:"One action. Costs a slot. 60 ft. Concentration, 1 minute.", roll:"save:charisma",
    tip:"Remove the biggest threat from the fight entirely.", terms:["save","concentration","action"] },
  { name:"Blight", kind:"4th", level:7, note:"constitution save {dc} · 8d8 necrotic · the void drinks the water from them",
    plain:"The void drinks the water from one creature: 8d8 necrotic, half on a save. Plants suffer maximally.",
    use:"One action. Costs a slot. 30 ft.", roll:"save:constitution", dice:"8d8", dtype:"necrotic",
    extra:"+1d8 per slot level above 4.",
    tip:"Your single-target nuke when a slot must become damage now.", terms:["save","slot","action"] },
  { name:"Dimension door", kind:"4th", level:7, note:"step through a fold · 500 ft · one companion may follow",
    plain:"You and one willing companion step through a fold and appear up to 500 feet away, no sight needed. The getaway car.",
    use:"One action. Costs a slot. Self plus one willing creature.", roll:"none",
    tip:"No concentration, no trace, no pursuit.", terms:["action","slot"] },
  { name:"Shadow of moil", kind:"4th", level:7, note:"concentration · black flames wreath you · 2d8 necrotic to melee attackers",
    plain:"Black flames wreath you: you are heavily obscured so attacks against you suffer disadvantage, and melee attackers take 2d8 necrotic.",
    use:"One action. Costs a slot. Self. Concentration, 10 minutes.", roll:"none",
    tip:"Stand in the front line and let them hurt themselves hitting you.", terms:["concentration","advantage","action"] },
  { name:"Synaptic static", kind:"5th", level:9, note:"intelligence save {dc} · 6d6 psychic burst · their rolls worsen",
    plain:"A 20-foot burst of psychic static: 6d6 psychic, and failures subtract 1d6 from their attacks, checks and concentration saves for a minute.",
    use:"One action. Costs a slot. 120 ft.", roll:"save:intelligence", dice:"6d6", dtype:"psychic",
    tip:"Cripple a whole group's accuracy in one cast.", terms:["save","slot","concentration"] },
  { name:"Enervation", kind:"5th", level:9, note:"concentration · a tendril of draining void · 4d8 necrotic per turn, half returned",
    plain:"A tendril of draining void latches onto one creature: 4d8 necrotic each turn (half on save) and you heal half the damage. Repeats while concentrating.",
    use:"One action. Costs a slot. 60 ft. Concentration, 1 minute.", roll:"save:dexterity", dice:"4d8", dtype:"necrotic",
    tip:"Drain the boss while topping yourself up every turn.", terms:["save","concentration","hp"] },
  { name:"Hold monster", kind:"5th", level:9, note:"wisdom save {dc} · concentration · any creature bound motionless",
    plain:"Hold person, but for any creature type: paralysed, auto-crits in melee, repeat save each turn.",
    use:"One action. Costs a slot. 90 ft. Concentration, 1 minute.", roll:"save:wisdom",
    tip:"The answer to dragons and demons that Hold Person cannot touch.", terms:["save","concentration","crit","condition"] },
  { name:"Mental prison", kind:"arcanum 6", level:11, note:"a cocoon of void around one mind · struggling costs it dearly",
    plain:"One creature is trapped in a cocoon of void around its mind: it cannot see, hear, move or act. If it tries to move or act it takes 10d6 psychic and the spell ends.",
    use:"One action. Arcanum — once per long rest, no slot. 60 ft. Concentration, 1 minute.", roll:"save:intelligence", dice:"10d6", dtype:"psychic",
    tip:"Lock one enemy out of the fight without killing it.", terms:["save","concentration","condition","arcanum"] },
  { name:"Finger of death", kind:"arcanum 7", level:13, note:"constitution save {dc} · 7d8+30 necrotic · the slain rise as husks",
    plain:"A spear of pure negation: 7d8+30 necrotic, half on a save. A humanoid slain by it rises as your permanent zombie husk.",
    use:"One action. Arcanum — once per long rest. 60 ft.", roll:"save:constitution", dice:"7d8+30", dtype:"necrotic",
    tip:"Execute and recruit in one gesture.", terms:["save","arcanum","hp"] },
  { name:"Maddening darkness", kind:"arcanum 8", level:15, note:"a 60 ft sphere of screaming void · 8d8 psychic per turn within",
    plain:"A 60-foot sphere of screaming void: blinded and deafened inside, difficult terrain, and 8d8 psychic to anything starting its turn inside (half on save).",
    use:"One action. Arcanum — once per long rest. 150 ft. Concentration, 1 minute.", roll:"save:wisdom", dice:"8d8", dtype:"psychic",
    tip:"Erase a battlefield region; walk around it.", terms:["save","concentration","condition","arcanum"] },
  { name:"Psychic scream", kind:"arcanum 9", level:17, note:"intelligence save {dc} · 14d6 psychic · the psyche gnawed bare",
    plain:"Up to ten creatures you choose must save or take 14d6 psychic and be stunned. The void gnaws the psyche bare.",
    use:"One action. Arcanum — once per long rest. 90 ft.", roll:"save:intelligence", dice:"14d6", dtype:"psychic",
    extra:"On a failure the target is stunned until the end of your next turn; it repeats the save then.",
    tip:"The capstone: stun a whole enemy side.", terms:["save","condition","arcanum"] }
];

const INVOCATIONS = [
  { name:"Pact of the chain", level:1, note:"a void-wisp familiar; see through its eyes",
    plain:"Your patron grants a familiar — a void-wisp in any beast shape (owl, spider, imp…). It scouts, delivers touch spells, and you can see through its eyes.",
    use:"Passive. Cast Find Familiar (a 1-hour ritual or a slot) to summon it.", roll:"none",
    tip:"Send it ahead; it dies and returns, you don't.", terms:["ritual","action"] },
  { name:"Agonizing blast", level:2, note:"charisma added to each blast",
    plain:"Add your Charisma modifier to every Eldritch Blast beam. The single biggest damage upgrade you own.",
    use:"Passive — always on once taken.", roll:"none", tip:"Take it at level 2 without hesitation.", terms:["modifier"] },
  { name:"Devil's sight", level:2, note:"see through your own darkness, 120 ft",
    plain:"See normally in darkness, magical or not, out to 120 feet.",
    use:"Passive.", roll:"none", tip:"Pairs with your own Darkness: they're blind, you aren't.", terms:["advantage"] },
  { name:"Repelling blast", level:5, note:"each blast shoves 10 ft",
    plain:"Each Eldritch Blast beam shoves the target 10 feet away.",
    use:"Passive.", roll:"none", tip:"Push melee brutes off ledges or away from friends.", terms:[] },
  { name:"One with shadows", level:7, note:"in dim light, become invisible at will",
    plain:"In dim light or darkness, use an action to become invisible until you move or act.",
    use:"Action, at will, in dim light or darkness.", roll:"none", tip:"Infinite stealth between fights in a dungeon.", terms:["action","condition"] },
  { name:"Witch sight", level:15, note:"see through illusions and shapechangers, 30 ft",
    plain:"See the true form of shapechangers and illusions within 30 feet.",
    use:"Passive.", roll:"none", tip:"The party's lie detector for magic.", terms:[] }
];

const FEATURES = [
  { name:"Pact magic", level:1, note:"slots return on a short rest; the void refills quickly",
    plain:"Your spell slots all return after a short rest (an hour's breather), unlike other casters who need a night. Few slots, but always your highest level.",
    use:"Passive.", roll:"none", tip:"Ask the party for a short rest after every couple of fights.", terms:["slot","rest"] },
  { name:"Necrotic resistance", level:1, note:"bloodline: half damage from necrotic",
    plain:"Half damage from necrotic (death/void) damage, always.", use:"Passive.", roll:"none", tip:"You shrug off the very thing you wield.", terms:["hp"] },
  { name:"Magical cunning", level:2, note:"once per long rest, an hour's ritual restores half your slots",
    plain:"Once per long rest, a one-hour ritual restores half your spent spell slots.", use:"Passive; the ritual takes an hour.", roll:"none", tip:"A second wind when the day runs long.", terms:["slot","rest","ritual"] },
  { name:"Psychic spells", level:3, note:"patron: your warlock spells may deal psychic instead",
    plain:"Your warlock spells can deal psychic instead of their normal type — very few things resist it.", use:"Passive.", roll:"none", tip:"Switch damage type when something resists your usual.", terms:[] },
  { name:"Awakened mind", level:3, note:"speak mind-to-mind; the void answers",
    plain:"Speak mind-to-mind with any creature within 30 feet; no shared language needed. The void's whisper, made useful.", use:"Passive.", roll:"none", tip:"Coordinate silently mid-fight.", terms:[] },
  { name:"Amendment of self", level:4, note:"charisma 18 filed",
    plain:"Your Charisma rises to 18 — better spells, better lies, harder saves to resist.", use:"Passive stat increase.", roll:"none", tip:"Your spell attack and DC both rise with it.", terms:["modifier","dc"] },
  { name:"Clairvoyant combatant", level:6, note:"the patron reads your foe; their strikes against you falter",
    plain:"The patron reads your foe: when you strike one, its attacks against you suffer disadvantage for a turn.", use:"Passive trigger on your hit.", roll:"none", tip:"Mark the melee brute and let it swing badly.", terms:["advantage"] },
  { name:"Amendment of self", level:8, note:"charisma 20 filed",
    plain:"Your Charisma reaches 20, the mortal maximum: +5 modifier.", use:"Passive stat increase.", roll:"none", tip:"Everything you cast is now as hard to resist as it gets.", terms:["modifier","dc"] },
  { name:"Eldritch hex", level:10, note:"patron: your hex deepens; the marked suffer further",
    plain:"Your hex grows teeth: while a target is hexed, your spells grip it harder — it saves against you at disadvantage.", use:"Passive while Hex is up.", roll:"none", tip:"Hex first, then land your save-or-lose spells.", terms:["advantage","save","concentration"] },
  { name:"Feat: war caster", level:12, note:"concentration holds even when struck",
    plain:"Advantage on concentration saves; cast spells even with hands full; cast a spell as an opportunity attack.", use:"Passive feat.", roll:"none", tip:"Your Hunger of Hadar survives the front line.", terms:["concentration","advantage","reaction"] },
  { name:"Create thrall", level:14, note:"patron: a mind touched becomes yours to command",
    plain:"Touch an incapacitated humanoid; it becomes charmed by you permanently until the charm is removed — a thrall.", use:"Action, touch, on an incapacitated humanoid.", roll:"none", tip:"A permanent inside agent, not a combat pet.", terms:["condition","action"] },
  { name:"Feat: lucky", level:16, note:"three turns of fate per long rest",
    plain:"Three luck points per long rest: spend one to reroll a d20 — yours, or one aimed at you.", use:"Passive feat; spend on any d20.", roll:"none", tip:"Save them for the roll that would kill you.", terms:["d20","rest"] },
  { name:"Epic boon", level:19, note:"boon of fate filed: bend one roll per rest",
    plain:"Boon of Fate: once per rest, add or subtract 1d4 from a roll you can see.", use:"Passive boon, once per rest.", roll:"none", tip:"Turn a near-miss into a hit, or a hit into a miss.", terms:["d20","rest"] },
  { name:"Eldritch master", level:20, note:"once per long rest, beg the patron: all slots return",
    plain:"Once per long rest, a minute of begging the patron restores all your spent spell slots.", use:"Passive; the begging takes a minute.", roll:"none", tip:"A full reload in the middle of the final fight.", terms:["slot","rest"] }
];

const CONDITION = [
  { name:"Miasma", level:5, note:"nullification field denied at this rank; from 5th level one enemy casting may be voided per reaction (counterspell). full field remains filed under requests denied.",
    plain:"In Absolvement this is a field that stops all enemy casting for 12 seconds. D&D has no low-level version; Counterspell at level 5 is the sanctioned slice — one spell voided per reaction.",
    use:"See Counterspell from level 5.", roll:"none", tip:"Hold your reaction for the enemy caster.", terms:["reaction"] },
  { name:"Leeching touch", level:1, note:"chill touch denies healing; from 5th level vampiric touch returns half the harm as health.",
    plain:"Your attacks drain: Chill Touch blocks healing, and from level 5 Vampiric Touch returns half the harm as your own health.",
    use:"Chill Touch now; Vampiric Touch from level 5.", roll:"none", tip:"Deny healing first, then drain.", terms:["hp"] },
  { name:"Critical affinity", level:1, note:"standing rule: a critical strike doubles all damage dice. no further concession issued.",
    plain:"Absolvement gives +20% crit damage; D&D already doubles every damage die on a natural 20, which is stronger. Nothing to port.",
    use:"Always in force.", roll:"none", tip:"Fish for crits with advantage (Darkness, Hex-marked grabs).", terms:["crit","advantage"] },
  { name:"Frailty", level:1, note:"the −15% vitality of the home realm has no effect here. standing advisory: remain behind colleagues.",
    plain:"The −15% health of the home realm is not ported. You are simply a back-line caster with modest hit points.",
    use:"Advisory only.", roll:"none", tip:"Let the fighter stand in front; that is the whole strategy.", terms:["hp"] },
  { name:"Gnawed psyche", level:3, note:"the patron speaks without sound (awakened mind). subject reports this is not a feature.",
    plain:"The void whispers: represented by Awakened Mind telepathy from level 3. Flavour and function in one.",
    use:"Awakened Mind from level 3.", roll:"none", tip:"Use the whisper to coordinate; complain about it in character.", terms:[] }
];

const G = {
  d20:{t:"d20",d:"The twenty-sided die. Almost every roll in D&D is a d20 plus a number, compared to a target number."},
  modifier:{t:"modifier",d:"The small +/− number from an ability score: 10→+0, 14→+2, 16→+3, 20→+5. Added to rolls using that ability."},
  proficiency:{t:"proficiency",d:"A training bonus (+2 at level 1, growing to +6 at 17) added to skills, weapons and saves you are trained in."},
  attack:{t:"attack roll",d:"d20 + your bonus vs the target's armour class. Meet or beat it to hit; a natural 20 crits, a natural 1 misses."},
  ac:{t:"armour class (AC)",d:"How hard you are to hit: 10 + armour + Dexterity. Enemies must meet or beat it to land a blow."},
  check:{t:"ability check",d:"d20 + an ability (and proficiency if trained) vs a difficulty the DM sets. Used for sneaking, climbing, lying, recalling."},
  save:{t:"saving throw",d:"A roll to resist something happening to you: d20 + the named ability vs a DC. Spells usually name which save."},
  dc:{t:"difficulty class (DC)",d:"The number to meet or beat. Your spell DC = 8 + proficiency + Charisma; enemies roll against it."},
  advantage:{t:"advantage / disadvantage",d:"Roll two d20s, take the higher (advantage) or lower (disadvantage). They cancel one-for-one."},
  cantrip:{t:"cantrip",d:"A minor spell you can cast free forever, as often as you like. It grows stronger with your level."},
  slot:{t:"spell slot",d:"A limited charge for bigger spells. Warlock slots are few, always your highest level, and return on a short rest."},
  concentration:{t:"concentration",d:"You keep only one ongoing concentration spell at a time; casting a second drops the first. Damage forces a Constitution save or you lose it."},
  action:{t:"action",d:"Your main thing each turn: attack, cast a spell, dash, hide, help…"},
  bonus:{t:"bonus action",d:"A quicker extra thing on your turn, only if a feature or spell grants it (Hex, Misty step)."},
  reaction:{t:"reaction",d:"One instant response per round outside your turn: Counterspell, opportunity attack, shield."},
  temp:{t:"temporary hit points",d:"A buffer that soaks damage before real HP. They don't stack — take the bigger pool — and don't heal you."},
  crit:{t:"critical strike",d:"A natural 20 on an attack: always hits and doubles all damage dice."},
  hp:{t:"hit points (HP)",d:"Your health. At 0 you fall unconscious and make death saves; rests and healing bring you back."},
  rest:{t:"short / long rest",d:"Short rest = an hour's breather (warlock slots return). Long rest = a night's sleep (HP and most resources return)."},
  condition:{t:"condition",d:"A state like frightened, charmed, paralysed, restrained, blinded or invisible, each with fixed rules for attacks and movement."},
  arcanum:{t:"mystic arcanum",d:"A high-level spell granted by your patron at 11/13/15/17, cast once per long rest without a slot."},
  ritual:{t:"ritual",d:"A spell cast slowly (10+ minutes) without spending a slot, if you have the ritual feature."}
};

const SPELL_BUDGET=[2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15];
const KIND_ORDER={cantrip:0,bloodline:1,"1st":2,"2nd":3,"3rd":4,"4th":5,"5th":6,"arcanum 6":7,"arcanum 7":8,"arcanum 8":9,"arcanum 9":10};
const MILESTONES=[1,3,5,7,9,11,13,15,17,20];
const PREF_SPELL=["Hex","Arms of Hadar","Counterspell","Hunger of Hadar","Darkness","Vampiric touch","Shadow of moil","Synaptic static","Banishment","Misty step","Armor of Agathys","Hold person","Blight","Enervation","Fear","Hypnotic pattern","Invisibility","Mirror image","Dimension door","Cause fear","Charm person","Hold monster"];
const PREF_CAN=["Eldritch blast","Mind sliver","Toll the dead","Mage hand","Minor illusion","Prestidigitation"];
const DEFAULT_FILED=["Eldritch blast","Mind sliver","Hex","Arms of Hadar"];
const STORE="registry13";
const ALL=[...ARTS,...INVOCATIONS,...FEATURES,...CONDITION];
const TOTAL=ALL.length;

const state={level:1,theme:"day",sort:"level",notes:true,hex:false,ac:13,filed:new Set(DEFAULT_FILED),read:new Set(),query:""};
let snapshot=null, drawerName=null, lastFocus=null, prevUnlocked=null, flashTimer=null, openTerm=null;

const pb=(l)=>l>=17?6:l>=13?5:l>=9?4:l>=5?3:2;
const chaScore=(l)=>l>=8?20:l>=4?18:16;
const mod=(s)=>Math.floor((s-10)/2);
const tier=(l)=>l>=17?4:l>=11?3:l>=5?2:1;
const slotsFor=(l)=>l>=17?[4,5]:l>=11?[3,5]:l>=9?[2,5]:l>=7?[2,4]:l>=5?[2,3]:l>=3?[2,2]:l>=2?[2,1]:[1,1];
const arcanum=(l)=>l>=17?9:l>=15?8:l>=13?7:l>=11?6:0;
const canBudget=(l)=>l>=10?4:l>=4?3:2;
const spellBudget=(l)=>SPELL_BUDGET[l-1];
const isCantrip=(a)=>a.kind==="cantrip";
const isLeveled=(a)=>["1st","2nd","3rd","4th","5th"].includes(a.kind);
const isGift=(a)=>a.free===true||a.kind.indexOf("arcanum")===0;
function derive(l){const p=pb(l),c=chaScore(l),m=mod(c),s=slotsFor(l);return{pb:p,cha:c,chaMod:m,atk:p+m,dc:8+p+m,hp:9+6*(l-1),slots:s,beams:tier(l),tier:tier(l),arc:arcanum(l)};}
const el=(id)=>document.getElementById(id);
const d20=()=>1+Math.floor(Math.random()*20);
const die=(n)=>1+Math.floor(Math.random()*n);
const rollDice=(c,s)=>{let t=0;for(let i=0;i<c;i++)t+=die(s);return t;};
const LOCK='<svg class="lock" role="img" aria-label="Locked"><use href="#ds-lock"></use></svg>';
const findArt=(n)=>ALL.find(a=>a.name===n);
const filedOf=(p)=>ARTS.filter(a=>p(a)&&state.filed.has(a.name));
function unlockedNames(l){const s=new Set();ALL.forEach(it=>{if(it.level<=l)s.add(it.name);});return s;}
function fillTokens(s,d){return s.replace(/\{atk\}/g,d.atk).replace(/\{dc\}/g,d.dc).replace(/\{tier\}/g,d.tier).replace(/\{beams\}/g,d.beams);}
function save(){try{localStorage.setItem(STORE,JSON.stringify({level:state.level,theme:state.theme,sort:state.sort,notes:state.notes,ac:state.ac,filed:[...state.filed],read:[...state.read]}));}catch(e){}}
function load(){try{const r=JSON.parse(localStorage.getItem(STORE)||"null");if(!r)return;
  if(Number.isInteger(r.level))state.level=Math.max(1,Math.min(20,r.level));
  if(r.theme==="night"||r.theme==="day")state.theme=r.theme;
  if(["level","name","kind"].includes(r.sort))state.sort=r.sort;
  if(typeof r.notes==="boolean")state.notes=r.notes;
  if(Number.isInteger(r.ac))state.ac=Math.max(1,Math.min(30,r.ac));
  if(Array.isArray(r.filed))state.filed=new Set(r.filed.filter(n=>{const a=findArt(n);return a&&!isGift(a);}));
  if(Array.isArray(r.read))state.read=new Set(r.read.filter(n=>findArt(n)));
}catch(e){}}

function tableRows(list,d,flashSet){
  return list.map(it=>{
    const locked=it.level>state.level, flash=flashSet.has(it.name)?" flash":"", read=state.read.has(it.name)?" read":"";
    const tag=locked
      ?'<td class="tag">'+LOCK+'<span class="grant">grant at '+it.level+'</span> <button class="readbtn" data-read="'+it.name+'">read</button></td>'
      :'<td class="tag"><span class="tagtext">in force</span> <button class="readbtn" data-read="'+it.name+'">read</button></td>';
    return '<tr class="row'+(locked?" locked":"")+flash+read+'"><td class="n">'+it.name+'</td><td class="d2">'+fillTokens(it.note,d)+'</td>'+tag+'</tr>';
  }).join("");
}
function syncHex(){
  if(!state.filed.has("Hex")&&state.hex){state.hex=false;el("hex").checked=false;}
  el("hex").disabled=!state.filed.has("Hex");
}
function sortedArts(){
  let a=ARTS.slice();
  if(state.sort==="name")a.sort((x,y)=>x.name.localeCompare(y.name));
  else if(state.sort==="kind")a.sort((x,y)=>(KIND_ORDER[x.kind]-KIND_ORDER[y.kind])||(x.level-y.level));
  else a.sort((x,y)=>(x.level-y.level)||(KIND_ORDER[x.kind]-KIND_ORDER[y.kind]));
  return a;
}
function render(){
  const d=derive(state.level);
  document.body.dataset.theme=state.theme;
  document.body.classList.toggle("no-notes",!state.notes);
  syncHex();
  el("lvlNum").textContent=state.level;
  el("lvlRange").value=state.level;
  el("lvlJump").value=MILESTONES.includes(state.level)?String(state.level):"";
  el("lvlDown").disabled=state.level<=1;
  el("lvlUp").disabled=state.level>=20;
  el("theme").value=state.theme; el("sort").value=state.sort; el("notes").checked=state.notes; el("ac").value=state.ac;
  el("classLine").textContent="Warlock, level "+state.level+" — patron: the Void itself (Great Old One)";
  el("hpLine").textContent=d.hp+" hit points · armour class 12";
  el("pbLine").textContent="+"+d.pb;
  el("atkLine").textContent="d20 + "+d.atk;
  el("dcLine").textContent=String(d.dc);
  el("slotLine").textContent=d.slots[0]+" × level-"+d.slots[1]+" slot"+(d.slots[0]>1?"s":"")+", short rest"+(d.arc?" · one arcanum of "+d.arc+"th, long rest":"");
  el("concLine").textContent=state.hex?"hex maintained · +1d6 per hit":"none";
  const fs=filedOf(isLeveled).length, fc=filedOf(isCantrip).length, bs=spellBudget(state.level), bc=canBudget(state.level);
  el("mSpellNum").textContent=fs+" / "+bs; el("mCanNum").textContent=fc+" / "+bc;
  el("mSpellFill").style.width=Math.min(100,fs/bs*100)+"%"; el("mCanFill").style.width=Math.min(100,fc/bc*100)+"%";
  el("mSpellNum").parentElement.classList.toggle("full",fs>=bs);
  el("mCanNum").parentElement.classList.toggle("full",fc>=bc);
  el("budgetLine").textContent="filed "+fs+" of "+bs+" arts · "+fc+" of "+bc+" cantrips · bloodline & pact gifts exempt · strike one to file another";
  el("readLine").textContent="codex read "+state.read.size+" / "+TOTAL+" entries";
  el("undo").disabled=!snapshot;

  const cur=unlockedNames(state.level);
  const flashSet=new Set(prevUnlocked?[...cur].filter(n=>!prevUnlocked.has(n)):[]);
  prevUnlocked=cur;

  const abilities=[["STR",8,"carrying, forcing, athletics"],["DEX",14,"dodging, initiative, stealth +4"],["CON",13,"enduring, resisting poison"],["INT",10,"recall, investigation"],["WIS",12,"noticing, reading intent"],["CHA",d.cha,"spells, lies, threats — primary instrument"]];
  el("abilities").innerHTML=abilities.map(a=>'<tr class="row"><td class="n">'+a[0]+" "+a[1]+'</td><td class="n">'+(mod(a[1])>=0?"+":"")+mod(a[1])+'</td><td class="d helper">'+a[2]+"</td></tr>").join("");
  el("condition").innerHTML=tableRows(CONDITION,d,flashSet);
  el("invocations").innerHTML=tableRows(INVOCATIONS,d,flashSet);
  el("features").innerHTML=tableRows(FEATURES,d,flashSet);

  const q=state.query.trim().toLowerCase();
  let shown=0;
  el("arts").innerHTML=sortedArts().map(it=>{
    const locked=it.level>state.level, filed=state.filed.has(it.name);
    const flash=flashSet.has(it.name)?" flash":"", read=state.read.has(it.name)?" read":"";
    const match=!q||(it.name+" "+it.note+" "+it.plain).toLowerCase().includes(q);
    if(match)shown++;
    let right,cls="row"+(match?"":" nomatch");
    if(locked){cls+=" locked";right='<span class="tag">'+LOCK+'<span class="grant">grant at '+it.level+'</span></span>';}
    else if(isGift(it)){right='<span class="tag"><span class="tagtext">'+it.kind+' · gift</span></span>';}
    else{if(filed)cls+=" filed";
      right='<span class="tag"><button class="filebtn'+(filed?" on":"")+'" data-file="'+it.name+'" aria-pressed="'+filed+'" aria-label="'+(filed?"Strike ":"File ")+it.name+'">'+(filed?"on file":"file")+'</button></span>';}
    return '<li class="'+cls+flash+read+'" data-name="'+it.name+'"><button class="readbody" data-read="'+it.name+'"><b>'+it.name+'</b> <span class="d">'+fillTokens(it.note,d)+'</span></button>'+right+'</li>';
  }).join("");
  if(q&&shown===0)el("arts").innerHTML='<li class="row nomatch-off" style="display:block;color:var(--faint);font:13px \'IBM Plex Mono\',monospace">no entry matches “'+state.query+'”.</li>';

  const nextLevel=Math.min(...ARTS.filter(a=>a.level>state.level).map(a=>a.level));
  el("later").textContent=isFinite(nextLevel)?"Next grant at level "+nextLevel+": "+ARTS.filter(a=>a.level===nextLevel).map(a=>a.name.toLowerCase()).join(", ")+".":"All arts on file are granted.";
  el("rolls").innerHTML=
    '<tr class="row"><td class="n">to hit with a spell</td><td>d20 + '+d.atk+" against the target's armour class</td></tr>"+
    '<tr class="row"><td class="n">to resist subject\'s spells</td><td>target rolls against '+d.dc+"</td></tr>"+
    '<tr class="row"><td class="n">to sneak</td><td>d20 + 4 against the observer\'s notice</td></tr>'+
    '<tr class="row"><td class="n">to notice</td><td>d20 + 1</td></tr>';
  if(flashTimer)clearTimeout(flashTimer);
  if(flashSet.size){flashTimer=setTimeout(()=>{document.querySelectorAll(".flash").forEach(n=>n.classList.remove("flash"));flashTimer=null;},700);}
  if(drawerName)renderDrawer();
}
function denyRow(name,msg){
  el("log").textContent=msg;
  const row=[...document.querySelectorAll("#arts .row")].find(r=>r.dataset.name===name);
  if(row){row.classList.add("deny");setTimeout(()=>row.classList.remove("deny"),600);}
}
function toggleFile(name){
  const it=findArt(name); if(!it)return;
  if(it.level>state.level){denyRow(name,"Request denied: "+name+" is veiled until level "+it.level+".");return;}
  if(isGift(it)){el("log").textContent="Bloodline and pact gifts cannot be struck from file.";return;}
  if(state.filed.has(name)){
    state.filed.delete(name); syncHex();
    el("log").textContent="Struck from file: "+name+(name==="Hex"?". Concentration released.":".");
  }else{
    const can=isCantrip(it), budget=can?canBudget(state.level):spellBudget(state.level);
    if(filedOf(can?isCantrip:isLeveled).length>=budget){
      denyRow(name,"Request denied: the bureau permits only "+budget+(can?" cantrips":" arts")+" at level "+state.level+". Strike one first.");return;
    }
    state.filed.add(name); el("log").textContent="Filed: "+name+".";
  }
  save(); render();
}
function pruneToBudget(pred,budget,struck){
  let sel=filedOf(pred);
  while(sel.length>budget){
    sel.sort((a,b)=>(b.level-a.level)||(ARTS.indexOf(b)-ARTS.indexOf(a)));
    const v=sel.shift(); state.filed.delete(v.name); struck.push(v.name);
  }
}
function setLevel(n){
  const next=Math.max(1,Math.min(20,Math.round(n)));
  if(next===state.level)return;
  const up=next>state.level;
  const before=unlockedNames(state.level), after=unlockedNames(next);
  const gained=[...after].filter(x=>!before.has(x)), veiled=[...before].filter(x=>!after.has(x));
  const struck=[];
  [...state.filed].forEach(name=>{const it=findArt(name);if(it&&it.level>next){state.filed.delete(name);struck.push(name);}});
  if(struck.length)snapshot={filed:[...state.filed],label:"level change"};
  pruneToBudget(isLeveled,spellBudget(next),struck);
  pruneToBudget(isCantrip,canBudget(next),struck);
  state.level=next; syncHex(); save(); render();
  let msg=up?"Amended to level "+next+".":"Reduced to level "+next+".";
  if(up&&gained.length)msg+=" Granted: "+gained.join(", ")+".";
  if(!up&&veiled.length)msg+=" Veiled: "+veiled.join(", ")+".";
  if(struck.length)msg+=" Struck from file: "+struck.join(", ")+".";
  el("log").textContent=msg;
}
function autoFile(){
  snapshot={filed:[...state.filed],label:"auto-file"};
  state.filed.clear();
  PREF_CAN.forEach(n=>{const it=findArt(n);if(it&&it.level<=state.level&&filedOf(isCantrip).length<canBudget(state.level))state.filed.add(n);});
  PREF_SPELL.forEach(n=>{const it=findArt(n);if(it&&it.level<=state.level&&filedOf(isLeveled).length<spellBudget(state.level))state.filed.add(n);});
  syncHex(); save(); render();
  el("log").textContent="Bureau auto-filed "+filedOf(isLeveled).length+" arts and "+filedOf(isCantrip).length+" cantrips by standing preference.";
}
function strikeAll(){
  snapshot={filed:[...state.filed],label:"strike all"};
  state.filed.clear(); syncHex(); save(); render();
  el("log").textContent="All elective arts struck. Bloodline and pact gifts remain. Undo available.";
}
function undo(){
  if(!snapshot)return;
  state.filed=new Set(snapshot.filed); syncHex();
  const label=snapshot.label; snapshot=null; save(); render();
  el("log").textContent="Filing restored from before "+label+".";
}
function setRoll(text,tone){const o=el("rollOut");o.textContent=text;o.className="rollout mono"+(tone?" "+tone:"");}
function rollAttack(){
  const d=derive(state.level), eb=state.filed.has("Eldritch blast");
  const name=eb?"Eldritch blast":"Chill touch", beams=eb?d.beams:1;
  const face=d20(), total=face+d.atk, crit=face===20, fumble=face===1;
  const hit=!fumble&&(crit||total>=state.ac);
  let text=name+" · d20 "+face+" + "+d.atk+" = "+total+" vs AC "+state.ac+" — "+(crit?"critical strike.":fumble?"the void misfires.":hit?"struck.":"missed.");
  if(hit){
    const dice=d.tier*(crit?2:1); let dmg=rollDice(dice,10), hexPart="";
    if(state.hex){const hd=rollDice(crit?2:1,6);dmg+=hd;hexPart=" + "+hd+" hex";}
    text+=" Damage "+dmg+" ("+dice+"d10 "+(eb?"force":"necrotic")+hexPart+") · beam 1 of "+beams+(eb?".":" · healing denied.");
  }
  setRoll(text,hit?"ok":"bad");
}
function rollStealth(){const f=d20(),t=f+4,ok=t>=12;setRoll("d20 "+f+" + 4 = "+t+" vs notice 12 — "+(ok?"unseen.":"noticed."),ok?"ok":"bad");}
function rollNotice(){const f=d20(),t=f+1,ok=t>=12;setRoll("d20 "+f+" + 1 = "+t+" vs 12 — "+(ok?"the detail is caught.":"nothing stirs."),ok?"ok":"bad");}
function summary(){
  const d=derive(state.level);
  const gifts=ARTS.filter(a=>isGift(a)&&a.level<=state.level).map(a=>a.name);
  const veiled=ARTS.filter(a=>a.level>state.level).map(a=>a.name+" (at "+a.level+")");
  return ["Registry of the Touched — Entry № 13 — Nihira Vane, the Unwritten",
    "Level "+state.level+" warlock (Great Old One) · chthonic tiefling, recorded voidtouched",
    "HP "+d.hp+" · AC 12 · proficiency +"+d.pb+" · spell attack d20+"+d.atk+" · save DC "+d.dc,
    "Slots: "+d.slots[0]+" × level "+d.slots[1]+(d.arc?" · arcanum "+d.arc+"th":""),
    "Filed cantrips: "+(filedOf(isCantrip).map(a=>a.name).join(", ")||"none"),
    "Filed arts: "+(filedOf(isLeveled).map(a=>a.name).join(", ")||"none"),
    "Gifts: "+(gifts.join(", ")||"none"),
    "Veiled: "+(veiled.join(", ")||"none")].join("\n");
}
function fallbackCopy(text){
  const ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy");}catch(e){ok=false;}
  document.body.removeChild(ta);return ok;
}
function copyEntry(){
  const text=summary();
  const done=()=>{el("log").textContent="Entry copied to the clipboard. One copy missing, as usual.";};
  const fail=()=>{el("log").textContent="Copy refused by the bureau; select the text by hand.";};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(()=>{fallbackCopy(text)?done():fail();});}
  else{fallbackCopy(text)?done():fail();}
}
function resetEntry(){
  try{localStorage.removeItem(STORE);}catch(e){}
  state.level=1;state.theme="day";state.sort="level";state.notes=true;state.hex=false;state.ac=13;state.query="";
  state.filed=new Set(DEFAULT_FILED);state.read=new Set();snapshot=null;prevUnlocked=null;
  el("search").value="";el("hex").checked=false;
  closeDrawer(); render(); setRoll("No rolls filed.","");
  el("log").textContent="Entry reset to first filing, level 1.";
}

function orderNames(){return sortedArts().map(a=>a.name).concat(INVOCATIONS.map(a=>a.name),FEATURES.map(a=>a.name),CONDITION.map(a=>a.name));}
function openDrawer(name,trigger){
  const it=findArt(name); if(!it)return;
  drawerName=name; lastFocus=trigger||null; openTerm=null;
  state.read.add(name); save();
  render();
  el("scrim").classList.add("open"); el("drawer").classList.add("open");
  const c=el("drawer").querySelector("[data-close]"); if(c)c.focus();
}
function closeDrawer(){
  drawerName=null;
  el("scrim").classList.remove("open"); el("drawer").classList.remove("open");
  if(lastFocus&&document.contains(lastFocus))lastFocus.focus();
  lastFocus=null;
}
function stepsFor(it,d){
  if(it.roll==="attack"){
    return '<ol class="steps"><li>Roll a d20 and add '+d.atk+' (proficiency + Charisma).</li><li>Compare to the target\'s armour class; meet or beat it to hit. A natural 20 crits and doubles the dice.</li><li>On a hit, roll the damage below.</li></ol>'+
      (it.dice?'<p class="dmg">damage at level '+state.level+': '+fillTokens(it.dice,d)+' '+it.dtype+'</p>':'');
  }
  if(it.roll&&it.roll.indexOf("save:")===0){
    const ab=it.roll.slice(5);
    return '<ol class="steps"><li>The target rolls d20 + its '+ab+' saving throw.</li><li>It must meet or beat your difficulty of '+d.dc+'.</li><li>On a failure the effect below lands (damage is usually halved on a success).</li></ol>'+
      (it.dice?'<p class="dmg">on a fail at level '+state.level+': '+fillTokens(it.dice,d)+' '+it.dtype+'</p>':'');
  }
  if(it.roll==="special"){
    return '<ol class="steps"><li>Use your reaction when you see a spell cast within 60 ft.</li><li>3rd level or lower: it fails automatically.</li><li>Higher: roll d20 + '+d.chaMod+' against 10 + the spell\'s level.</li></ol>';
  }
  return '<p>No roll to land — describe it and it happens. '+ (it.extra?fillTokens(it.extra,d):"") +'</p>';
}
function renderDrawer(){
  const it=findArt(drawerName); if(!it){closeDrawer();return;}
  const d=derive(state.level);
  const locked=it.level>state.level, filed=state.filed.has(it.name), gift=isGift(it);
  const status=locked?'<span class="dstatus veiled">veiled · grant at '+it.level+'</span>':gift?'<span class="dstatus gift">'+it.kind+' · gift</span>':filed?'<span class="dstatus">on file</span>':'<span class="dstatus gift">available</span>';
  const order=orderNames(), idx=order.indexOf(it.name);
  const prev=order[(idx-1+order.length)%order.length], next=order[(idx+1)%order.length];
  let fileBtn="";
  if(!locked&&!gift){
    fileBtn='<button class="filebtn'+(filed?" on":"")+'" data-file="'+it.name+'" aria-pressed="'+filed+'">'+(filed?"strike from file":"file this art")+'</button>';
  }
  const chips=(it.terms||[]).map(k=>'<button class="chip'+(openTerm===k?" on":"")+'" data-term="'+k+'">'+G[k].t+'</button>').join("");
  const def=openTerm?'<div class="defbox"><b>'+G[openTerm].t+'.</b> '+G[openTerm].d+'</div>':"";
  el("drawerBody").innerHTML=
    '<p class="dkind">'+it.kind+' · granted at level '+it.level+status+'</p>'+
    '<h2>'+it.name+'</h2>'+
    '<h4>In plain words</h4><p>'+it.plain+'</p>'+
    '<h4>How it is worked</h4><p>'+fillTokens(it.use,d)+'</p>'+
    '<h4>The roll, step by step</h4>'+stepsFor(it,d)+
    (it.extra&&it.roll!=="none"?'<p style="margin-top:6px;color:var(--faint);font-size:14px">'+fillTokens(it.extra,d)+'</p>':"")+
    '<h4>Clerk\'s counsel</h4><p>'+it.tip+'</p>'+
    (chips?'<h4>Terms in this entry</h4><div class="chips">'+chips+'</div>'+def:"")+
    '<div class="dnav"><button class="act" data-nav="'+prev+'">← '+prev+'</button><button class="act" data-nav="'+next+'">'+next+' →</button>'+fileBtn+'<button class="act" data-close="1">Close</button></div>';
}

function init(){
  load();
  el("lvlDown").addEventListener("click",()=>setLevel(state.level-1));
  el("lvlUp").addEventListener("click",()=>setLevel(state.level+1));
  el("lvlRange").addEventListener("input",e=>setLevel(+e.target.value));
  el("lvlJump").addEventListener("change",e=>{if(e.target.value)setLevel(+e.target.value);});
  el("theme").addEventListener("change",e=>{state.theme=e.target.value;save();render();el("log").textContent="Ledger ink changed to "+(state.theme==="day"?"day ledger.":"night archive.");});
  el("sort").addEventListener("change",e=>{state.sort=e.target.value;save();render();});
  el("search").addEventListener("input",e=>{state.query=e.target.value;render();});
  el("notes").addEventListener("change",e=>{state.notes=e.target.checked;save();render();});
  el("hex").addEventListener("change",e=>{state.hex=e.target.checked&&state.filed.has("Hex");e.target.checked=state.hex;render();el("log").textContent=state.hex?"Hex maintained. Concentration held; +1d6 per hit.":"Hex released. Concentration free.";});
  el("ac").addEventListener("input",e=>{const v=parseInt(e.target.value,10);state.ac=isNaN(v)?13:Math.max(1,Math.min(30,v));save();});
  el("auto").addEventListener("click",autoFile);
  el("strike").addEventListener("click",strikeAll);
  el("undo").addEventListener("click",undo);
  el("rollAtk").addEventListener("click",rollAttack);
  el("rollStealth").addEventListener("click",rollStealth);
  el("rollNotice").addEventListener("click",rollNotice);
  el("manualBtn").addEventListener("click",()=>{el("manual").scrollIntoView({behavior:"smooth",block:"start"});});
  el("reset").addEventListener("click",resetEntry);
  el("copy").addEventListener("click",copyEntry);
  el("print").addEventListener("click",()=>window.print());
  el("scrim").addEventListener("click",closeDrawer);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&drawerName)closeDrawer();});
  document.addEventListener("click",e=>{
    const rd=e.target.closest("[data-read]"); if(rd){openDrawer(rd.getAttribute("data-read"),rd);return;}
    const fb=e.target.closest("[data-file]"); if(fb){toggleFile(fb.getAttribute("data-file"));return;}
    const nv=e.target.closest("[data-nav]"); if(nv){openDrawer(nv.getAttribute("data-nav"),lastFocus);return;}
    const tm=e.target.closest("[data-term]"); if(tm){const k=tm.getAttribute("data-term");openTerm=openTerm===k?null:k;renderDrawer();return;}
    const cl=e.target.closest("[data-close]"); if(cl){closeDrawer();return;}
  });
  render();
}
init();