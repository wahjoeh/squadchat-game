// Validates every episode in js/chapters/ — run:  node tools/check-chapters.js
//
// Episode schema (see js/chapters/ep01-mpls.js for a full example):
//   id, ch (1-3), n, icon, color, title, titleId, focus, focusId, intro, introId, cast[], vocab{word:{d,id,ex}}
//   chat: { name, icon, members[] }  or  { name, dm: castId }
//   script[]: beats, each one of
//     { m: castId|'me'|'sys', t, tr }  · { m, sticker } · { m, photo, cap } · { m, vn, tr } · { go: chatDesc } · { notif: castId, t }
//     { task: 'pick',    to, q, qTr, opts[] }
//     { task: 'respond', from, t, tTr, q, qTr, ctx, ctxId, opts[] }
//     { task: 'tiles',   to, q, qTr, answer, extra[], why }
//     { task: 'swipe',   q, tr, left, right, cards[{ t, go: 'L'|'R', why }] }
//     { task: 'voice',   from, vn, tr, q, qTr, opts[] }
//     { task: 'type',    to, q, qTr, want: 'suggest'|'offer'|'either', topic[], model, starters[] }
//     { task: 'chaos',   q, tr, timer, msgs[{ from, t, tr, opts[] }] }
//   opts[]: { t, s: 0|1|2, why, re?, g? }  — exactly one s:2, every option has a why
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, window: {}, document: {}, navigator: {}, localStorage: { getItem: () => null, setItem() {} } };
vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js'); run('js/data.js'); run('js/checker.js');
vm.runInContext('this.EPISODES = EPISODES; this.CAST = CAST; this.GLOSSARY = GLOSSARY; this.STORIES = STORIES; this.HOTLINE = HOTLINE; this.MECH = MECH; this.SKILLS = SKILLS; this.checkMessage = checkMessage;', ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let errors = 0, warns = 0;
const err = (id, msg) => { errors++; console.log(`✗ ${id}: ${msg}`); };
const warn = (id, msg) => { warns++; console.log(`! ${id}: ${msg}`); };
const need = (id, o, keys, where) => keys.forEach((k) => { if (o == null || o[k] == null || o[k] === '') err(id, `missing ${where}.${k}`); });

// every chapter file must be linked in index.html and register exactly one episode
const files = fs.readdirSync(path.join(root, 'js/chapters')).filter((f) => f.endsWith('.js')).sort();
const fileOf = {};
files.forEach((f) => {
  const before = ctx.EPISODES.length;
  run('js/chapters/' + f);
  if (ctx.EPISODES.length !== before + 1) err(f, 'should register exactly one episode');
  else fileOf[ctx.EPISODES[ctx.EPISODES.length - 1].id] = f;
  if (!html.includes(`js/chapters/${f}?v=`)) err(f, `index.html has no <script src="js/chapters/${f}?v=…">`);
});
// every script in index.html must exist
[...html.matchAll(/src="([^"?]+)\?v=\d+"/g)].forEach((m) => { if (!fs.existsSync(path.join(root, m[1]))) err('index.html', `missing file ${m[1]}`); });
[...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="((?:js\/|style)[^"]+)"/g)].forEach((m) => { if (!/\?v=\d+/.test(m[1])) err('index.html', `${m[1]} has no ?v= cache-buster`); });

const ids = new Set();
const textOK = (s) => typeof s === 'string' && s.trim().length > 0;
function vocabCheck(id, ep, text) {
  [...String(text || '').matchAll(/\[\[([^\]]+)\]\]/g)].forEach((m) => {
    const key = (m[1].includes('|') ? m[1].split('|')[1] : m[1]).trim().toLowerCase();
    if (!(ep && ep.vocab && ep.vocab[key]) && !ctx.GLOSSARY[key]) err(id, `vocab [[${m[1]}]] has no entry in vocab or GLOSSARY`);
  });
}
function optsCheck(id, opts, where, needRe) {
  if (!Array.isArray(opts) || opts.length < 2) { err(id, `${where}: needs at least 2 options`); return; }
  const best = opts.filter((o) => o.s === 2);
  if (best.length !== 1) err(id, `${where}: needs exactly one option with s:2 (found ${best.length})`);
  const seen = new Set();
  opts.forEach((o, i) => {
    if (![0, 1, 2].includes(o.s)) err(id, `${where} opt ${i}: s must be 0, 1 or 2`);
    if (!textOK(o.t)) err(id, `${where} opt ${i}: missing t`);
    if (!textOK(o.why)) err(id, `${where} opt ${i}: missing why (Indonesian explanation)`);
    if (seen.has(o.t)) err(id, `${where}: duplicate option "${o.t}"`); seen.add(o.t);
    if (needRe && o.s < 2 && !o.re) warn(id, `${where} opt ${i}: no custom reaction (re) — a generic one will be used`);
  });
}

