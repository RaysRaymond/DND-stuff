/* script.js — Registry of the Touched, amendments desk */
"use strict";

const ARTS = [
  { name: "Eldritch blast",   kind: "cantrip", level: 1,  note: "attack d20+{atk} · {beams} beam(s) × {tier}d10 force — “a void bolt”" },
  { name: "Mind sliver",      kind: "cantrip", level: 1,  note: "intelligence save {dc} · {tier}d6 psychic · their next save −1d4" },
  { name: "Mage hand",        kind: "cantrip", level: 1,  note: "a hand of condensed void · 30 ft · 10 lb" },
  { name: "Chill touch",      kind: "cantrip", level: 1,  note: "bloodline · attack d20+{atk} · {tier}d10 necrotic · healing denied" },
  { name: "Minor illusion",   kind: "cantrip", level: 4,  note: "a sound or an image of void · 1 minute" },
  { name: "Prestidigitation", kind: "cantrip", level: 10, note: "small void tricks · sensory marks" },
  { name: "Hex",              kind: "1st", level: 1,  note: "concentration · +1d6 necrotic per hit on one marked target" },
  { name: "Arms of Hadar",    kind: "1st", level: 1,  note: "strength save {dc} · 2d6 necrotic within 10 ft · reactions suppressed" },
  { name: "Armor of Agathys", kind: "1st", level: 2,  note: "5 temporary hit points · attackers take 5 cold while they last" },
  { name: "Darkness",         kind: "2nd", level: 3,  note: "concentration · a 15 ft sphere of void-black · devil's sight pierces it" },
  { name: "Misty step",       kind: "2nd", level: 3,  note: "bonus action · step through a fold of void · 30 ft" },
  { name: "Mirror image",     kind: "2nd", level: 4,  note: "three void afterimages absorb strikes" },
  { name: "Counterspell",     kind: "3rd", level: 5,  note: "reaction · void one enemy casting as it happens (miasma, partial)" },
  { name: "Hunger of Hadar",  kind: "3rd", level: 5,  note: "concentration · an opened sphere of void: blackness, cold, tentacles" },
  { name: "Vampiric touch",   kind: "3rd", level: 5,  note: "concentration · 3d6 necrotic · half the harm returns as health" },
  { name: "Banishment",       kind: "4th", level: 7,  note: "charisma save {dc} · exile one creature into the quiet below" },
  { name: "Synaptic static",  kind: "5th", level: 9,  note: "intelligence save {dc} · 6d6 psychic burst · their rolls worsen" },
  { name: "Mental prison",    kind: "arcanum 6", level: 11, note: "a cocoon of void around one mind · 8d6 psychic if it struggles" },
  { name: "Finger of death",  kind: "arcanum 7", level: 13, note: "constitution save {dc} · 7d8+30 necrotic · the slain rise as husks" },
  { name: "Maddening darkness", kind: "arcanum 8", level: 15, note: "a 60 ft sphere of screaming void · 8d8 psychic per turn within" },
  { name: "Psychic scream",   kind: "arcanum 9", level: 17, note: "intelligence save {dc} · 14d6 psychic · the psyche gnawed bare" }
];

const INVOCATIONS = [
  { name: "Pact of the chain", level: 1,  note: "a void-wisp familiar; see through its eyes" },
  { name: "Agonizing blast",   level: 2,  note: "charisma added to each blast" },
  { name: "Devil's sight",     level: 2,  note: "see through your own darkness, 120 ft" },
  { name: "Repelling blast",   level: 5,  note: "each blast shoves 10 ft" },
  { name: "One with shadows",  level: 7,  note: "in dim light, become invisible at will" },
  { name: "Witch sight",       level: 15, note: "see through illusions and shapechangers, 30 ft" }
];

const FEATURES = [
  { name: "Pact magic",            level: 1,  note: "slots return on a short rest; the void refills quickly" },
  { name: "Necrotic resistance",   level: 1,  note: "bloodline: half damage from necrotic" },
  { name: "Magical cunning",       level: 2,  note: "once per long rest, an hour's ritual restores half your slots" },
  { name: "Psychic spells",        level: 3,  note: "patron: your warlock spells may deal psychic instead" },
  { name: "Awakened mind",         level: 3,  note: "speak mind-to-mind; the void answers" },
  { name: "Amendment of self",     level: 4,  note: "charisma 18 filed" },
  { name: "Clairvoyant combatant", level: 6,  note: "the patron reads your foe; their strikes against you falter" },
  { name: "Amendment of self",     level: 8,  note: "charisma 20 filed" },
  { name: "Eldritch hex",          level: 10, note: "patron: your hex deepens; the marked suffer further" },
  { name: "Feat: war caster",      level: 12, note: "concentration holds even when struck" },
  { name: "Create thrall",         level: 14, note: "patron: a mind touched becomes yours to command" },
  { name: "Feat: lucky",           level: 16, note: "three turns of fate per long rest" },
  { name: "Epic boon",             level: 19, note: "boon of fate filed: bend one roll per rest" },
  { name: "Eldritch master",       level: 20, note: "once per long rest, beg the patron: all slots return" }
];

