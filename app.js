{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const book = $('#book'), PRINT = /^#print/.test(location.hash);
const B = window.BOOK, UNITS = B.UNITS;

/* ---------- pages (24) ---------- */
const P = [{img:'cover', t:'Front cover', hard:1}, {html:B.endFront(), t:'Inside cover', hard:1}, {html:B.contents(), t:'Contents', toc:1}, {html:B.howTo(), t:'How to use'}, {html:B.tracker(), t:'My tracker'}];
UNITS.forEach((u, i) => { P.push(u.notes ? {html:B.NOTES[u.notes], t:`Unit ${i + 1}: notes`, notes:i + 1} : {img:'u' + (i + 1), t:`Unit ${i + 1}: notes`, notes:i + 1}); P.push({html:u.html, t:`Unit ${i + 1}: practice`, prac:i + 1}); });
P.push({html:B.cert(), t:'My results'}, {html:B.endBack(), t:'Inside back cover', hard:1}, {img:'back', t:'Back cover', hard:1});
const N = P.length, notesIdx = u => 2 * u + 3, pracIdx = u => 2 * u + 4;

const els = P.map((p, i) => {
  const d = document.createElement('div'); d.className = 'pg';
  d.innerHTML = p.img ? `<img src="img/${p.img}.jpg" alt="${p.t}" draggable="false">` : p.html;
  if (p.toc) d.querySelectorAll('.toc').forEach(b => b.onclick = () => jump(notesIdx(+b.dataset.u)));
  if (p.hot) [565, 650, 737, 823, 912, 1000, 1090, 1182].forEach((y, k) => {
    const b = document.createElement('button'); b.className = 'hot'; b.style.top = (y - 39) + 'px';
    b.setAttribute('aria-label', `Go to unit ${k + 1}`); b.onclick = () => jump(notesIdx(k + 1)); d.appendChild(b);
  });
  if (p.prac && !UNITS[p.prac - 1].lab) { const ov = document.createElement('div'); ov.className = 'ansov'; ov.innerHTML = '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>Tap to answer this page</span>'; d.appendChild(ov); }
  if (p.notes) { const nb = document.createElement('div'); nb.className = 'nb'; nb.dataset.u = p.notes; nb.innerHTML = '<i><b></b></i><span></span>'; d.appendChild(nb); }
  return d;
});

/* ---------- state ---------- */
const KEY = 'y9-ict-booklet-v1';
const LABU = UNITS.findIndex(u => u.lab) + 1;
let ST = {t:{}, on:[], name:'', cls:'', notes:{}, res:{}};
try { const raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw) ST = Object.assign(ST, raw); } catch (_) {}
const inter = els.flatMap(e => [...e.querySelectorAll('.bl,.opt,.tk,.star')]);
inter.forEach((e, i) => e.dataset.k = i);
let saveT;
function save(now) { clearTimeout(saveT); const go = () => { try {
  ST.t = {}; ST.on = [];
  inter.forEach((e, i) => { if (e.classList.contains('bl') && e.textContent) ST.t[i] = e.textContent; if (e.classList.contains('on')) ST.on.push(i); });
  localStorage.setItem(KEY, JSON.stringify(ST));
} catch (_) {} }; now ? go() : (saveT = setTimeout(go, 300)); }
Object.entries(ST.t).forEach(([i, t]) => { if (inter[i]) inter[i].textContent = t; });
ST.on.forEach(i => inter[i] && inter[i].classList.add('on'));

