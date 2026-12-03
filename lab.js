/* Flowgorithm Lab – a small Flowgorithm-style flowchart editor and interpreter for the Year 9 booklet */
window.LabFactory = function (api) {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const LAB = api.LAB;
const TYPES = ['Integer', 'Real', 'String', 'Boolean'];

/* ================= expression language ================= */
class LabError extends Error {}
const KW = {and: 'and', or: 'or', not: 'not', mod: 'mod', div: 'div', true: 'true', false: 'false'};
function tokenize(src) {
  const t = [], s = String(src).replace(/[−–]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(s[i + 1] || ''))) {
      let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const raw = s.slice(i, j); if (!/^\d*\.?\d+$|^\d+\.$/.test(raw)) throw new LabError(`“${raw}” is not a valid number.`);
      t.push({k: 'num', v: parseFloat(raw), real: raw.includes('.')}); i = j; continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1; while (j < s.length && s[j] !== c) j++;
      if (j >= s.length) throw new LabError('A piece of text is missing its closing quote mark.');
      t.push({k: 'str', v: s.slice(i + 1, j)}); i = j + 1; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i; while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++;
      const w = s.slice(i, j), lw = w.toLowerCase();
      if (KW[lw]) t.push({k: 'kw', v: lw}); else t.push({k: 'id', v: w});
      i = j; continue;
    }
    const two = s.slice(i, i + 2);
    if (['==', '!=', '<>', '<=', '>=', '&&', '||'].includes(two)) { t.push({k: 'op', v: two}); i += 2; continue; }
    const map = {'×': '*', '÷': '/', '≤': '<=', '≥': '>=', '≠': '!='};
    if (map[c]) { t.push({k: 'op', v: map[c]}); i++; continue; }
    if ('+-*/%^&!=<>()[],'.includes(c)) { t.push({k: 'op', v: c}); i++; continue; }
    throw new LabError(`I don’t understand the symbol “${c}”.`);
  }
  return t;
}
function parse(src) {
  if (!String(src).trim()) throw new LabError('This box is empty.');
  const t = tokenize(src); let p = 0;
  const peek = () => t[p], is = (k, v) => t[p] && t[p].k === k && (v === undefined || t[p].v === v);
  const isOp = (...vs) => t[p] && (t[p].k === 'op' || t[p].k === 'kw') && vs.includes(t[p].v);
  const need = (v) => { if (!isOp(v)) throw new LabError(`Expected “${v}”${t[p] ? ` near “${t[p].v}”` : ' at the end'}.`); p++; };
  function orE() { let l = andE(); while (isOp('or', '||')) { p++; l = {o: 'or', l, r: andE()}; } return l; }
  function andE() { let l = notE(); while (isOp('and', '&&')) { p++; l = {o: 'and', l, r: notE()}; } return l; }
  function notE() { if (isOp('not', '!')) { p++; return {o: 'not', a: notE()}; } return cmpE(); }
  function cmpE() { let l = catE(); if (isOp('=', '==', '!=', '<>', '<', '<=', '>', '>=')) { let o = t[p++].v; if (o === '=') o = '=='; if (o === '<>') o = '!='; l = {o, l, r: catE()}; } return l; }
  function catE() { let l = addE(); while (isOp('&')) { p++; l = {o: '&', l, r: addE()}; } return l; }
  function addE() { let l = mulE(); while (isOp('+', '-')) { const o = t[p++].v; l = {o, l, r: mulE()}; } return l; }
  function mulE() { let l = powE(); while (isOp('*', '/', '%', 'mod', 'div')) { let o = t[p++].v; if (o === 'mod') o = '%'; l = {o, l, r: powE()}; } return l; }
  function powE() { const b = unE(); if (isOp('^')) { p++; return {o: '^', l: b, r: powE()}; } return b; }
  function unE() { if (isOp('-')) { p++; return {o: 'neg', a: unE()}; } if (isOp('+')) { p++; return unE(); } return prim(); }
  function prim() {
    const k = peek(); if (!k) throw new LabError('The expression ends too early.');
    if (k.k === 'num') { p++; return {o: 'lit', v: k.v}; }
    if (k.k === 'str') { p++; return {o: 'lit', v: k.v}; }
    if (k.k === 'kw' && (k.v === 'true' || k.v === 'false')) { p++; return {o: 'lit', v: k.v === 'true'}; }
    if (isOp('(')) { p++; const e = orE(); need(')'); return e; }
    if (k.k === 'id') {
      p++;
      if (isOp('(')) { p++; const args = []; if (!isOp(')')) { args.push(orE()); while (isOp(',')) { p++; args.push(orE()); } } need(')'); return {o: 'call', f: k.v, args}; }
      if (isOp('[')) { p++; const ix = orE(); need(']'); return {o: 'idx', n: k.v, ix}; }
      return {o: 'var', n: k.v};
    }
    throw new LabError(`Unexpected “${k.v}”.`);
  }
  const e = orE(); if (p < t.length) throw new LabError(`Unexpected “${t[p].v}”. Check the expression.`); return e;
}
function parseTarget(src) {
  const e = parse(src);
  if (e.o === 'var' || e.o === 'idx') return e;
  throw new LabError('This must be a variable name, e.g. total or scores[i].');
}
const fmt = v => typeof v === 'boolean' ? (v ? 'True' : 'False') : typeof v === 'number' ? (Number.isInteger(v) ? String(v) : String(+v.toFixed(6))) : String(v);
const typeName = v => typeof v === 'number' ? 'a number' : typeof v === 'string' ? 'text' : 'True/False';
function num(v, op) { if (typeof v !== 'number') throw new LabError(`“${op}” needs numbers, but got ${typeName(v)} (${fmt(v)}).`); return v; }
function bool(v, what) { if (typeof v !== 'boolean') throw new LabError(`${what} must be True or False, but got ${fmt(v)}. Use a comparison such as n > 0.`); return v; }
const FUN = {
  abs: a => Math.abs(num(a, 'Abs')), int: a => Math.trunc(num(a, 'Int')), sqrt: a => Math.sqrt(num(a, 'Sqrt')), round: a => Math.round(num(a, 'Round')),
  len: a => String(a).length, random: a => Math.floor(Math.random() * num(a, 'Random')), tostring: a => fmt(a),
  tointeger: a => { const n = parseInt(a, 10); if (isNaN(n)) throw new LabError(`ToInteger cannot convert “${a}”.`); return n; },
  toreal: a => { const n = parseFloat(a); if (isNaN(n)) throw new LabError(`ToReal cannot convert “${a}”.`); return n; },
};
function evalE(e, ctx) {
  switch (e.o) {
    case 'lit': return e.v;
    case 'var': { const v = getVar(ctx, e.n); if (v.arr) throw new LabError(`“${v.name}” is an array. Use an index, e.g. ${v.name}[0].`); if (v.value === undefined) throw new LabError(`The variable “${v.name}” has no value yet. Give it a value with Input or Assign first.`); return v.value; }
    case 'idx': { const v = getVar(ctx, e.n); if (!v.arr) throw new LabError(`“${v.name}” is not an array.`); const i = index(v, evalE(e.ix, ctx)); if (v.value[i] === undefined) throw new LabError(`${v.name}[${i}] has no value yet.`); return v.value[i]; }
    case 'call': { const f = FUN[e.f.toLowerCase()]; if (!f) throw new LabError(`Unknown function “${e.f}”.`); return f(...e.args.map(a => evalE(a, ctx))); }
    case 'neg': return -num(evalE(e.a, ctx), '-');
    case 'not': return !bool(evalE(e.a, ctx), 'NOT');
    case 'and': return bool(evalE(e.l, ctx), 'AND') && bool(evalE(e.r, ctx), 'AND');
    case 'or': return bool(evalE(e.l, ctx), 'OR') || bool(evalE(e.r, ctx), 'OR');
  }
  const a = evalE(e.l, ctx), b = evalE(e.r, ctx);
  switch (e.o) {
    case '&': return fmt(a) + fmt(b);
    case '+': return (typeof a === 'string' || typeof b === 'string') ? fmt(a) + fmt(b) : num(a, '+') + num(b, '+');
    case '-': return num(a, '-') - num(b, '-');
    case '*': return num(a, '*') * num(b, '*');
    case '/': if (num(b, '/') === 0) throw new LabError('Division by zero (runtime error).'); return num(a, '/') / b;
    case '%': if (num(b, 'MOD') === 0) throw new LabError('MOD by zero (runtime error).'); { const r = num(a, 'MOD') % b; return r; }
    case 'div': if (num(b, 'DIV') === 0) throw new LabError('DIV by zero (runtime error).'); return Math.trunc(num(a, 'DIV') / b);
    case '^': return Math.pow(num(a, '^'), num(b, '^'));
  }
  // comparisons
  if (typeof a !== typeof b) throw new LabError(`Cannot compare ${typeName(a)} (${fmt(a)}) with ${typeName(b)} (${fmt(b)}).`);
  switch (e.o) { case '==': return a === b; case '!=': return a !== b; case '<': return a < b; case '<=': return a <= b; case '>': return a > b; case '>=': return a >= b; }
  throw new LabError('Unknown operator.');
}
function getVar(ctx, n) { const v = ctx.vars.get(n.toLowerCase()); if (!v) throw new LabError(`The variable “${n}” has not been declared. Add a Declare block first.`); return v; }
function index(v, i) { if (typeof i !== 'number' || !Number.isInteger(i)) throw new LabError('An array index must be a whole number.'); if (i < 0 || i >= v.size) throw new LabError(`Index ${i} is outside the array ${v.name} (0 to ${v.size - 1}).`); return i; }
function convert(v, type, name) {
  if (type === 'Integer') { if (typeof v !== 'number') throw new LabError(`“${name}” is an Integer but the value is ${typeName(v)} (${fmt(v)}).`); if (!Number.isInteger(v)) throw new LabError(`“${name}” is an Integer but ${fmt(v)} has decimals. Declare it as Real.`); return v; }
  if (type === 'Real') { if (typeof v !== 'number') throw new LabError(`“${name}” is a Real but the value is ${typeName(v)} (${fmt(v)}).`); return v; }
  if (type === 'String') { if (typeof v !== 'string') return fmt(v); return v; }
  if (type === 'Boolean') { if (typeof v !== 'boolean') throw new LabError(`“${name}” is a Boolean but the value is ${fmt(v)}.`); return v; }
  return v;
}
function store(ctx, targetSrc, value) {
  const t = parseTarget(targetSrc), v = getVar(ctx, t.n);
  if (t.o === 'idx') { if (!v.arr) throw new LabError(`“${v.name}” is not an array.`); const i = index(v, evalE(t.ix, ctx)); v.value[i] = convert(value, v.type, `${v.name}[${i}]`); }
  else { if (v.arr) throw new LabError(`“${v.name}” is an array. Use an index, e.g. ${v.name}[0].`); v.value = convert(value, v.type, v.name); }
}
function parseInput(raw, type) {
  const s = String(raw).trim();
  if (type === 'Integer') return /^[+-]?\d+$/.test(s) ? {ok: true, v: parseInt(s, 10)} : {ok: false, msg: 'Please type a whole number.'};
  if (type === 'Real') return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? {ok: true, v: parseFloat(s)} : {ok: false, msg: 'Please type a number.'};
  if (type === 'Boolean') { const l = s.toLowerCase(); return l === 'true' || l === 'false' ? {ok: true, v: l === 'true'} : {ok: false, msg: 'Please type True or False.'}; }
  return {ok: true, v: String(raw)};
}