const CONDITION = [
  { name: "Miasma",           level: 5, note: "nullification field denied at this rank; from 5th level one enemy casting may be voided per reaction (counterspell). full field remains filed under requests denied." },
  { name: "Leeching touch",   level: 1, note: "chill touch denies healing; from 5th level vampiric touch returns half the harm as health." },
  { name: "Critical affinity",level: 1, note: "standing rule: a critical strike doubles all damage dice. no further concession issued." },
  { name: "Frailty",          level: 1, note: "the −15% vitality of the home realm has no effect here. standing advisory: remain behind colleagues." },
  { name: "Gnawed psyche",    level: 3, note: "the patron speaks without sound (awakened mind). subject reports this is not a feature." }
];

const KIND_ORDER = { cantrip:0, bloodline:1, "1st":2, "2nd":3, "3rd":4, "4th":5, "5th":6, "arcanum 6":7, "arcanum 7":8, "arcanum 8":9, "arcanum 9":10 };
const MILESTONES = [1,3,5,7,9,11,13,15,17,20];

const state = { level:1, theme:"day", sort:"level", notes:true, hex:false, ac:13 };

const pb       = (l) => l >= 17 ? 6 : l >= 13 ? 5 : l >= 9 ? 4 : l >= 5 ? 3 : 2;
const chaScore = (l) => l >= 8 ? 20 : l >= 4 ? 18 : 16;
const mod      = (s) => Math.floor((s - 10) / 2);
const tier     = (l) => l >= 17 ? 4 : l >= 11 ? 3 : l >= 5 ? 2 : 1;
const slotsFor = (l) => l >= 17 ? [4,5] : l >= 11 ? [3,5] : l >= 9 ? [2,5] : l >= 7 ? [2,4] : l >= 5 ? [2,3] : l >= 3 ? [2,2] : l >= 2 ? [2,1] : [1,1];
const arcanum  = (l) => l >= 17 ? 9 : l >= 15 ? 8 : l >= 13 ? 7 : l >= 11 ? 6 : 0;

function derive(l){
  const p = pb(l), c = chaScore(l), m = mod(c), s = slotsFor(l);
  return { pb:p, cha:c, chaMod:m, atk:p + m, dc:8 + p + m, hp:9 + 6 * (l - 1), slots:s, beams:tier(l), tier:tier(l), arc:arcanum(l) };
}

const el = (id) => document.getElementById(id);
const d20 = () => 1 + Math.floor(Math.random() * 20);
const die = (n) => 1 + Math.floor(Math.random() * n);
const rollDice = (count, sides) => { let t = 0; for (let i = 0; i < count; i++) t += die(sides); return t; };

const LOCK = '<svg class="lock" role="img" aria-label="Locked"><use href="#ds-lock"></use></svg>';

function unlockedNames(l){
  const s = new Set();
  [ARTS, INVOCATIONS, FEATURES, CONDITION].forEach(list => list.forEach(it => { if (it.level <= l) s.add(it.name); }));
  return s;
}

let prevUnlocked = null;
let flashTimer = null;

function fillTokens(note, d){
  return note.replace("{atk}", d.atk).replace("{dc}", d.dc).replace("{tier}", d.tier).replace("{beams}", d.beams);
}

function tagCell(item, locked, flash){
  if (locked) return '<td class="tag">' + LOCK + '<span class="grant">grant at ' + item.level + "</span></td>";
  return '<td class="tag"><span class="tagtext">' + (item.kind || "in force") + "</span></td>";
}

function tableRows(list, d, flashSet){
  return list.map(it => {
    const locked = it.level > state.level;
    const flash = flashSet.has(it.name) ? " flash" : "";
    return '<tr class="row' + (locked ? " locked" : "") + flash + '"><td class="n">' + it.name +
           '</td><td class="d2">' + fillTokens(it.note, d) + "</td>" + tagCell(it, locked, flash) + "</tr>";
  }).join("");
}