/* ---------- marking ---------- */
const norm = s => (s || '').toLowerCase().replace(/[×*]/g, 'x').replace(/&/g, ' and ').replace(/[^a-z0-9= ]/g, ' ').replace(/\s+/g, ' ').trim();
const ns = s => norm(s).replace(/ /g, '');
function lev(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9; let p = [...Array(n + 1).keys()];
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
const V = {
  input: ['keyboard', 'mouse', 'microphone', 'mic', 'scanner', 'webcam', 'camera', 'touchpad', 'trackpad', 'joystick', 'touchscreen', 'touch screen', 'graphics tablet', 'controller'],
  output: ['monitor', 'screen', 'printer', 'speaker', 'headphone', 'headset', 'projector', 'whiteboard', 'earphone'],
  reason: s => /organi|tidy|neat|find|quick|fast|easy|easi|together|similar|group|lose|lost|order|search|sort|messy/.test(norm(s)),
  strname: s => /^\s*["“”'‘’].*[a-z].*["“”'‘’]\s*$/i.test(s),
  num: s => /^\s*\d{1,3}\s*$/.test(s),
  storage: ['hard drive', 'hard disk', 'hdd', 'ssd', 'usb', 'flash', 'memory card', 'sd card', 'cd', 'dvd', 'cloud', 'external drive', 'memory stick', 'pen drive'],
  ictwhy: s => /work|learn|study|school|communicat|share|sharing|information|problem|solve|create|manage|anywhere|everyday|daily|connect|talk|chat|email|faster|quick|easy|easier|help|organis|organiz|store|find/.test(norm(s)),
  varwhy: s => /store|keep|save|hold|data|update|change|use|reuse|flexible|remember|calculat|value|result|information/.test(norm(s)),
  funcdiff: s => /return|value|result|action|calculat|output|display|does not|doesn ?t/.test(norm(s)),
  autoben: s => /time|effort|accura|faster|fast|quick|cost|cheap|error|mistake|safe|danger|productiv|efficien|repeat|24|tired|rest|money|consisten|reliab|precis/.test(norm(s)),
  teach: s => /image|sound|picture|photo|recogn|classif|clap|voice|cat|dog|face|object|gesture|predict|maths|number|pose|animal|fruit|sort/.test(norm(s)),
  posneg: s => /positive|negative|zero|sign|greater|bigger|more than|less than|above|below|check|whether/.test(norm(s)),
  sorted: s => /unsort|not sort|isn ?t sort|is not sort|not in order|no order|not ordered|random|mix|jumbled|not arranged|in order|sort/.test(norm(s)) && !/^\s*(it )?(is )?sorted\s*$/.test(norm(s)),
};
function blankOK(el) {
  const t = el.textContent.trim(); if (!t) return false;
  const acc = el.dataset.acc || '';
  if (acc.startsWith('v:')) { const v = V[acc.slice(2)]; if (!v) return t.length > 1; return Array.isArray(v) ? v.some(x => ns(t).includes(ns(x))) : v(t); }
  const u = ns(t);
  return [el.dataset.a, ...acc.split('|')].filter(Boolean).map(ns).some(c => c === u || (/^[a-z]+$/.test(c) && c.length >= 5 && lev(c, u) <= (c.length >= 9 ? 2 : 1)));
}
function items(pg) {
  const bd = pg.querySelector('.bd'), out = [];
  bd.querySelectorAll('.bl[data-a]').forEach(el => { if (el.dataset.a) out.push({type:'bl', el}); });
  bd.querySelectorAll('.opts').forEach(el => out.push({type:'opts', el}));
  bd.querySelectorAll('.tt tr').forEach(el => { if (el.querySelector('.tk[data-ok]')) out.push({type:'row', el}); });
  return out;
}
const answered = it => it.type === 'bl' ? !!it.el.textContent.trim() : !!it.el.querySelector('.on');
function clearMarks(pg) {
  pg.querySelectorAll('.ok,.bad,.right').forEach(e => e.classList.remove('ok', 'bad', 'right'));
  pg.querySelector('.ex').classList.remove('checked');
  pg.querySelectorAll('.bd .bl').forEach(b => b.setAttribute('contenteditable', 'true'));
}
function mark(u, quiet, left = 0) {
  const pg = els[pracIdx(u)], its = items(pg); let s = 0;
  clearMarks(pg);
  its.forEach(it => {
    let ok;
    if (it.type === 'bl') { ok = blankOK(it.el); it.el.classList.add(ok ? 'ok' : 'bad'); }
    else { const c = it.el.querySelector('.on'), r = it.el.querySelector('[data-ok]'); ok = !!c && c === r;
      if (c) c.classList.add(ok ? 'ok' : 'bad'); if (!ok) r.classList.add('right'); }
    if (ok) s++;
  });
  pg.querySelector('.ex').classList.add('checked');
  pg.querySelectorAll('.bd .bl').forEach(b => b.setAttribute('contenteditable', 'false'));
  ST.res[u] = {s, t:its.length}; save(true); refresh();
  if (!quiet) {
    const pc = Math.round(s / its.length * 100);
    toast(`Unit ${u}: ${s} / ${its.length} (${pc}%). ${msg(pc)}`);
    if (pc >= 80) confetti();
    if (allDone() && !ST.certShown) {
      ST.certShown = 1; ST.certDate = new Date().toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'}); save(true);
      setTimeout(() => { confetti(); showCert(); }, 1700);
      if (!ST.autoSent) { ST.autoSent = 1; save(true); sendResults(true); }
    }
  }
}
const msg = pc => pc >= 90 ? 'Outstanding!' : pc >= 75 ? 'Great work!' : pc >= 50 ? 'Good effort: look at the red answers.' : 'Keep practising: read the notes again.';

/* ---------- clicks on exercise parts ---------- */
document.addEventListener('click', e => {
  const chk = e.target.closest('.chk');
  if (chk) { onCheck(chk); return; }
  const lo = e.target.closest('.lab-open');
  if (lo) { if (window.LABUI) window.LABUI.open(+lo.dataset.c); return; }
  if (e.target.closest('.send-res')) { sendResults(); return; }
  if (e.target.closest('.open-cert')) { showCert(); return; }
  if (e.target.closest('.edit-name')) { openModal(); return; }
  if (e.target.closest('.checked')) return;
  const o = e.target.closest('.opt');
  if (o) { const wasOn = o.classList.contains('on'); o.parentElement.querySelectorAll('.opt').forEach(x => x.classList.remove('on')); if (!wasOn) o.classList.add('on'); save(); clearNeed(o); return; }
  const t = e.target.closest('.tk');
  if (t) { const wasOn = t.classList.contains('on'); t.parentElement.querySelectorAll('.tk').forEach(x => x.classList.remove('on')); t.classList.toggle('on', !wasOn); save(); clearNeed(t); return; }
});
document.addEventListener('click', e => { // stars stay usable after checking
  const s = e.target.closest('.star'); if (!s) return;
  const n = +s.dataset.s, g = [...s.parentElement.children], cur = g.filter(x => x.classList.contains('on')).length;
  g.forEach((x, i) => x.classList.toggle('on', i < (cur === n ? 0 : n))); save(); refresh();
});
const armed = new WeakMap();
function onCheck(btn) {
  const u = +btn.dataset.u, pg = els[pracIdx(u)];
  if (pg.querySelector('.ex.checked')) { clearMarks(pg); delete ST.res[u]; save(true); refresh(); toast('Fix your answers, then press Check my answers again.'); return; }
  pg.querySelectorAll('.need').forEach(x => x.classList.remove('need'));
  const miss = items(pg).filter(it => !answered(it));
  if (miss.length) {
    miss.forEach(it => it.el.classList.add('need'));
    toast(`Answer every question first: ${miss.length} still to do (outlined in orange). Then press Check my answers.`);
    return;
  }
  mark(u);
}
function clearNeed(el) {
  const pg = el.closest('.pg'); if (!pg) return;
  pg.querySelectorAll('.need').forEach(x => { if (x.classList.contains('bl') ? x.textContent.trim() : x.querySelector('.on')) x.classList.remove('need'); });
}
document.addEventListener('input', e => { if (e.target.closest('.bl')) { save(); clearNeed(e.target); } });
document.addEventListener('keydown', e => { if (e.target.classList && e.target.classList.contains('bl') && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });

/* ---------- everything that fills in by itself ---------- */
const fmt = s => `0:${String(Math.min(60, s)).padStart(2, '0')}`.replace('0:60', '1:00');
function refresh() {
  $$('.js-name').forEach(e => e.textContent = ST.name || '');
  $$('.js-class').forEach(e => e.textContent = ST.cls || '');
  $('#nameChip') && ($('#nameChip').textContent = ST.name ? ST.name.split(' ')[0] : 'Me');
  let done = 0, tot = 0, max = 0, any = 0;
  UNITS.forEach((U, i) => {
    const u = i + 1, sec = ST.notes[u] || 0, r = ST.res[u], read = sec >= 60;
    const pg = els[pracIdx(u)];
    // practice footer
    pg.querySelector('.sc').textContent = r ? r.s : '–';
    pg.querySelector('.pc').textContent = r ? ` · ${Math.round(r.s / r.t * 100)}%` : '';
    const btn = pg.querySelector('.chk');
    if (btn) { if (!btn.classList.contains('warn')) btn.querySelector('span').textContent = r ? 'Try again' : 'Check my answers';
    btn.classList.toggle('again', !!r); }
    // tracker
    const nr = $(`[data-tr="nr"][data-u="${u}"]`), pd = $(`[data-tr="pd"][data-u="${u}"]`), sc = $(`[data-tr="sc"][data-u="${u}"]`);
    if (nr) nr.innerHTML = read ? '<span class="tick">✓</span>' : `<span class="mini"><i style="width:${sec / 60 * 100}%"></i></span><small>${fmt(sec)}</small>`;
    if (pd) pd.innerHTML = r ? '<span class="tick">✓</span>' : '';
    if (sc) sc.textContent = r ? `${r.s} / ${r.t}` : `– / ${U.total}`;
    const conf = pg.querySelectorAll('.conf .star.on').length;
    $$(`[data-tr="cf"][data-u="${u}"] .rstar`).forEach((x, k) => x.classList.toggle('on', k < conf));
    // notes badge
    const nb = els[notesIdx(u)].querySelector('.nb');
    nb.classList.toggle('done', read); nb.querySelector('b').style.width = Math.min(100, sec / 60 * 100) + '%';
    nb.querySelector('span').textContent = read ? '✓ Notes read' : `Reading ${fmt(sec)}`;
    // certificate
    const cb = $(`[data-cb="${u}"]`), cs = $(`[data-cs="${u}"]`);
    if (cb) cb.style.width = r ? (r.s / r.t * 100) + '%' : '0';
    if (cs) cs.textContent = r ? `${r.s} / ${r.t}` : `– / ${U.total}`;
    done += read + !!r; if (r) { tot += r.s; max += r.t; any++; }
  });
  if (LABU) { const L = ST.lab || {}; $$('.labst').forEach(e => { const c = +e.dataset.c, s = L[c]; e.textContent = s && s.tested ? `${s.score} / 3${s.score === 3 ? ' ✓' : ''}` : (s && s.prog && s.prog.length ? 'In progress' : 'Not started'); e.className = 'labst' + (s && s.tested ? (s.score === 3 ? ' full' : ' part') : ''); }); }
  $$('.js-prog').forEach(e => e.textContent = `${done} of ${2 * UNITS.length} tasks done`);
  $$('.js-progbar').forEach(e => e.style.width = (done / (2 * UNITS.length) * 100) + '%');
  const pct = any ? Math.round(tot / max * 100) : 0;
  $$('.js-total').forEach(e => e.textContent = any ? tot : '–');
  $$('.js-max').forEach(e => e.textContent = any ? max : UNITS.reduce((x, U) => x + U.total, 0));
  $$('.js-pct').forEach(e => e.textContent = any ? `${pct}%` : '');
  const nStars = !any ? 0 : pct >= 85 ? 3 : pct >= 60 ? 2 : 1;
  $$('.bigstars .rstar').forEach((x, k) => x.classList.toggle('on', k < nStars));
  const T3 = totals();
  $$('.js-certlbl').forEach(e => e.textContent = allDone() ? 'My certificate' : `Certificate (${T3.c} of ${UNITS.length})`);
  $$('.open-cert').forEach(e => e.classList.toggle('locked', !allDone()));
  $$('.js-msg').forEach(e => e.textContent = !any ? 'Complete the practice pages to see your results here.'
    : any < UNITS.length ? `You have checked ${any} of ${UNITS.length} practice pages. Keep going, ${ST.name ? ST.name.split(' ')[0] : 'superstar'}!`
    : pct >= 85 ? 'Revision champion! You are ready for your ICT exam.' : pct >= 60 ? 'Well done! Revise the units with the lowest scores once more.' : 'Good start! Read the notes again and try the practice pages once more.');
}

/* ---------- results: email (FormSubmit) + certificate ---------- */
const EMAIL = 'sarahinoubli@gmail.com'; // after activating FormSubmit, you may replace this with your FormSubmit alias
const SHORT = B.SHORT;
const UCOL = ['#1d5fd0', '#f08a12', '#d6337a', '#2f9e3c', '#7b4ddb', '#1d5fd0', '#f08a12', '#d6337a'];
const SANDBOX = () => !!(window.claude && window.claude.use) || /claude/i.test(location.hostname);
const allDone = () => UNITS.every((_, i) => ST.res[i + 1]);
function totals() { let s = 0, t = 0, c = 0, nr = 0;
  UNITS.forEach((U, i) => { const r = ST.res[i + 1]; if (r) { s += r.s; t += r.t; c++; } if ((ST.notes[i + 1] || 0) >= 60) nr++; });
  return {s, t, c, nr, pct:t ? Math.round(s / t * 100) : 0}; }
const gradeWord = p => p >= 90 ? 'Outstanding' : p >= 75 ? 'Excellent' : p >= 60 ? 'Very good' : p >= 40 ? 'Good effort' : 'Completed';
function sendStatus(t, cls) { $$('.js-sendst').forEach(e => { e.textContent = t; e.classList.remove('ok', 'err'); if (cls) e.classList.add(cls); }); }
let sending = false;
async function sendResults(auto) {
  if (sending) return; if (!ST.name) { openModal && openModal(); return; }
  const T = totals(); if (!T.c) { sendStatus('Check at least one practice page first.', 'err'); return; }
  sending = true; $$('.send-res').forEach(b => b.disabled = true); sendStatus('Sending your results…');
  const body = {_subject:`Year 9 ICT revision booklet: ${ST.name} (${ST.cls}) – ${T.s}/${T.t} (${T.pct}%)`, _template:'table', _captcha:'false',
    Student:ST.name, Class:ST.cls, 'Total score':`${T.s} / ${T.t}`, Percentage:`${T.pct}%`, 'Practice pages checked':`${T.c} of ${UNITS.length}`,
    'Notes pages read':`${T.nr} of ${UNITS.length}`, Certificate:allDone() ? `Earned (${gradeWord(T.pct)})` : 'Not yet'};
  UNITS.forEach((U, i) => { const r = ST.res[i + 1]; body[`Unit ${i + 1}: ${SHORT[i]}`] = r ? `${r.s} / ${r.t}` : 'not checked yet'; });
  body['Sent at'] = new Date().toLocaleString('en-GB');
  try {
    const res = await fetch('https://formsubmit.co/ajax/' + EMAIL, {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body:JSON.stringify(body)});
    const j = await res.json().catch(() => ({}));
    if (!res.ok || String(j.success) === 'false') throw new Error(j.message || res.status);
    ST.sent = new Date().toLocaleString('en-GB', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}); ST.sentScore = `${T.s} / ${T.t}`; save(true);
    sendStatus(`Sent to Mrs Sarra ✓ (${T.s} / ${T.t})`, 'ok'); if (!auto) toast('Your results were sent to Mrs Sarra ✓');
  } catch (err) {
    sendStatus(SANDBOX() ? 'Sending works when you open the booklet from your school link.' : "Couldn't send right now. Check your internet and try again.", 'err');
  } finally { sending = false; setTimeout(() => $$('.send-res').forEach(b => b.disabled = false), 2500); }
}
const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
function rr(x, a, b, w, h, r, fill) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fillStyle = fill; x.fill(); }
function circ(x, a, b, r, fill) { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fillStyle = fill; x.fill(); }
function txt(x, t, a, b, font, fill) { x.font = font; x.fillStyle = fill; x.fillText(t, a, b); }
function star(x, cx, cy, r, on) { x.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * .45 : r, ang = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)); } x.closePath();
  x.fillStyle = on ? '#ffc83d' : '#fff'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#e0a800'; x.lineJoin = 'round'; x.stroke(); }