ctx.EPISODES.forEach((ep) => {
  const id = ep.id || '(no id)';
  if (ids.has(id)) err(id, 'duplicate id'); ids.add(id);
  need(id, ep, ['ch', 'n', 'icon', 'color', 'title', 'titleId', 'focus', 'focusId', 'intro', 'introId', 'cast', 'chat', 'script', 'vocab'], 'episode');
  if (![1, 2, 3].includes(ep.ch)) err(id, 'ch must be 1, 2 or 3');
  if (fileOf[id] && !fileOf[id].startsWith(id)) warn(id, `file name ${fileOf[id]} should start with the id`);
  (ep.cast || []).forEach((c) => { if (!ctx.CAST[c]) err(id, `cast "${c}" is not in CAST`); });
  const chatCheck = (c, where) => {
    need(id, c, ['name'], where);
    if (c.dm) { if (!ctx.CAST[c.dm]) err(id, `${where}.dm "${c.dm}" is not in CAST`); }
    else if (!Array.isArray(c.members) || !c.members.length) err(id, `${where} needs dm or members[]`);
    else c.members.forEach((m) => { if (!ctx.CAST[m]) err(id, `${where} member "${m}" is not in CAST`); });
  };
  chatCheck(ep.chat, 'chat');
  Object.entries(ep.vocab || {}).forEach(([k, v]) => { need(id, v, ['d', 'id', 'ex'], `vocab["${k}"]`); if (k !== k.toLowerCase()) err(id, `vocab key "${k}" must be lower-case`); });
  vocabCheck(id, ep, ep.intro);
  const types = [];
  let run3 = { type: null, n: 0 };
  (ep.script || []).forEach((b, i) => {
    const w = `script[${i}]`;
    if (b.go) { chatCheck(b.go, w + '.go'); return; }
    if (b.notif) { if (!ctx.CAST[b.notif]) err(id, `${w}: notif "${b.notif}" not in CAST`); if (!textOK(b.t)) err(id, `${w}: notif needs t`); return; }
    if (!b.task) {
      if (b.m !== 'me' && b.m !== 'sys' && !ctx.CAST[b.m]) err(id, `${w}: speaker "${b.m}" is not in CAST`);
      if (!b.t && !b.sticker && !b.photo && !b.vn) err(id, `${w}: message needs t, sticker, photo or vn`);
      if (b.t && b.m !== 'me' && b.m !== 'sys' && !b.tr) warn(id, `${w}: message has no Indonesian tr`);
      vocabCheck(id, ep, b.t); vocabCheck(id, ep, b.cap);
      return;
    }
    const t = b, tw = `${w} (${t.task})`;
    if (!ctx.MECH[t.task]) { err(id, `${w}: unknown task "${t.task}"`); return; }
    if (t.skill && !ctx.SKILLS[t.skill]) err(id, `${tw}: unknown skill "${t.skill}"`);
    types.push(t.task);
    if (run3.type === t.task) run3.n++; else run3 = { type: t.task, n: 1 };
    if (run3.n > 3) err(id, `${tw}: more than 3 "${t.task}" tasks in a row`);
    if (t.task !== 'chaos' && t.task !== 'swipe' && t.task !== 'voice' && !textOK(t.q)) err(id, `${tw}: missing q`);
    vocabCheck(id, ep, t.q); vocabCheck(id, ep, t.t); vocabCheck(id, ep, t.ctx);
    switch (t.task) {
      case 'pick':
        if (!ctx.CAST[t.to]) err(id, `${tw}: to "${t.to}" not in CAST`);
        optsCheck(id, t.opts, tw, true); (t.opts || []).forEach((o) => vocabCheck(id, ep, o.t));
        break;
      case 'respond':
        if (!ctx.CAST[t.from]) err(id, `${tw}: from "${t.from}" not in CAST`);
        need(id, t, ['t', 'ctx', 'ctxId'], tw);
        optsCheck(id, t.opts, tw, true);
        break;
      case 'tiles': {
        need(id, t, ['answer', 'why'], tw);
        if (t.to && !ctx.CAST[t.to]) err(id, `${tw}: to "${t.to}" not in CAST`);
        const toks = String(t.answer).split(' ');
        if (toks.length < 4 || toks.length > 14) warn(id, `${tw}: answer has ${toks.length} tiles (4–14 is best)`);
        if (!/[.!?]$/.test(t.answer)) err(id, `${tw}: answer must end with . ! or ?`);
        (t.extra || []).forEach((x) => { if (toks.includes(x)) err(id, `${tw}: extra tile "${x}" is also in the answer`); });
        if (!(t.extra || []).length) warn(id, `${tw}: add distractor tiles in extra[]`);
        if (t.to) { const r = ctx.checkMessage(t.answer, { want: 'either', formal: ctx.CAST[t.to].formal, topic: [] }); r.checks.filter((c) => !c.ok && c.id !== 'topic').forEach((c) => warn(id, `${tw}: answer fails checker "${c.label}"`)); }
        break;
      }
      case 'swipe':
        need(id, t, ['q', 'left', 'right', 'cards'], tw);
        if (!t.cards || t.cards.length < 5) err(id, `${tw}: needs at least 5 cards`);
        (t.cards || []).forEach((c, k) => {
          if (!['L', 'R'].includes(c.go)) err(id, `${tw} card ${k}: go must be "L" or "R"`);
          if (!textOK(c.t) || !textOK(c.why)) err(id, `${tw} card ${k}: needs t and why`);
          vocabCheck(id, ep, c.t);
        });
        if (t.cards && (!t.cards.some((c) => c.go === 'L') || !t.cards.some((c) => c.go === 'R'))) err(id, `${tw}: needs cards for both sides`);
        break;
      case 'voice':
        need(id, t, ['from', 'vn', 'tr', 'q'], tw);
        if (!ctx.CAST[t.from]) err(id, `${tw}: from "${t.from}" not in CAST`);
        optsCheck(id, t.opts, tw, false);
        (t.opts || []).forEach((o) => vocabCheck(id, ep, o.t));
        break;
      case 'type': {
        need(id, t, ['to', 'want', 'topic', 'model'], tw);
        if (!ctx.CAST[t.to]) { err(id, `${tw}: to "${t.to}" not in CAST`); break; }
        if (!['suggest', 'offer', 'either'].includes(t.want)) err(id, `${tw}: want must be suggest, offer or either`);
        const spec = { want: t.want, formal: t.formal != null ? t.formal : ctx.CAST[t.to].formal, topic: t.topic };
        const r = ctx.checkMessage(t.model, spec);
        r.checks.filter((c) => !c.ok).forEach((c) => err(id, `${tw}: model "${t.model}" fails "${c.label}" — ${c.tip}`));
        if (!(t.starters || []).length) warn(id, `${tw}: add sentence starters`);
        break;
      }
      case 'chaos':
        if (!Array.isArray(t.msgs) || t.msgs.length < 2 || t.msgs.length > 4) err(id, `${tw}: needs 2–4 msgs`);
        (t.msgs || []).forEach((m, k) => {
          if (!ctx.CAST[m.from]) err(id, `${tw} msg ${k}: from "${m.from}" not in CAST`);
          if (!textOK(m.t) || !m.tr) err(id, `${tw} msg ${k}: needs t and tr`);
          optsCheck(id, m.opts, `${tw} msg ${k}`, true);
          (m.opts || []).forEach((o) => vocabCheck(id, ep, o.t));
        });
        break;
      default: break;
    }
  });
  const kinds = new Set(types);
  if (kinds.size < 3) err(id, `uses only ${kinds.size} mechanic types (need ≥ 3)`);
  if (types.length < 5) warn(id, `only ${types.length} tasks`);
});