/* ================= interpreter (generator) ================= */
const LIMIT = 200000;
function* runProg(prog, ctx) { ctx.vars = new Map(); ctx.steps = 0; yield* runList(prog, ctx); }
function* runList(L, ctx) { for (const b of L) yield* runBlock(b, ctx); }
function* runBlock(b, ctx) {
  if (++ctx.steps > LIMIT) throw new LabError('The program ran too long. Is there an infinite loop? Check that your loop condition can become False.');
  yield {step: b};
  try {
    switch (b.t) {
      case 'declare': {
        const names = String(b.names || '').split(',').map(s => s.trim()).filter(Boolean);
        if (!names.length) throw new LabError('Type a variable name in the Declare block.');
        for (const n of names) {
          if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n)) throw new LabError(`“${n}” is not a valid variable name (letters, digits and _ only, no spaces).`);
          if (ctx.vars.has(n.toLowerCase())) throw new LabError(`“${n}” is already declared.`);
          const arr = !!b.arr, size = arr ? Math.max(1, parseInt(b.size, 10) || 0) : 0;
          ctx.vars.set(n.toLowerCase(), {name: n, type: b.type || 'Integer', arr, size, value: arr ? new Array(size).fill(undefined) : undefined});
        }
        break;
      }
      case 'assign': store(ctx, b.v, evalE(parse(b.e), ctx)); break;
      case 'input': {
        const t = parseTarget(b.v), v = getVar(ctx, t.n);
        for (;;) {
          const raw = yield {input: true, name: b.v, type: v.type};
          const r = parseInput(raw, v.type);
          if (r.ok) { store(ctx, b.v, r.v); break; }
          if (ctx.test) throw new LabError(`Input “${raw}” could not be stored in ${v.name} (${v.type}). ${r.msg}`);
          ctx.out(`${r.msg} (${v.name} is ${v.type === 'Integer' ? 'an' : 'a'} ${v.type})`, 'warn');
        }
        break;
      }
      case 'output': ctx.out(fmt(evalE(parse(b.e), ctx))); break;
      case 'if': yield* (bool(evalE(parse(b.c), ctx), 'The If condition') ? runList(b.yes, ctx) : runList(b.no, ctx)); break;
      case 'while': while (bool(evalE(parse(b.c), ctx), 'The While condition')) { yield* runList(b.body, ctx); if (++ctx.steps > LIMIT) throw new LabError('The program ran too long. Is there an infinite loop? Check that your loop condition can become False.'); } break;
      case 'do': do { yield* runList(b.body, ctx); if (++ctx.steps > LIMIT) throw new LabError('The program ran too long. Is there an infinite loop? Check that your loop condition can become False.'); } while (bool(evalE(parse(b.c), ctx), 'The Do condition')); break;
      case 'comment': break;
      case 'for': {
        const t = parseTarget(b.v), v = getVar(ctx, t.n);
        if (v.type !== 'Integer' && v.type !== 'Real') throw new LabError(`The For loop variable “${v.name}” must be an Integer.`);
        const a = num(evalE(parse(b.from), ctx), 'For start'), z = num(evalE(parse(b.to), ctx), 'For end');
        const st = Math.abs(num(evalE(parse(b.step || '1'), ctx), 'For step')) || 1, down = b.dir === 'down';
        for (let i = a; down ? i >= z : i <= z; i += down ? -st : st) { store(ctx, b.v, i); yield* runList(b.body, ctx); }
        break;
      }
    }
  } catch (err) { if (err instanceof LabError && !err.block) err.block = b; throw err; }
}