async function drawCert() {
  try { await Promise.all(["800 62px 'Baloo 2'", "700 26px Nunito"].map(f => document.fonts.load(f))); } catch (_) {}
  const bg = await loadImg('img/certificate.jpg'), W = bg ? bg.naturalWidth : 1491, H = bg ? bg.naturalHeight : 1055, S = 2;
  const c = document.createElement('canvas'); c.width = W * S; c.height = H * S;
  const x = c.getContext('2d'); x.scale(S, S); x.imageSmoothingQuality = 'high';
  if (bg) x.drawImage(bg, 0, 0, W, H);
  // name inside the gold box, above the dashed line (box ≈ x 410–1295, y 437–545; dashes at y 520)
  const nm = ST.name || ''; let fs = 66;
  x.font = `800 ${fs}px 'Baloo 2'`; while (x.measureText(nm).width > 760 && fs > 30) { fs -= 2; x.font = `800 ${fs}px 'Baloo 2'`; }
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#0f2d6b';
  x.fillText(nm, 852, 507);
  return c;
}
let certCanvas = null;
async function showCert() {
  if (!allDone()) { toast(`Finish all ${UNITS.length} practice pages to unlock your certificate (${totals().c} of ${UNITS.length} done).`); return; }
  $('#toast').classList.remove('show');
  certCanvas = await drawCert(); $('#certImg').src = certCanvas.toDataURL('image/png');
  $$('.js-first').forEach(e => e.textContent = ST.name.split(' ')[0]);
  $('#cPrint').style.display = SANDBOX() ? 'none' : '';
  $('#certModal').classList.remove('hidden');
}
const certOpen = () => !$('#certModal').classList.contains('hidden');
$('#cmX').onclick = () => $('#certModal').classList.add('hidden');
$('#cPrint').onclick = () => { const cp = $('#certPrint'); cp.innerHTML = ''; const im = new Image(); im.src = $('#certImg').src; cp.appendChild(im);
  document.body.classList.add('pcert'); setTimeout(() => { try { window.print(); } catch (_) {} setTimeout(() => document.body.classList.remove('pcert'), 1500); }, 200); };