function render(){
  const d = derive(state.level);
  document.body.dataset.theme = state.theme;
  document.body.classList.toggle("no-notes", !state.notes);

  el("lvlNum").textContent = state.level;
  el("lvlRange").value = state.level;
  el("lvlJump").value = MILESTONES.includes(state.level) ? String(state.level) : "";
  el("lvlDown").disabled = state.level <= 1;
  el("lvlUp").disabled = state.level >= 20;

  el("classLine").textContent = "Warlock, level " + state.level + " — patron: the Void itself (Great Old One)";
  el("hpLine").textContent = d.hp + " hit points · armour class 12";
  el("pbLine").textContent = "+" + d.pb;
  el("atkLine").textContent = "d20 + " + d.atk;
  el("dcLine").textContent = String(d.dc);
  el("slotLine").textContent = d.slots[0] + " × level-" + d.slots[1] + " slot" + (d.slots[0] > 1 ? "s" : "") + ", short rest" +
    (d.arc ? " · one arcanum of " + d.arc + "th, long rest" : "");
  el("concLine").textContent = state.hex ? "hex maintained · +1d6 per hit" : "none";

  const cur = unlockedNames(state.level);
  const flashSet = new Set(prevUnlocked ? [...cur].filter(n => !prevUnlocked.has(n)) : []);
  prevUnlocked = cur;

  const abilities = [
    ["STR", 8, "carrying, forcing, athletics"],
    ["DEX", 14, "dodging, initiative, stealth +4"],
    ["CON", 13, "enduring, resisting poison"],
    ["INT", 10, "recall, investigation"],
    ["WIS", 12, "noticing, reading intent"],
    ["CHA", d.cha, "spells, lies, threats — primary instrument"]
  ];
  el("abilities").innerHTML = abilities.map(a =>
    '<tr class="row"><td class="n">' + a[0] + " " + a[1] + '</td><td class="n">' + (mod(a[1]) >= 0 ? "+" : "") + mod(a[1]) +
    '</td><td class="d helper">' + a[2] + "</td></tr>").join("");

  el("condition").innerHTML = tableRows(CONDITION, d, flashSet);
  el("invocations").innerHTML = tableRows(INVOCATIONS, d, flashSet);
  el("features").innerHTML = tableRows(FEATURES, d, flashSet);

  let arts = ARTS.slice();
  if (state.sort === "name") arts.sort((a, b) => a.name.localeCompare(b.name));
  else if (state.sort === "kind") arts.sort((a, b) => (KIND_ORDER[a.kind] - KIND_ORDER[b.kind]) || (a.level - b.level));
  else arts.sort((a, b) => (a.level - b.level) || (KIND_ORDER[a.kind] - KIND_ORDER[b.kind]));

  el("arts").innerHTML = arts.map(it => {
    const locked = it.level > state.level;
    const flash = flashSet.has(it.name) ? " flash" : "";
    const right = locked
      ? '<span class="tag">' + LOCK + '<span class="grant">grant at ' + it.level + "</span></span>"
      : '<span class="tag"><span class="tagtext">' + it.kind + "</span></span>";
    return '<li class="row' + (locked ? " locked" : "") + flash + '"><div class="artbody"><b>' + it.name +
           '</b> <span class="d">' + fillTokens(it.note, d) + "</span></div>" + right + "</li>";
  }).join("");

  const nextLevel = Math.min(...ARTS.filter(a => a.level > state.level).map(a => a.level));
  el("later").textContent = isFinite(nextLevel)
    ? "Next grant at level " + nextLevel + ": " + ARTS.filter(a => a.level === nextLevel).map(a => a.name.toLowerCase()).join(", ") + "."
    : "All arts on file are granted.";

  el("rolls").innerHTML =
    '<tr class="row"><td class="n">to hit with a spell</td><td>d20 + ' + d.atk + " against the target's armour class</td></tr>" +
    '<tr class="row"><td class="n">to resist subject\'s spells</td><td>target rolls against ' + d.dc + "</td></tr>" +
    '<tr class="row"><td class="n">to sneak</td><td>d20 + 4 against the observer\'s notice</td></tr>' +
    '<tr class="row"><td class="n">to notice</td><td>d20 + 1</td></tr>';

  if (flashTimer) clearTimeout(flashTimer);
  if (flashSet.size){
    flashTimer = setTimeout(() => {
      document.querySelectorAll(".flash").forEach(n => n.classList.remove("flash"));
      flashTimer = null;
    }, 700);
  }
}

function setLevel(n){
  const next = Math.max(1, Math.min(20, Math.round(n)));
  if (next === state.level) return;
  const before = unlockedNames(state.level);
  const after = unlockedNames(next);
  const gained = [...after].filter(x => !before.has(x));
  const veiled = [...before].filter(x => !after.has(x));
  state.level = next;
  render();
  el("log").textContent = next > state.level || gained.length
    ? "Amended to level " + next + (gained.length ? ". Granted: " + gained.join(", ") + "." : ". Nothing new granted.")
    : "Reduced to level " + next + (veiled.length ? ". Veiled: " + veiled.join(", ") + "." : ".");
}

function setRoll(text, tone){
  const out = el("rollOut");
  out.textContent = text;
  out.className = "rollout mono" + (tone ? " " + tone : "");
}