/* ================= tests ================= */
const numsOf = s => (String(s).match(/-?\d+(\.\d+)?/g) || []).map(Number);
const lastNum = out => { for (let i = out.length - 1; i >= 0; i--) { const n = numsOf(out[i]); if (n.length) return n[n.length - 1]; } return null; };
const low = out => out.join('\n').toLowerCase();
const TESTS = {
  1: [['7'], ['12'], ['0'], ['13']].map(([x]) => ({inp: [x], d: `${x} → ${+x % 2 ? 'Odd' : 'Even'}`, ok: o => { const s = low(o), odd = +x % 2 === 1; return odd ? /\bodd\b/.test(s) && !/\beven\b/.test(s) : /\beven\b/.test(s) && !/\bodd\b/.test(s); }})),
  2: [['92', 'A'], ['85', 'A'], ['84', 'B'], ['72', 'B'], ['50', 'C'], ['30', 'D']].map(([x, g]) => ({inp: [x], d: `${x} → ${g}`, ok: o => { const tk = o.join(' ').match(/\b[A-D]\b/g) || []; return tk.length > 0 && tk.every(t => t === g); }})),
  3: [['5', 15], ['1', 1], ['10', 55]].map(([x, n]) => ({inp: [x], d: `n = ${x} → ${n}`, ok: o => lastNum(o) === n})),
  4: [[['4', '9', '7'], '4, 9, 7'], [['7'], '7'], [['1', '2', '3', '4', '5', '6', '7'], '1 to 7']].map(([inp, lab]) => ({inp, d: `Guesses ${lab} → Correct!`, all: true, ok: o => { const last = (o[o.length - 1] || '').toLowerCase(); return /correct/.test(last) && !/incorrect/.test(last) && o.filter(l => /correct/i.test(l) && !/incorrect/i.test(l)).length === 1; }})),
  5: [['6', 6], ['3', 3]].map(([x, m]) => ({inp: [x], d: `${x} → ${m} x 1 = ${m} … ${m} x 10 = ${m * 10}`, ok: o => { let k = 1; for (const line of o) { if (k <= 10 && numsOf(line).includes(m * k)) k++; } return k === 11; }})),
  6: [[['8', '4', '*'], 32], [['8', '4', '+'], 12], [['10', '4', '-'], 6], [['9', '3', '/'], 3]].map(([inp, n]) => ({inp, d: `${inp[0]} ${inp[2]} ${inp[1]} → ${n}`, ok: o => lastNum(o) === n})),
};
function runTest(prog, test) {
  const out = [], q = test.inp.slice(), ctx = {test: true, out: s => out.push(s)};
  const gen = runProg(prog, ctx);
  try {
    let r = gen.next();
    while (!r.done) {
      if (r.value.input) { if (!q.length) return {pass: false, out, why: 'The program asked for more input than expected.'}; r = gen.next(q.shift()); }
      else r = gen.next();
    }
  } catch (err) { return {pass: false, out, why: err instanceof LabError ? err.message : 'Error: ' + err.message}; }
  if (test.all && q.length) return {pass: false, out, why: 'The program stopped before reading all the guesses.'};
  if (!out.length) return {pass: false, out, why: 'The program did not output anything.'};
  return {pass: !!test.ok(out), out, why: ''};
}