// friend stories
Object.entries(ctx.STORIES).forEach(([f, list]) => {
  if (!ctx.CAST[f] || !ctx.CAST[f].friend) err('STORIES', `"${f}" is not a friend in CAST`);
  list.forEach((s, i) => {
    need(`story ${f}${i}`, s, ['at', 'title', 'titleId', 'lines'], 'story');
    s.lines.forEach((l) => { if (l.m !== 'me' && !ctx.CAST[l.m]) err(`story ${f}${i}`, `speaker "${l.m}" not in CAST`); vocabCheck(`story ${f}${i}`, null, l.t); });
  });
});
Object.keys(ctx.CAST).filter((k) => ctx.CAST[k].friend).forEach((f) => { if (!ctx.STORIES[f]) err('STORIES', `friend "${f}" has no stories`); });
// hotline deck
ctx.HOTLINE.forEach((h, i) => { need(`hotline[${i}]`, h, ['p', 'good', 'bad', 'why'], 'hotline'); if (h.good === h.bad) err(`hotline[${i}]`, 'good and bad are the same'); });
// chapters: at least 3 per chapter
[1, 2, 3].forEach((c) => { const n = ctx.EPISODES.filter((e) => e.ch === c).length; if (n < 3) warn('chapters', `chapter ${c} has only ${n} episodes`); });

console.log(`\n${ctx.EPISODES.length} episodes, ${ctx.EPISODES.reduce((n, e) => n + e.script.filter((b) => b.task).length, 0)} tasks checked: ${errors} error(s), ${warns} warning(s).`);
process.exit(errors ? 1 : 0);