addEventListener('afterprint', () => document.body.classList.remove('pcert'));
let jspdfP = null;
const getJsPDF = () => jspdfP || (jspdfP = new Promise((res, rej) => {
  if (window.jspdf) return res(window.jspdf.jsPDF);
  const s = document.createElement('script'); s.src = 'lib/jspdf.umd.min.js';
  s.onload = () => window.jspdf ? res(window.jspdf.jsPDF) : rej(); s.onerror = () => { jspdfP = null; rej(); }; document.head.appendChild(s);
}));
$('#cDown').onclick = async e => {
  const btn = e.currentTarget, label = btn.textContent; btn.disabled = true; btn.textContent = 'Making your PDF…';
  const fn = `Y9-ICT-certificate-${(ST.name || 'student').replace(/[^a-z0-9]+/gi, '-')}.pdf`;
  try {
    const c = certCanvas || await drawCert(), J = await getJsPDF();
    const doc = new J({orientation:'landscape', unit:'mm', format:'a4'});
    doc.setFillColor(255, 255, 255); doc.rect(0, 0, 297, 210, 'F');
    const h = Math.min(210, 297 * c.height / c.width), w = h * c.width / c.height; doc.addImage(c.toDataURL('image/jpeg', .92), 'JPEG', (297 - w) / 2, (210 - h) / 2, w, h);
    doc.setProperties({title:`Certificate – ${ST.name}`, author:'Mrs Sarra Ben Amara'});
    if (window.claude && window.claude.use) {
      const d = await window.claude.use('downloads');
      if (d) { try { await d.save({filename:fn, data:doc.output('blob')}); toast('Certificate saved as PDF ✓'); } catch (err) { if (!err || err.code !== 'declined') toast("Couldn't save the PDF here."); } return; }
    }
    doc.save(fn); toast('Certificate saved as PDF ✓');
  } catch (_) { toast("Couldn't make the PDF. Check your internet and try again."); }
  finally { btn.disabled = false; btn.textContent = label; }
};