/* ================= state ================= */
const ST = api.ST; ST.lab = ST.lab || {};
const slot = c => (ST.lab[c] = ST.lab[c] || {prog: [], score: 0, tested: false});
let cur = 1, prog = slot(1).prog, running = null, sel = null;
let uid = 1; const nid = () => 'b' + (uid++);
const mk = t => ({t, id: nid(), ...(t === 'declare' ? {names: '', type: 'Integer', arr: false, size: 5} : t === 'assign' ? {v: '', e: ''} : t === 'input' ? {v: ''} : t === 'output' ? {e: ''} : t === 'if' ? {c: '', yes: [], no: []} : t === 'while' || t === 'do' ? {c: '', body: []} : t === 'comment' ? {text: ''} : {v: 'i', from: '1', to: '10', step: '1', dir: 'up', body: []})});
const reid = L => L.forEach(b => { b.id = nid(); ['yes', 'no', 'body'].forEach(k => b[k] && reid(b[k])); });
Object.values(ST.lab).forEach(s => s.prog && reid(s.prog));

/* ================= UI ================= */
const root = el('div', 'lab hidden'); root.id = 'lab';
root.innerHTML = `
<header class="lab-h"><b class="lab-logo">Flowgorithm Lab</b><div class="lab-tb"><button class="tb-run" title="Run" aria-label="Run"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></button><button class="tb-stop" title="Stop" aria-label="Stop" disabled><svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14"/></svg></button><label class="tb-speed" title="Run speed"><span>Speed</span><select aria-label="Run speed"><option value="0">Instant</option><option value="12" selected>Fast</option><option value="150">Medium</option><option value="600">Slow</option></select></label></div><nav class="lab-tabs"></nav><button class="lab-x" aria-label="Close the lab">Close</button></header>
<div class="lab-main">
  <aside class="lab-side">
    <div class="lab-brief"></div>
    <div class="lab-btns"><button class="lb-run">▶ Run</button><button class="lb-stop" disabled>■ Stop</button><button class="lb-check">✓ Check my program</button><button class="lb-clear">Clear</button></div>
    <div class="lab-results"></div>
  </aside>
  <section class="lab-canvas"><p class="lab-tip">Tap <b>+</b> on an arrow to add a statement. Tap a shape to edit or delete it.</p><div class="fl-root"></div></section>
  <aside class="lab-con">
    <div class="con-h">Console</div><div class="con-body"></div>
    <form class="con-in hidden"><label></label><div><input autocomplete="off" autocapitalize="off" spellcheck="false"><button>Enter</button></div></form>
    <div class="con-h">Variable Watch</div><table class="vars"><tr><td class="empty">No variables yet</td></tr></table>
  </aside>
</div>
<div class="lab-modal hidden"><div class="lab-dlg"></div></div>`;
document.body.appendChild(root);
const tabs = $('.lab-tabs', root), brief = $('.lab-brief', root), results = $('.lab-results', root), canvas = $('.fl-root', root);
const con = $('.con-body', root), inForm = $('.con-in', root), inInput = $('input', inForm), varsT = $('.vars', root), modal = $('.lab-modal', root), dlg = $('.lab-dlg', root);