function rollAttack(){
  const d = derive(state.level);
  const face = d20();
  const total = face + d.atk;
  const crit = face === 20, fumble = face === 1;
  const hit = !fumble && (crit || total >= state.ac);
  let text = "d20 " + face + " + " + d.atk + " = " + total + " vs AC " + state.ac + " — " +
             (crit ? "critical strike." : fumble ? "the void misfires." : hit ? "struck." : "missed.");
  if (hit){
    const dice = d.tier * (crit ? 2 : 1);
    let dmg = rollDice(dice, 10);
    let hexPart = "";
    if (state.hex){
      const hd = rollDice(crit ? 2 : 1, 6);
      dmg += hd;
      hexPart = " + " + hd + " hex";
    }
    text += " Damage " + dmg + " (" + dice + "d10" + hexPart + ") · beam 1 of " + d.beams + ".";
  }
  setRoll(text, hit ? "ok" : "bad");
}

function rollStealth(){
  const face = d20(), total = face + 4;
  const ok = total >= 12;
  setRoll("d20 " + face + " + 4 = " + total + " vs notice 12 — " + (ok ? "unseen." : "noticed."), ok ? "ok" : "bad");
}

function rollNotice(){
  const face = d20(), total = face + 1;
  const ok = total >= 12;
  setRoll("d20 " + face + " + 1 = " + total + " vs 12 — " + (ok ? "the detail is caught." : "nothing stirs."), ok ? "ok" : "bad");
}

function summary(){
  const d = derive(state.level);
  const lines = [
    "Registry of the Touched — Entry № 13 — Nihira Vane, the Unwritten",
    "Level " + state.level + " warlock (Great Old One) · chthonic tiefling, recorded voidtouched",
    "HP " + d.hp + " · AC 12 · proficiency +" + d.pb + " · spell attack d20+" + d.atk + " · save DC " + d.dc,
    "Slots: " + d.slots[0] + " × level " + d.slots[1] + (d.arc ? " · arcanum " + d.arc + "th" : ""),
    "Granted arts: " + ARTS.filter(a => a.level <= state.level).map(a => a.name).join(", "),
    "Veiled arts: " + (ARTS.filter(a => a.level > state.level).map(a => a.name + " (at " + a.level + ")").join(", ") || "none")
  ];
  return lines.join("\n");
}

function copyEntry(){
  const text = summary();
  const done = () => { el("log").textContent = "Entry copied to the clipboard. One copy missing, as usual."; };
  const fail = () => { el("log").textContent = "Copy refused by the bureau; select the text by hand."; };
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text) ? done() : fail());
  } else {
    fallbackCopy(text) ? done() : fail();
  }
}

function fallbackCopy(text){
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

function resetEntry(){
  state.level = 1; state.theme = "day"; state.sort = "level"; state.notes = true; state.hex = false; state.ac = 13;
  el("theme").value = "day";
  el("sort").value = "level";
  el("notes").checked = true;
  el("hex").checked = false;
  el("ac").value = 13;
  prevUnlocked = null;
  render();
  setRoll("No rolls filed.", "");
  el("log").textContent = "Entry reset to first filing, level 1.";
}

function init(){
  el("lvlDown").addEventListener("click", () => setLevel(state.level - 1));
  el("lvlUp").addEventListener("click", () => setLevel(state.level + 1));
  el("lvlRange").addEventListener("input", (e) => setLevel(+e.target.value));
  el("lvlJump").addEventListener("change", (e) => { if (e.target.value) setLevel(+e.target.value); });
  el("theme").addEventListener("change", (e) => { state.theme = e.target.value; render(); el("log").textContent = "Ledger ink changed to " + (state.theme === "day" ? "day ledger." : "night archive."); });
  el("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  el("notes").addEventListener("change", (e) => { state.notes = e.target.checked; render(); });
  el("hex").addEventListener("change", (e) => {
    state.hex = e.target.checked;
    render();
    el("log").textContent = state.hex ? "Hex maintained. Concentration held; +1d6 per hit." : "Hex released. Concentration free.";
  });
  el("ac").addEventListener("input", (e) => {
    const v = parseInt(e.target.value, 10);
    state.ac = isNaN(v) ? 13 : Math.max(1, Math.min(30, v));
  });
  el("rollAtk").addEventListener("click", rollAttack);
  el("rollStealth").addEventListener("click", rollStealth);
  el("rollNotice").addEventListener("click", rollNotice);
  el("reset").addEventListener("click", resetEntry);
  el("copy").addEventListener("click", copyEntry);
  el("print").addEventListener("click", () => window.print());
  render();
}

if (typeof document !== "undefined") init();
if (typeof module !== "undefined" && module.exports){
  module.exports = { ARTS, INVOCATIONS, FEATURES, CONDITION, derive, pb, chaScore, slotsFor, unlockedNames };
}