/* ---------- print mode (PDF) ---------- */
if (PRINT) {
  document.body.classList.add('print'); if (location.hash === '#print-answers') document.body.classList.add('ans');
  const pl = $('#printlist'); els.forEach((e, i) => { const w = document.createElement('div'); w.className = 'pp'; w.appendChild(e); pl.appendChild(w); });
  refresh(); $('#loader').remove();
} else {
/* ---------- flip engine ---------- */
let mode = '', leaves = [], L = 0, n = 0, cp = 0, busy = false, pw = 400, ph = 566, ov = 8;
const INTER = '.bl,.opt,.tk,.star,.hot,button,a,input';
const stkL = document.createElement('div'), stkR = document.createElement('div');
stkL.className = 'stk l'; stkR.className = 'stk r';

function fit() {
  const W = innerWidth, H = innerHeight - 76 - 40;
  const spread = W >= 720 && W / H > 1.05;
  ph = H; pw = ph / 1.4142;
  const room = W - (spread ? 170 : (W < 720 ? 30 : 150));
  if ((spread ? 2 : 1) * pw > room) { pw = room / (spread ? 2 : 1); ph = pw * 1.4142; }
  ov = Math.max(4, Math.round(pw * .016));
  const r = document.documentElement.style;
  r.setProperty('--pw', pw + 'px'); r.setProperty('--ph', ph + 'px'); r.setProperty('--s', pw / 1055);
  r.setProperty('--ov', ov + 'px'); r.setProperty('--hx', (pw + ov) / 1055); r.setProperty('--hy', (ph + 2 * ov) / 1491);
  const m = spread ? 'spread' : 'single';
  if (m !== mode) { mode = m; build(); }
  book.classList.toggle('small', mode === 'single' && pw < 600);
  settle();
}
function face(cls, idx) {
  const f = document.createElement('div'); f.className = 'face ' + cls;
  if (idx != null && els[idx]) { f.appendChild(els[idx]); if (P[idx].hard) f.classList.add('board'); if (P[idx].html && P[idx].hard) f.classList.add('endface'); }
  const s = document.createElement('i'); s.className = 'sh8'; f.appendChild(s); return f;
}
function build() {
  book.innerHTML = ''; leaves = []; book.className = mode; book.append(stkL, stkR);
  if (mode === 'spread') { L = Math.ceil(N / 2); for (let i = 0; i < L; i++) { const lf = document.createElement('div'); lf.className = 'leaf' + (P[2 * i].hard ? ' hard' : ''); lf.append(face('front', 2 * i), face('back', 2 * i + 1)); leaves.push(lf); } n = Math.floor((cp + 1) / 2); }
  else { L = N; for (let i = 0; i < L; i++) { const lf = document.createElement('div'); lf.className = 'leaf' + (P[i].hard ? ' hard' : ''); lf.append(face('front', i)); leaves.push(lf); } n = cp; }
  leaves.forEach(l => book.appendChild(l));
}
const shiftFor = k => mode !== 'spread' ? 0 : k === 0 ? -pw / 2 : k >= L ? pw / 2 : 0;
function edges(k, dir) {
  if (k <= 0) return 'none';
  const a = []; for (let i = 1; i <= k; i++) a.push(`${dir * i}px ${i * .55}px 0 ${i % 2 ? '#dcd8cc' : '#fbfaf5'}`);
  a.push(`${dir * k}px ${k * .55 + 6}px 14px rgba(0,0,0,.4)`); return a.join(',');
}
function stacks(k) {
  const paper = mode === 'spread' ? L - 2 : N - 4;
  if (mode === 'spread') {
    const right = Math.max(0, Math.min(paper, L - 1 - k)), left = Math.max(0, Math.min(paper, k - 1));
    stkR.style.display = k >= L ? 'none' : ''; stkL.style.display = k <= 0 ? 'none' : '';
    stkR.style.boxShadow = edges(Math.round(right / paper * 12), 1); stkL.style.boxShadow = edges(Math.round(left / paper * 12), -1);
  } else {
    stkL.style.display = 'none'; const right = Math.max(0, N - 2 - k);
    stkR.style.display = k >= N - 1 ? 'none' : ''; stkR.style.boxShadow = edges(Math.round(right / N * 12), 1);
  }
}
function settle() {
  leaves.forEach((l, i) => { l.style.transition = 'none'; l.style.transform = `rotateY(${i < n ? -180 : 0}deg)`; l.style.zIndex = i < n ? i + 2 : L - i + 2;
    const vis = mode === 'spread' ? Math.abs(i - n) <= 2 || Math.abs(i - (n - 1)) <= 1 : Math.abs(i - n) <= 1; l.style.visibility = vis ? '' : 'hidden';
    const live = mode === 'spread' ? (i === n || i === n - 1) : i === n; l.style.pointerEvents = live ? '' : 'none'; });
  book.style.transform = `translateX(${shiftFor(n)}px)`;
  stacks(n);
  cp = mode === 'spread' ? (n === 0 ? 0 : Math.min(2 * n - 1, N - 1)) : n;
  $('#lbl').textContent = mode === 'spread' ? (n === 0 ? `1 / ${N}` : n >= L ? `${N} / ${N}` : `${2 * n}–${2 * n + 1} / ${N}`) : `${n + 1} / ${N}`;
  $('#prev').disabled = n <= 0; $('#next').disabled = n >= maxN();
}
const maxN = () => mode === 'spread' ? L : L - 1;
function animate(i, deg, nn, dur) {
  const hard = leaves[i].classList.contains('hard'); dur = dur || (hard ? 950 : 750);
  busy = true; const lf = leaves[i];
  [i - 1, i, i + 1, i + 2].forEach(k => leaves[k] && (leaves[k].style.visibility = ''));
  lf.style.zIndex = 999; lf.classList.add('moving');
  lf.style.transition = `transform ${dur}ms ${hard ? 'cubic-bezier(.45,.05,.3,1)' : 'cubic-bezier(.35,.05,.25,1)'}`;
  requestAnimationFrame(() => { lf.style.transform = `rotateY(${deg}deg)`; book.style.transform = `translateX(${shiftFor(nn)}px)`; stacks(nn); });
  rustle(hard);
  setTimeout(() => { lf.classList.remove('moving'); lf.querySelectorAll('.sh8').forEach(s => s.style.opacity = ''); n = nn; busy = false; settle(); }, dur + 20);
}
function flip(dir) {
  if (busy || modalOpen()) return; if (dir > 0 && n >= maxN()) return; if (dir < 0 && n <= 0) return;
  animate(dir > 0 ? n : n - 1, dir > 0 ? -180 : 0, n + dir);
}
function jump(page) {
  closeOv(); const nn = mode === 'spread' ? Math.floor((page + 1) / 2) : page;
  if (Math.abs(nn - n) === 1) return flip(nn - n);
  if (nn === n) return;
  book.style.transition = 'opacity .25s, transform .7s'; book.style.opacity = 0; rustle();
  setTimeout(() => { n = nn; settle(); book.style.opacity = 1; }, 260);
}

/* drag to turn */
let drag = null;
book.addEventListener('pointerdown', e => {
  if (busy || e.target.closest(INTER) || e.button > 0) return;
  const r = book.getBoundingClientRect(), mid = r.left + r.width / 2; let dir = e.clientX >= mid ? 1 : -1;
  const onOv = !!e.target.closest('.ansov');
  if (!onOv) { if (dir > 0 && n >= maxN()) return; if (dir < 0 && n <= 0) return; }
  else if ((dir > 0 && n >= maxN()) || (dir < 0 && n <= 0)) dir = -dir;
  drag = {tgt:e.target, dir, i:dir > 0 ? n : n - 1, x0:e.clientX, moved:false, p:0, edge:dir > 0 ? (r.right - e.clientX) / pw : (e.clientX - r.left) / pw, id:e.pointerId};
  book.setPointerCapture(e.pointerId);
});
book.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x0;
  if (!drag.moved && Math.abs(dx) < 8) return;
  const lf = leaves[drag.i];
  if (!drag.moved) { drag.moved = true; [drag.i - 1, drag.i + 1, drag.i + 2].forEach(k => leaves[k] && (leaves[k].style.visibility = '')); lf.style.zIndex = 999; lf.style.transition = 'none'; }
  const p = Math.max(0, Math.min(1, (drag.dir > 0 ? -dx : dx) / (pw * 1.3)));
  drag.p = p;
  lf.style.transform = `rotateY(${drag.dir > 0 ? -180 * p : -180 * (1 - p)}deg)`;
  lf.querySelectorAll('.sh8').forEach(s => s.style.opacity = Math.sin(Math.PI * p));
});
const endDrag = e => {
  if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
  if (!d.moved) { if (d.tgt && d.tgt.closest && d.tgt.closest('.ansov')) { openZoom([n]); return; } if (d.edge < 0.3) flip(d.dir); return; }
  const done = d.p > 0.22;
  animate(d.i, done ? (d.dir > 0 ? -180 : 0) : (d.dir > 0 ? 0 : -180), done ? n + d.dir : n, Math.max(250, 600 * (done ? 1 - d.p : d.p)));
};
book.addEventListener('pointerup', endDrag); book.addEventListener('pointercancel', endDrag);