function drawTabs() {
  tabs.innerHTML = LAB.map(c => { const s = ST.lab[c.id]; const st = s && s.tested ? (s.score === 3 ? ' done' : ' part') : ''; return `<button data-c="${c.id}" class="${c.id === cur ? 'on' : ''}${st}" title="${esc(c.title)}">${c.id}</button>`; }).join('') + `<button data-c="0" class="free${cur === 0 ? ' on' : ''}">Free</button>`;
}
tabs.onclick = e => { const b = e.target.closest('[data-c]'); if (b && !running) select(+b.dataset.c); };
function drawBrief() {
  const c = LAB.find(x => x.id === cur);
  if (!c) { brief.innerHTML = `<h3>Free practice</h3><p>Build any program you like: try the examples from your notes. Nothing here is marked.</p>`; $('.lb-check', root).style.display = 'none'; results.innerHTML = ''; return; }
  $('.lb-check', root).style.display = '';
  const s = slot(cur);
  brief.innerHTML = `<small>Challenge ${c.id} of 6</small><h3>${esc(c.title)}</h3><p>${esc(c.brief)}</p><p class="lab-sample"><b>Example:</b> ${esc(c.sample)}</p><details><summary>Need a hint?</summary><p>${esc(c.hint)}</p></details><p class="lab-score">Best score: <b>${s.tested ? s.score : '–'} / 3</b></p>`;
}
function select(c) { cur = c; prog = slot(c).prog; sel = null; drawTabs(); drawBrief(); results.innerHTML = ''; clearCon(); draw(); }

/* ---- flowchart drawing (Flowgorithm style) ---- */
const Q = '<i>?</i>';
const label = b => {
  switch (b.t) {
    case 'declare': return `${esc(b.type || 'Integer')}${b.arr ? ' Array' : ''} ${b.names ? esc(b.names) : Q}${b.arr ? `[${esc(b.size)}]` : ''}`;
    case 'assign': return `${b.v ? esc(b.v) : Q} = ${b.e ? esc(b.e) : Q}`;
    case 'input': return `Input ${b.v ? esc(b.v) : Q}`;
    case 'output': return `Output ${b.e ? esc(b.e) : Q}`;
    case 'if': case 'while': case 'do': return b.c ? esc(b.c) : Q;
    case 'for': { const st = (b.step && b.step !== '1') ? b.step : ''; return `${esc(b.v || '?')} = ${esc(b.from)} to ${esc(b.to)}${b.dir === 'down' ? ` step -${esc(st || '1')}` : st ? ` step ${esc(st)}` : ''}`; }
    case 'comment': return b.text ? esc(b.text) : Q;
  }
};
const SHAPE = {declare: 'decl', assign: 'asg', input: 'inp', output: 'out', if: 'dec', while: 'loop', for: 'loop', do: 'loop', comment: 'cmt'};
function ins(list, i) {
  const a = el('div', 'fl-ins'); const b = el('button', 'fl-plus', '+'); b.title = 'Add a statement here'; b.setAttribute('aria-label', 'Add a statement here');
  b.onclick = () => { if (!running) addMenu(list, i); }; a.appendChild(b); return a;
}
function drawList(list, host) {
  host.appendChild(ins(list, 0));
  list.forEach((b, i) => { host.appendChild(drawBlock(b, list)); host.appendChild(ins(list, i + 1)); });
}
function shape(b, list) {
  const s = el('div', 'fs ' + SHAPE[b.t], `<span>${label(b)}</span>`); s.dataset.id = b.id; s.tabIndex = 0;
  s.onclick = () => { if (!running) edit(b, list); }; s.onkeydown = e => { if (e.key === 'Enter') s.onclick(); };
  return s;
}
function drawBlock(b, list) {
  if (b.t === 'if') {
    const w = el('div', 'fl-if'); w.appendChild(shape(b, list));
    const br = el('div', 'fl-br');
    [['False', b.no, 'f'], ['True', b.yes, 't']].forEach(([lab, L2, c]) => {
      const side = el('div', 'fl-side ' + c); side.appendChild(el('span', 'fl-lab', lab));
      const col = el('div', 'fl-col'); drawList(L2, col); side.appendChild(col); side.appendChild(el('div', 'fl-tail')); br.appendChild(side);
    });
    w.appendChild(br); w.appendChild(el('div', 'fl-merge')); return w;
  }
  if (b.t === 'while' || b.t === 'for') {
    const w = el('div', 'fl-loopw ' + b.t); w.appendChild(shape(b, list));
    w.appendChild(el('span', 'fl-lab lp-t', b.t === 'for' ? 'Next' : 'True'));
    w.appendChild(el('span', 'fl-lab lp-f', b.t === 'for' ? 'Done' : 'False'));
    const col = el('div', 'fl-col fl-body'); drawList(b.body, col); w.appendChild(col);
    ['lp-back', 'lp-bot', 'lp-stub', 'lp-exit', 'lp-exit2'].forEach(k => w.appendChild(el('i', 'lp ' + k)));
    return w;
  }
  if (b.t === 'do') {
    const w = el('div', 'fl-dow');
    const col = el('div', 'fl-col fl-body'); drawList(b.body, col); w.appendChild(col); w.appendChild(shape(b, list));
    w.appendChild(el('span', 'fl-lab lp-t', 'True'));
    ['lp-back', 'lp-top'].forEach(k => w.appendChild(el('i', 'lp ' + k)));
    return w;
  }
  return shape(b, list);
}
function layout() {
  canvas.querySelectorAll('.fl-if').forEach(w => w.style.setProperty('--dw', w.firstChild.offsetWidth + 'px'));
  canvas.querySelectorAll('.fl-loopw,.fl-dow').forEach(w => { const s = w.querySelector(':scope > .fs'); w.style.setProperty('--hw', s.offsetWidth + 'px'); });
}
function draw() {
  canvas.innerHTML = ''; const col = el('div', 'fl-col top');
  col.appendChild(el('div', 'fs term', '<span>Main</span>')); drawList(prog, col); col.appendChild(el('div', 'fs term', '<span>End</span>'));
  canvas.appendChild(col); drawTabs();
  for (let k = 0; k < 3; k++) layout();
}
function persist() { slot(cur).prog = prog; api.save(); }

/* ---- add menu (Flowgorithm's shape menu) + properties dialog ---- */
const NAMES = {declare: 'Declare', assign: 'Assign', input: 'Input', output: 'Output', if: 'If', while: 'While', for: 'For', do: 'Do', comment: 'Comment'};
const MENU = [['Input / Output', ['input', 'output']], ['Variables', ['declare', 'assign']], ['Control', ['if']], ['Looping', ['while', 'for', 'do']]];
const mini = k => `<button type="button" class="fs fgm ${SHAPE[k]}" data-k="${k}"><span>${NAMES[k]}</span></button>`;
function openModal(html) { dlg.innerHTML = html; modal.classList.remove('hidden'); const f = dlg.querySelector('input,select'); if (f && matchMedia('(pointer:fine)').matches) f.focus(); }
function closeModal() { modal.classList.add('hidden'); dlg.innerHTML = ''; dlg.className = 'lab-dlg'; }
modal.onclick = e => { if (e.target === modal) closeModal(); };
function addMenu(list, i) {
  dlg.className = 'lab-dlg fg-menu';
  openModal(`<div class="fg-bar">Miscellaneous</div><div class="fg-misc">${mini('comment')}</div>
<div class="fg-bar">Statement</div><div class="fg-cols">${MENU.map(([h, ks]) => `<div class="fg-colm"><div class="fg-h">${h}</div>${ks.map(mini).join('')}</div>`).join('')}</div>
<div class="dlg-act"><span></span><button class="ghost" data-x>Cancel</button></div>`);
  dlg.onclick = e => { if (e.target.closest('[data-x]')) return closeModal(); const k = e.target.closest('[data-k]'); if (!k) return; const b = mk(k.dataset.k); list.splice(i, 0, b); persist(); draw(); edit(b, list, true); };
}
const F = (lab, name, val, ph = '', extra = '') => `<label>${lab}<input name="${name}" value="${esc(val ?? '')}" placeholder="${esc(ph)}" autocomplete="off" autocapitalize="off" spellcheck="false" ${extra}></label>`;
const ABOUT = {
  declare: 'A Declare statement creates variables (or an array) so they can store values.',
  assign: 'An Assign statement calculates an expression and stores the result in a variable.',
  input: 'An Input statement reads a value from the keyboard and stores it in a variable.',
  output: 'An Output statement works out an expression and displays the result on the screen.',
  if: 'An If statement checks a Boolean expression, then runs the True branch or the False branch.',
  while: 'A While loop checks a Boolean expression. If it is True, the block runs, then the loop checks again.',
  for: 'A For loop counts a variable through a range of values, running the block each time.',
  do: 'A Do loop runs the block first, then checks a Boolean expression. If it is True, the block runs again.',
  comment: 'A Comment does not change how the program runs. Use it to explain your algorithm.'
};
function edit(b, list, isNew) {
  let body = '';
  if (b.t === 'declare') body = F('Variable Names', 'names', b.names, 'e.g. a, b, sum') + `<label>Type<select name="type">${TYPES.map(t => `<option${t === b.type ? ' selected' : ''}>${t}</option>`).join('')}</select></label><label class="chkl"><input type="checkbox" name="arr"${b.arr ? ' checked' : ''}> Array?</label>` + F('Array Size', 'size', b.size, '5', 'inputmode="numeric"');
  if (b.t === 'assign') body = F('Variable', 'v', b.v, 'e.g. sum') + F('Expression', 'e', b.e, 'e.g. a + b');
  if (b.t === 'input') body = F('Enter a variable name below:', 'v', b.v, 'e.g. n');
  if (b.t === 'output') body = F('Enter an expression below:', 'e', b.e, 'e.g. "Sum = " & sum');
  if (b.t === 'if' || b.t === 'while' || b.t === 'do') body = F('Enter a conditional expression below:', 'c', b.c, b.t === 'if' ? 'e.g. n % 2 == 0' : 'e.g. guess != 7');
  if (b.t === 'for') body = F('Variable', 'v', b.v, 'i') + `<div class="dlg-2">${F('Start Value', 'from', b.from, '1')}${F('End Value', 'to', b.to, '10')}</div><div class="dlg-2"><label>Direction<select name="dir"><option value="up"${b.dir !== 'down' ? ' selected' : ''}>Increasing</option><option value="down"${b.dir === 'down' ? ' selected' : ''}>Decreasing</option></select></label>${F('Step By', 'step', b.step || '1', '1', 'inputmode="numeric"')}</div>`;
  if (b.t === 'comment') body = F('Enter your comment below:', 'text', b.text, 'e.g. Ask for the number');
  dlg.className = 'lab-dlg fg-props';
  openModal(`<div class="fg-title">${NAMES[b.t]} Properties</div><div class="fg-about"><span class="fs fgm ${SHAPE[b.t]}"><span>${NAMES[b.t]}</span></span><p>${ABOUT[b.t]}</p></div><form class="dlg-f">${body}<p class="dlg-err"></p><div class="dlg-act">${isNew ? '' : '<button type="button" class="danger" data-del>Delete</button>'}<span></span><button type="button" class="ghost" data-x>Cancel</button><button type="submit">OK</button></div></form>`);
  const f = dlg.querySelector('form');
  dlg.onclick = e => {
    if (e.target.closest('[data-x]')) { if (isNew && isEmpty(b)) { list.splice(list.indexOf(b), 1); persist(); draw(); } return closeModal(); }
    if (e.target.closest('[data-del]')) { list.splice(list.indexOf(b), 1); persist(); draw(); closeModal(); }
  };
  f.onsubmit = e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)); const err = dlg.querySelector('.dlg-err');
    try {
      if (b.t === 'declare') { const ns = String(d.names).split(',').map(s => s.trim()).filter(Boolean); if (!ns.length) throw new LabError('Type at least one variable name.'); ns.forEach(n => { if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n)) throw new LabError(`“${n}” is not a valid name: use letters, digits and _ with no spaces.`); }); if (d.arr && !(parseInt(d.size, 10) > 0)) throw new LabError('Type an array size, e.g. 5.'); }
      if (b.t === 'assign') { parseTarget(d.v); parse(d.e); }
      if (b.t === 'input') parseTarget(d.v);
      if (b.t === 'output') parse(d.e);
      if (b.t === 'if' || b.t === 'while' || b.t === 'do') parse(d.c);
      if (b.t === 'for') { parseTarget(d.v); parse(d.from); parse(d.to); parse(d.step || '1'); }
      if (b.t === 'comment' && !String(d.text).trim()) throw new LabError('Type a comment, or press Cancel.');
    } catch (x) { err.textContent = x.message; return; }
    Object.assign(b, d); if (b.t === 'declare') { b.arr = !!d.arr; b.names = String(d.names).split(',').map(s => s.trim()).filter(Boolean).join(', '); }
    persist(); draw(); closeModal();
  };
}
const isEmpty = b => ({declare: !b.names, assign: !b.v && !b.e, input: !b.v, output: !b.e, if: !b.c, while: !b.c, do: !b.c, comment: !b.text, for: false})[b.t];