/* sound */
let ac = null, snd = true;
function rustle(hard) {
  if (!snd) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const len = ac.sampleRate * (hard ? .22 : .32), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) { const t = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * t), hard ? 3 : 1.6) * (0.6 + 0.4 * Math.random()); }
    const src = ac.createBufferSource(); src.buffer = buf;
    const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = hard ? 700 : 2400; bp.Q.value = hard ? 1.2 : .6;
    const g = ac.createGain(); g.gain.value = hard ? .45 : .22;
    src.connect(bp).connect(g).connect(ac.destination); src.start();
  } catch (_) {}
}

/* overlays */
let zoomBack = [];
function closeOv() {
  if ($('#ovZoom').classList.contains('show')) { zoomBack.forEach(([el, parent, before]) => { el.style.transform = ''; parent.insertBefore(el, before); }); zoomBack = []; $('#zw').innerHTML = ''; }
  $$('.ov').forEach(o => o.classList.remove('show'));
}
$$('[data-close]').forEach(b => b.onclick = closeOv);
$('#thumbs').innerHTML = P.map((p, i) => `<button data-p="${i}"><span class="tm${p.img ? '' : ' html'}">${p.img ? `<img src="img/${p.img}.jpg" alt="" loading="lazy">` : p.t}</span>${i + 1} · ${p.t}</button>`).join('');
$('#thumbs').onclick = e => { const b = e.target.closest('[data-p]'); if (b) jump(+b.dataset.p); };
$('#bPages').onclick = () => { $$('#thumbs button').forEach(b => b.classList.toggle('cur', +b.dataset.p === cp || (mode === 'spread' && +b.dataset.p === cp + 1 && n > 0 && n < L))); $('#ovPages').classList.add('show'); };
const visible = () => mode === 'spread' ? [2 * n - 1, 2 * n].filter(i => i >= 0 && i < N) : [n];
function openZoom(idx) {
  const zw = $('#zw'), small = innerWidth < 700, w = small ? 760 : Math.min(innerWidth - 16, 1055);
  zw.style.alignItems = w > innerWidth - 16 ? 'flex-start' : 'center';
  $('#zt').textContent = idx.map(i => P[i].t).join('  ·  ') + (small ? '  (scroll and pinch to zoom)' : '');
  idx.forEach(i => { const el = els[i]; zoomBack.push([el, el.parentNode, el.nextSibling]);
    const box = document.createElement('div'); box.className = 'zp'; box.style.width = w + 'px'; box.style.height = (w * 1491 / 1055) + 'px';
    el.style.transform = `scale(${w / 1055})`; box.appendChild(el); zw.appendChild(box); });
  $('#ovZoom').classList.add('show'); $('#ovZoom').scrollTop = 0; $('#ovZoom').scrollLeft = 0;
}
$('#bZoom').onclick = () => openZoom(visible());
$('#bSnd').onclick = e => { snd = !snd; e.currentTarget.classList.toggle('on', snd); $('#sw').style.display = snd ? '' : 'none'; };
$('#bFull').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (_) {} };
$('#bToc').onclick = () => jump(2);
$('#bFirst').onclick = () => jump(0);
$('#bLast').onclick = () => jump(N - 1);
$('#bName').onclick = () => openModal();
$('#prev').onclick = () => flip(-1); $('#next').onclick = () => flip(1);
let clr = 0;
$('#bClear').onclick = e => {
  if (!clr) { clr = 1; e.currentTarget.textContent = 'Tap again to clear everything'; setTimeout(() => { clr = 0; e.currentTarget.textContent = 'Clear all my answers'; }, 3000); return; }
  resetAnswers(); clr = 0; e.currentTarget.textContent = 'Cleared';
};
function resetAnswers() {
  inter.forEach(x => { if (x.classList.contains('bl')) x.textContent = ''; x.classList.remove('on'); });
  UNITS.forEach((_, i) => clearMarks(els[pracIdx(i + 1)]));
  ST.res = {}; ST.notes = {}; ST.lab = {}; ST.certShown = 0; ST.autoSent = 0; ST.sent = ''; ST.certDate = ''; save(true); refresh(); sendStatus('');
}
addEventListener('keydown', e => {
  if (e.target.isContentEditable || e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') { closeOv(); $('#certModal').classList.add('hidden'); }
  if ($('.ov.show') || modalOpen() || certOpen() || (window.LABUI && window.LABUI.isOpen())) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') flip(1);
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') flip(-1);
});

/* name pop-up */
const modal = $('#modal');
function modalOpen() { return !modal.classList.contains('hidden'); }
function openModal() {
  $('#inName').value = ST.name; $('#inClass').value = ST.cls; $('#nameErr').textContent = '';
  $('#newStudent').style.display = ST.name ? '' : 'none';
  modal.classList.remove('hidden'); setTimeout(() => $('#inName').focus(), 50);
}
$('#nameForm').onsubmit = e => {
  e.preventDefault();
  const nm = $('#inName').value.trim().replace(/\s+/g, ' '), cl = $('#inClass').value.trim().toUpperCase();
  if (nm.length < 2) { $('#nameErr').textContent = 'Please type your name.'; $('#inName').focus(); return; }
  if (!cl) { $('#nameErr').textContent = 'Please type your class, e.g. 9A.'; $('#inClass').focus(); return; }
  const first = !ST.name; ST.name = nm; ST.cls = cl; save(true); refresh();
  modal.classList.add('hidden');
  if (first) { toast(`Hello ${nm.split(' ')[0]}! Turn the cover to begin.`); setTimeout(() => n === 0 && flip(1), 900); }
};
let fresh = 0;
$('#newStudent').onclick = e => {
  if (!fresh) { fresh = 1; e.currentTarget.textContent = 'Tap again: this clears all answers on this device'; setTimeout(() => { fresh = 0; e.currentTarget.textContent = "I'm a different student: start a fresh booklet"; }, 3500); return; }
  fresh = 0; resetAnswers(); ST.name = ''; ST.cls = ''; save(true); refresh(); openModal(); jump(0);
};

/* notes reading timer: 1 minute on a notes page = read */
setInterval(() => {
  if (document.hidden || (window.LABUI && window.LABUI.isOpen()) || modalOpen() || certOpen() || $('#ovPages').classList.contains('show') || busy) return;
  const vis = $('#ovZoom').classList.contains('show') ? zoomBack.map(z => els.indexOf(z[0])) : visible();
  let changed = false;
  vis.forEach(i => { const u = P[i] && P[i].notes; if (!u) return; const s = ST.notes[u] || 0;
    if (s < 60) { ST.notes[u] = s + 1; changed = true; if (s + 1 === 60) toast(`Unit ${u} notes: marked as read ✓`); } });
  if (changed) { save(); refresh(); }
}, 1000);

/* toast + confetti */
let tT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => el.classList.remove('show'), 3800); }
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('#confetti'), cols = ['#ffc83d', '#1d4fb8', '#e03131', '#2f9e3c', '#7b4ddb', '#ff8c1a'];
  for (let i = 0; i < 70; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + 'vw'; s.style.background = cols[i % cols.length];
    s.style.animationDelay = Math.random() * .5 + 's'; s.style.animationDuration = 1.8 + Math.random() * 1.4 + 's'; s.style.transform = `rotate(${Math.random() * 360}deg)`; c.appendChild(s); }
  setTimeout(() => c.innerHTML = '', 3800);
}

let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 120); });
UNITS.forEach((_, i) => { if (ST.res[i + 1]) mark(i + 1, true); });
refresh(); fit();
if (ST.sent) sendStatus(`Last sent to Mrs Sarra: ${ST.sent} (${ST.sentScore})`, 'ok');

/* Flowgorithm Lab */
function labResult(allPass) {
  const L = ST.lab || {}, ids = B.LAB.map(c => c.id), done = ids.every(id => L[id] && L[id].tested);
  const s = ids.reduce((t, id) => t + ((L[id] && L[id].score) || 0), 0);
  if (done) ST.res[LABU] = {s, t: 3 * ids.length}; save(true); refresh();
  toast(allPass ? 'All tests passed: 3 / 3 marks!' : 'Some tests failed: read the messages, fix your program and check again.');
  if (allPass) confetti();
  if (done && allDone() && !ST.certShown) {
    ST.certShown = 1; ST.certDate = new Date().toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'}); save(true);
    setTimeout(() => { window.LABUI.close(); confetti(); showCert(); }, 1800);
    if (!ST.autoSent) { ST.autoSent = 1; save(true); sendResults(true); }
  }
}
if (LABU && window.LabFactory) window.LABUI = window.LabFactory({ST, save, LAB: B.LAB, onResult: labResult, onClose: () => refresh()});

/* loader */
const first = [0, 2, 3].map(i => els[i] && els[i].querySelector('img')).filter(Boolean);
let got = 0, fin = false; const lb = $('#lbar');
const tickL = () => { got++; lb.style.width = (got / first.length * 100) + '%'; if (got >= first.length) finish(); };
function finish() { if (fin) return; fin = true; $('#loader').classList.add('done');
  if (!ST.name) setTimeout(openModal, 500); else { const h = $('#hint'); h.classList.remove('hide'); setTimeout(() => h.classList.add('hide'), 4500); } }
first.forEach(im => im.complete ? tickL() : (im.onload = im.onerror = tickL));
setTimeout(finish, 6000);
}
}