/* ---- console + running ---- */
function clearCon() { con.innerHTML = ''; inForm.classList.add('hidden'); varsT.innerHTML = '<tr><td class="empty">No variables yet</td></tr>'; }
function line(txt, cls = '') { const d = el('div', 'cl ' + cls); d.textContent = txt; con.appendChild(d); con.scrollTop = con.scrollHeight; }
function showVars(ctx) {
  if (!ctx.vars || !ctx.vars.size) { varsT.innerHTML = '<tr><td class="empty">No variables yet</td></tr>'; return; }
  varsT.innerHTML = '<tr><th>Name</th><th>Type</th><th>Value</th></tr>' + [...ctx.vars.values()].map(v => `<tr><td>${esc(v.name)}</td><td>${v.type}${v.arr ? '[]' : ''}</td><td>${v.arr ? esc('[' + v.value.map(x => x === undefined ? '–' : fmt(x)).join(', ') + ']') : v.value === undefined ? '–' : esc(fmt(v.value))}</td></tr>`).join('');
}
function hilite(b) { root.querySelectorAll('.fs.active').forEach(x => x.classList.remove('active')); if (b) { const s = root.querySelector(`.fs[data-id="${b.id}"]`); if (s) { s.classList.add('active'); if (running && running.follow) s.scrollIntoView({block: 'nearest', behavior: 'smooth'}); } } }
const sleep = ms => new Promise(r => setTimeout(r, ms));
function ask(ev) {
  return new Promise(res => {
    inForm.classList.remove('hidden'); inForm.querySelector('label').textContent = `Enter a value for ${ev.name} (${ev.type}):`; inInput.value = '';
    inInput.setAttribute('inputmode', 'text');
    setTimeout(() => { inInput.focus(); inForm.scrollIntoView({block: 'nearest'}); }, 30);
    running.resolveInput = v => { inForm.classList.add('hidden'); running.resolveInput = null; res(v); };
  });
}
inForm.onsubmit = e => { e.preventDefault(); if (running && running.resolveInput) { line(inInput.value, 'in'); running.resolveInput(inInput.value); } };
async function run() {
  if (running) return; clearCon(); results.innerHTML = '';
  if (!prog.length) { line('Your program is empty. Tap + to add blocks.', 'warn'); return; }
  const ctx = {out: s => line(s)}; running = {stop: false, follow: true};
  setBtns(true); line('▶ Program started', 'sys');
  const gen = runProg(prog, ctx);
  try {
    let r = gen.next(), n = 0;
    while (!r.done) {
      if (running.stop) { line('■ Program stopped', 'sys'); break; }
      if (r.value.input) { showVars(ctx); const v = await ask(r.value); if (running.stop) { line('■ Program stopped', 'sys'); break; } r = gen.next(v); continue; }
      hilite(r.value.step); n++;
      const ms = +$('.tb-speed select', root).value;
      if (ms >= 150 || (ms > 0 && n < 600)) { showVars(ctx); await sleep(ms); } else if (n % 300 === 0) { showVars(ctx); await sleep(0); }
      r = gen.next();
    }
    if (r && r.done) line('✓ Program finished', 'sys');
  } catch (err) {
    line('✗ ' + (err instanceof LabError ? err.message : 'Error: ' + err.message), 'err');
    if (err.block) { hilite(err.block); const s = root.querySelector(`.fs[data-id="${err.block.id}"]`); if (s) s.classList.add('bad'); }
  }
  showVars(ctx); setTimeout(() => hilite(null), 900); running = null; setBtns(false);
}
function setBtns(on) { $('.lb-run', root).disabled = on; $('.lb-stop', root).disabled = !on; $('.tb-run', root).disabled = on; $('.tb-stop', root).disabled = !on; $('.lb-check', root).disabled = on; $('.lb-clear', root).disabled = on; root.classList.toggle('is-running', on); }
$('.lb-run', root).onclick = () => { run(); if (innerWidth < 900) setTimeout(() => $('.lab-con', root).scrollIntoView({behavior: 'smooth', block: 'start'}), 100); };
$('.lb-stop', root).onclick = () => { if (running) { running.stop = true; if (running.resolveInput) running.resolveInput(''); } };
let clr = 0;
$('.lb-clear', root).onclick = e => {
  if (!prog.length) return;
  if (!clr) { clr = 1; e.target.textContent = 'Tap again to clear'; setTimeout(() => { clr = 0; e.target.textContent = 'Clear'; }, 2500); return; }
  clr = 0; e.target.textContent = 'Clear'; prog.splice(0); persist(); draw(); clearCon();
};
$('.lb-check', root).onclick = () => {
  const c = LAB.find(x => x.id === cur); if (!c) return;
  if (!prog.length) { results.innerHTML = '<p class="res-warn">Build your program first, then check it.</p>'; return; }
  const tests = TESTS[cur], rs = tests.map(t => ({t, r: runTest(prog, t)})), pass = rs.filter(x => x.r.pass).length;
  const marks = pass === tests.length ? 3 : Math.floor(3 * pass / tests.length);
  const s = slot(cur); s.tested = true; s.score = Math.max(s.score || 0, marks); s.last = marks;
  results.innerHTML = `<h4>${pass === tests.length ? 'All tests passed!' : `${pass} of ${tests.length} tests passed`}<span>${marks} / 3 marks</span></h4>` + rs.map(({t, r}) => `<div class="tr ${r.pass ? 'ok' : 'no'}"><b>${r.pass ? '✓' : '✗'}</b><div>Test: ${esc(t.d)}${r.pass ? '' : `<small>${esc(r.why || 'Wrong output.')}${r.out.length ? ` Your output: “${esc(r.out.slice(-3).join(' | '))}”` : ''}</small>`}</div></div>`).join('');
  api.save(); drawTabs(); drawBrief(); api.onResult(pass === tests.length);
  if (innerWidth < 900) results.scrollIntoView({behavior: 'smooth', block: 'start'});
};
$('.lab-x', root).onclick = () => close();
$('.tb-run', root).onclick = () => $('.lb-run', root).onclick();
$('.tb-stop', root).onclick = () => $('.lb-stop', root).onclick();
function open(c) { root.classList.remove('hidden'); document.body.classList.add('lab-open-body'); select(LAB.some(x => x.id === c) ? c : 0); }
function close() { if (running) { running.stop = true; if (running.resolveInput) running.resolveInput(''); } closeModal(); root.classList.add('hidden'); document.body.classList.remove('lab-open-body'); api.onClose && api.onClose(); }
addEventListener('keydown', e => { if (e.key === 'Escape' && !root.classList.contains('hidden')) { if (!modal.classList.contains('hidden')) closeModal(); else close(); } });

return {open, close, isOpen: () => !root.classList.contains('hidden'), _test: {parse, runTest, TESTS, runProg, LabError}};
};
