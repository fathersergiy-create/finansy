'use strict';
/* =====================================================================
   Мои финансы — личный учёт. Все данные хранятся только на этом
   устройстве (localStorage). Суммы хранятся в грошах/центах (целые числа).
   Все надписи — в i18n.js (русский, украинский, английский, польский).
   ===================================================================== */
const KEY = 'my-finance-v1';
const APP_VERSION = '2026.12.24-14';   // меняется при каждом обновлении — видно внизу экрана «Ещё»
/* Об авторе — показывается в «Ещё → О программе». Пустые поля не показываются.
   telegram — имя пользователя без @, channel — адрес канала без @, email — адрес почты. */
const AUTHOR = { name: 'Serhii S.', telegram: 'sonus_divisor', channel: 'sonusdivisor', channelName: 'Sonus Divisor', email: '' };
const $ = s => document.querySelector(s);
const p2 = n => String(n).padStart(2, '0');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- язык ---------- */
let L = I18N.ru;
const t = (k, ...a) => { const v = L[k] ?? I18N.ru[k]; return typeof v === 'function' ? v(...a) : (v ?? k); };
const LOC = () => L.locale;
function detectLang() {
  for (const l of navigator.languages || [navigator.language || '']) {
    const c = String(l).slice(0, 2).toLowerCase();
    if (I18N[c]) return c;
    if (c === 'be') return 'ru';
  }
  return 'en';
}
function applyLang(lang) {
  L = I18N[lang] || I18N.ru;
  for (const k in fmts) delete fmts[k];
  document.documentElement.lang = lang;
}

/* ---------- валюты ---------- */
const CURRENCIES = ['PLN', 'UAH', 'EUR', 'USD', 'GBP', 'CHF', 'CZK', 'SEK', 'NOK', 'DKK', 'HUF', 'RON', 'CAD'];
const fmts = {};
function money(c, cur) {
  cur = cur || S.currency || 'PLN';
  if (!fmts[cur]) {
    try { fmts[cur] = new Intl.NumberFormat(LOC(), { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol', useGrouping: 'always' }); }
    catch (e) { fmts[cur] = new Intl.NumberFormat(LOC(), { style: 'currency', currency: cur }); }
  }
  return fmts[cur].format((c || 0) / 100);
}
const curSymbol = cur => money(0, cur).replace(/[\d\s,.  ]/g, '') || cur;
const accCur = a => (a && a.currency) || S.currency;
const curOf = id => accCur(accById(id));
/* Курс: сколько основной валюты стоит 1 единица cur. null — курс неизвестен */
function rate(cur) {
  const main = S.currency;
  if (!cur || cur === main) return 1;
  const man = S.rates?.manual?.[cur];
  if (man > 0) return man;
  const nbp = S.rates?.nbp || {};
  const pln = c => c === 'PLN' ? 1 : nbp[c];
  const a = pln(cur), b = pln(main);
  return a > 0 && b > 0 ? a / b : null;
}
/* Перевести сумму из валюты cur в основную */
const conv = (c, cur) => { const r = rate(cur); return r == null ? 0 : Math.round((c || 0) * r); };
/* Покупка в другой валюте: сколько примерно спишут со счёта в его валюте. 0 — курс неизвестен */
const estCharge = (amt, fromCur, toCur) => { const a = rate(fromCur), b = rate(toCur); return amt > 0 && a && b ? Math.round(amt * a / b) : 0; };
const missingRates = () => [...new Set(S.accounts.filter(a => !a.archived).map(accCur))].filter(c => rate(c) == null);
async function fetchRates(force) {
  const r = S.rates || (S.rates = { nbp: {}, manual: {}, date: null, fetched: 0 });
  if (!force && Date.now() - (r.fetched || 0) < 6 * 3600e3) return;
  try {
    const res = await fetch('https://api.nbp.pl/api/exchangerates/tables/A/?format=json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    const nbp = {}; j[0].rates.forEach(x => nbp[x.code] = x.mid);
    r.nbp = nbp; r.date = j[0].effectiveDate; r.fetched = Date.now();
    save(); render();
    if (force) toast(t('ratesUpdated'));
  } catch (e) { if (force) toast(t('ratesFail')); }
}

/* ---------- даты ---------- */
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function today() { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; }
const thisMonth = () => today().slice(0, 7);
const toDate = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d || 1); };
function shiftMonth(ym, d) { let [y, m] = ym.split('-').map(Number); m += d; while (m > 12) { m -= 12; y++; } while (m < 1) { m += 12; y--; } return `${y}-${p2(m)}`; }
const monthName = (m, y = 2000) => cap(new Date(y, m - 1, 1).toLocaleDateString(LOC(), { month: 'long' }));
const monthShort = m => cap(new Date(2000, m - 1, 1).toLocaleDateString(LOC(), { month: 'short' }));
function monthLabel(ym) { const [y, m] = ym.split('-').map(Number); return `${monthName(m, y)} ${y}`; }
function periodLabel(p) { return p.length === 4 ? t('yearLabel', p) : monthLabel(p); }
const dayLabel = ds => toDate(ds).toLocaleDateString(LOC(), { day: 'numeric', month: 'long', weekday: 'short' });
const shortDate = ds => toDate(ds).toLocaleDateString(LOC(), { day: 'numeric', month: 'short' });
function dateFor(y, m, day) { const last = new Date(y, m, 0).getDate(); return `${y}-${p2(m)}-${p2(Math.min(day, last))}`; }
function nextDate(cur, day) { let [y, m] = cur.split('-').map(Number); m++; if (m > 12) { m = 1; y++; } return dateFor(y, m, day); }
function firstDate(day) { const td = today(); const [y, m] = td.split('-').map(Number); const c = dateFor(y, m, day); return c >= td ? c : nextDate(c, day); }

/* ---------- суммы в полях ввода ---------- */
function parseAmt(s) {
  s = String(s || '').replace(/\s/g, '').replace(/[^\d,.\-]/g, '');
  if (s.includes(',') && s.includes('.')) s = s.replace(/,/g, '');   // 1,234.56
  s = s.replace(',', '.');
  if (!s) return 0;
  const n = parseFloat(s);
  return isFinite(n) ? Math.round(n * 100) : NaN;
}
const amtInput = c => c ? (c / 100).toFixed(2).replace('.', L.dec) : '';
const zero = () => '0' + L.dec + '00';

/* ---------- фото квитанций ----------
   Фото хранятся отдельно от записей (в IndexedDB — там больше места),
   а в памяти держится копия, чтобы показывать их без задержки. */
const PHOTOS = {};
let photoDB = null;
function openPhotoDB() {
  return photoDB || (photoDB = new Promise((res, rej) => {
    const r = indexedDB.open('finansy-photos', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('p');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
}
async function photoTx(mode, fn) {
  const db = await openPhotoDB();
  return new Promise((res, rej) => {
    const tr = db.transaction('p', mode), out = fn(tr.objectStore('p'));
    tr.oncomplete = () => res(out && out.result);
    tr.onerror = () => rej(tr.error);
  });
}
async function loadPhotos() {
  try {
    const db = await openPhotoDB();
    await new Promise((res, rej) => {
      const st = db.transaction('p').objectStore('p'), r = st.openCursor();
      r.onsuccess = () => { const c = r.result; if (c) { PHOTOS[c.key] = c.value; c.continue(); } else res(); };
      r.onerror = () => rej(r.error);
    });
    cleanPhotos();
  } catch (e) { }
}
async function putPhoto(id, data) { await photoTx('readwrite', s => s.put(data, id)); PHOTOS[id] = data; }
function delPhoto(id) { if (!id) return; delete PHOTOS[id]; photoTx('readwrite', s => s.delete(id)).catch(() => {}); }
const usedPhotoIds = () => new Set([...S.bills, ...S.tx].map(x => x.photo).filter(Boolean));
/* Удалить фото, на которые больше ничто не ссылается */
function cleanPhotos() { const used = usedPhotoIds(); Object.keys(PHOTOS).forEach(id => { if (!used.has(id)) delPhoto(id); }); }
/* Уменьшить снимок: длинная сторона до 1600 точек — текст читается, а места занимает мало */
function shrinkPhoto(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('image')); };
    img.src = url;
  });
}
/* Фото на весь экран: нажатие — увеличить/уменьшить, ✕ — закрыть */
function viewPhoto(src) {
  const v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = `<img src="${src}" alt="${t('receipt')}"><button class="close" aria-label="${t('close')}">✕</button>`;
  v.querySelector('img').onclick = () => v.classList.toggle('zoom');
  v.querySelector('.close').onclick = () => v.remove();
  document.body.appendChild(v);
}
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); toast(t('copied')); } catch (e) { toast(t('copyFail')); }
}

/* ---------- данные по умолчанию ---------- */
function defaults(lang) {
  const d = (I18N[lang] || I18N.ru).def;
  const acc = (id, group, icon) => ({ id, name: d[id], group, icon, start: 0, archived: false, currency: 'PLN' });
  const cat = (id, kind, icon) => ({ id, name: d[id], kind, icon });
  return {
    v: 1,
    lang,
    currency: 'PLN',
    rates: { nbp: {}, manual: {}, date: null, fetched: 0 },
    accounts: [acc('card', 'card', '💳'), acc('cash', 'cash', '💵'), acc('cushion', 'savings', '🛟')],
    categories: [
      cat('food', 'expense', '🛒'), cat('home', 'expense', '🏠'), cat('net', 'expense', '📱'), cat('transport', 'expense', '🚌'),
      cat('med', 'expense', '💊'), cat('clothes', 'expense', '👕'), cat('kids', 'expense', '🧸'), cat('cafe', 'expense', '☕'),
      cat('fun', 'expense', '🎬'), cat('gifts', 'expense', '🎁'), cat('charity', 'expense', '❤️'), cat('other', 'expense', '📦'),
      cat('salary', 'income', '💼'), cat('side', 'income', '🛠️'), cat('inc_other', 'income', '➕'),
    ],
    goals: [{ id: 'g_cushion', name: d.cushion, icon: '🛟', target: 0, accounts: ['cushion'] }],
    tx: [],
    recurring: [],
    bills: [],
    lastBackup: null,
    lastAccount: 'card',
  };
}

let S;
function load() {
  let j = null;
  try { j = localStorage.getItem(KEY); } catch (e) { }
  try { S = j ? JSON.parse(j) : null; } catch (e) { S = null; }
  if (!S) S = defaults(detectLang());
  fixData();
}
/* Дополнить данные из старых версий программы */
function fixData() {
  for (const k of ['accounts', 'categories', 'goals', 'tx', 'recurring', 'bills']) if (!Array.isArray(S[k])) S[k] = [];
  if (!S.lang || !I18N[S.lang]) S.lang = 'ru';   // данные из версии до переводов были на русском
  if (!S.currency) S.currency = 'PLN';
  if (!S.rates) S.rates = { nbp: {}, manual: {}, date: null, fetched: 0 };
  if (!S.rates.manual) S.rates.manual = {};
  if (!S.rates.nbp) S.rates.nbp = {};
  S.accounts.forEach(a => { if (!a.currency) a.currency = S.currency; });
  applyLang(S.lang);
}
function save(state = S) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch (e) { alert(t('saveFail', e.message)); return false; }
}

/* ---------- расчёты ---------- */
const accById = id => S.accounts.find(a => a.id === id);
const catById = id => S.categories.find(c => c.id === id);
const accName = id => accById(id)?.name || t('deletedAcc');
const activeAccounts = () => S.accounts.filter(a => !a.archived);
const GROUP_IDS = ['card', 'cash', 'savings'];
function balances() {
  const b = {};
  S.accounts.forEach(a => b[a.id] = a.start || 0);
  const add = (id, v) => { b[id] = (b[id] || 0) + v; };
  for (const x of S.tx) {
    if (x.type === 'income') add(x.account, x.amount);
    else if (x.type === 'expense') add(x.account, -x.amount);
    else { add(x.account, -x.amount); add(x.to, toAmt(x)); }
  }
  return b;
}
/* Сколько пришло на счёт «куда» при переводе (в его валюте) */
const toAmt = x => x.amountTo != null && curOf(x.account) !== curOf(x.to) ? x.amountTo : x.amount;
/* Сумма операции в основной валюте */
const txMain = x => conv(x.amount, curOf(x.account));
/* Сумма по списку счетов в основной валюте */
const sumMain = (accs, b) => accs.reduce((s, a) => s + conv(b[a.id] || 0, accCur(a)), 0);
const isSavings = id => accById(id)?.group === 'savings';
/* Счета, деньги на которых считаются свободными для трат */
const isSpendable = a => a && !a.archived && a.group !== 'savings' && !a.excludeSpend;
function endOfMonth() { const td = today(); const [y, m] = td.split('-').map(Number); return dateFor(y, m, 31); }
/* «Можно тратить» = деньги на картах и в наличных минус автоплатежи, которые ещё будут в этом месяце */
function spendInfo() {
  const b = balances(), td = today(), eom = endOfMonth();
  const accs = S.accounts.filter(isSpendable);
  const have = sumMain(accs, b);
  const upcoming = S.recurring.filter(r => r.active && r.next > td && r.next <= eom && isSpendable(accById(r.account)) &&
    (r.type === 'expense' || (r.type === 'transfer' && !isSpendable(accById(r.to)))))
    .sort((a, c) => a.next.localeCompare(c.next));
  const planned = upcoming.reduce((s, r) => s + txMain(r), 0);
  // неоплаченные счета со сроком в этом месяце (или без срока)
  const bills = sortBills(S.bills).filter(x => x.amount > 0 && (!x.due || x.due <= eom) && isSpendable(accById(x.account)));
  const billsSum = bills.reduce((s, x) => s + txMain(x), 0);
  const free = have - planned - billsSum;
  const daysLeft = +eom.slice(8) - +td.slice(8) + 1;
  return { b, accs, have, upcoming, planned, bills, billsSum, free, daysLeft, perDay: Math.floor(free / daysLeft) };
}
/* Счета к оплате: сначала самые срочные, без срока — в конце */
const sortBills = list => list.slice().sort((a, c) => (a.due || '9999').localeCompare(c.due || '9999') || (a.created || 0) - (c.created || 0));
function periodStats(prefix) {
  let inc = 0, exp = 0, saved = 0;
  for (const x of S.tx) {
    if (!x.date.startsWith(prefix)) continue;
    const v = txMain(x);
    if (x.type === 'income') { inc += v; if (isSavings(x.account)) saved += v; }
    else if (x.type === 'expense') { exp += v; if (isSavings(x.account)) saved -= v; }
    else { if (isSavings(x.to)) saved += conv(toAmt(x), curOf(x.to)); if (isSavings(x.account)) saved -= v; }
  }
  return { inc, exp, saved };
}
function byCategory(prefix, kind) {
  const m = {};
  for (const x of S.tx) if (x.type === kind && x.date.startsWith(prefix)) m[x.category] = (m[x.category] || 0) + txMain(x);
  return Object.entries(m).map(([id, v]) => ({ id, v, c: catById(id) })).sort((a, b) => b.v - a.v);
}
const sortTx = list => list.slice().sort((a, b) => b.date.localeCompare(a.date) || (b.created || 0) - (a.created || 0));

/* ---------- регулярные операции (автопереводы) ---------- */
function applyRecurring() {
  const td = today(); let n = 0;
  for (const r of S.recurring) {
    if (!r.active) continue;
    let guard = 0;
    while (r.next && r.next <= td && guard++ < 60) {
      S.tx.push({ id: uid(), type: r.type, amount: r.amount, amountTo: r.amountTo ?? null, account: r.account, to: r.to || null,
        category: r.category || null, date: r.next, note: r.note || '', rec: r.id, created: Date.now() });
      n++;
      r.next = nextDate(r.next, r.day);
    }
  }
  if (n) { save(); setTimeout(() => toast(t('autoAdded', n)), 300); }
}

/* ---------- интерфейс ---------- */
const ui = { tab: 'home', sub: null, month: thisMonth(), rep: 'month', repMonth: thisMonth(), repYear: +today().slice(0, 4), filter: null };
const SUBTITLE_KEYS = { accounts: 'mAccounts', categories: 'mCategories', goals: 'mGoals', recurring: 'mRecurring',
  backup: 'mBackup', help: 'mHelp', currency: 'mCurrency', lang: 'mLang', bills: 'bills', about: 'mAbout' };

function render() {
  const titles = { home: t('appTitle'), ops: t('tabOps'), reports: t('tabReports'), more: t('tabMore') };
  $('#title').textContent = ui.tab === 'more' && ui.sub ? t(SUBTITLE_KEYS[ui.sub]) : titles[ui.tab];
  $('#tabs').innerHTML = `
    <button data-act="tab" data-v="home"><span>🏠</span>${t('tabHome')}</button>
    <button data-act="tab" data-v="ops"><span>📋</span>${t('tabOps')}</button>
    <button class="plus" data-act="add" aria-label="${t('addOp')}">+</button>
    <button data-act="tab" data-v="reports"><span>📊</span>${t('tabReports')}</button>
    <button data-act="tab" data-v="more"><span>⚙️</span>${t('tabMore')}</button>`;
  document.querySelectorAll('nav [data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === ui.tab));
  const v = { home: vHome, ops: vOps, reports: vReports, more: vMore }[ui.tab];
  $('#view').innerHTML = v();
  if (ui.reorder) document.querySelectorAll('[data-sort]').forEach(initSort);
}

function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 2200);
}

/* persp — счёт, со стороны которого смотрим: перевод с него — «−», на него — «+» */
function txRow(x, showDate, persp) {
  let icon, title, sub, amt, cls = '';
  const note = x.note ? ' · ' + esc(x.note) : '';
  if (x.type === 'transfer') {
    const c1 = curOf(x.account), c2 = curOf(x.to);
    icon = c1 !== c2 ? '💱' : '🔁'; title = c1 !== c2 ? t('exchange') : t('transfer'); sub = `${esc(accName(x.account))} → ${esc(accName(x.to))}`;
    amt = c1 !== c2 ? `<div style="text-align:right">−${money(x.amount, c1)}<div class="pos">+${money(toAmt(x), c2)}</div></div>` : money(x.amount, c1);
    if (persp === x.account) amt = '−' + money(x.amount, c1);
    else if (persp === x.to) { amt = '+' + money(toAmt(x), c2); cls = 'pos'; }
  } else {
    const c = catById(x.category);
    icon = c?.icon || '❔'; title = esc(c?.name || t('noCategory')); sub = esc(accName(x.account));
    if (x.origCur && x.origAmt) sub += ' · ' + money(x.origAmt, x.origCur);
    amt = (x.est ? '≈ ' : '') + (x.type === 'income' ? '+' : '−') + money(x.amount, curOf(x.account)); cls = x.type === 'income' ? 'pos' : '';
  }
  if (x.photo) title += ' 📷';
  const d = showDate ? shortDate(x.date) + ' · ' : '';
  return `<button class="item" data-act="tx" data-id="${x.id}"><span class="ico">${icon}</span>
    <span class="grow"><div class="t">${title}</div><div class="sub t">${d}${sub}${note}</div></span>
    <span class="amt ${cls}">${amt}</span></button>`;
}

/* Кнопка «Сохранить копию» на главном экране и когда копия сохранялась в последний раз */
function backupRow() {
  let when, old = true;
  if (S.lastBackup) {
    const d = new Date(S.lastBackup), n = new Date();
    const days = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    let ago;
    try { ago = new Intl.RelativeTimeFormat(LOC(), { numeric: 'auto' }).format(-days, 'day'); } catch (e) { ago = d.toLocaleDateString(LOC()); }
    when = t('lastCopy', ago); old = days > 14;
  } else when = t('noCopyYet');
  return `<button class="card row" data-act="export" style="padding:12px 16px"><span class="ico">💾</span>
    <span class="grow"><div><b>${t('backupBtn')}</b></div><div class="sub" ${old ? 'style="color:var(--red)"' : ''}>${when}</div></span><span class="sub">›</span></button>`;
}

function billRow(x) {
  const td = today(), late = x.due && x.due <= td;
  const when = !x.due ? t('noDue') : x.due === td ? t('dueToday') : x.due < td ? t('overdue', shortDate(x.due)) : t('dueBy', shortDate(x.due));
  return `<button class="item" data-act="bill" data-id="${x.id}"><span class="ico">${x.photo ? '📷' : '🧾'}</span>
    <span class="grow"><div class="t">${esc(x.name)}</div><div class="sub t" ${late ? 'style="color:var(--red)"' : ''}>${when}${x.note ? ' · ' + esc(x.note) : ''}</div></span>
    <span class="amt">${x.amount ? money(x.amount, curOf(x.account)) : '—'}</span></button>`;
}

function goalCard(g, b) {
  const have = sumMain(g.accounts.map(accById).filter(Boolean), b);
  const pct = g.target > 0 ? Math.min(100, Math.max(0, Math.round(have / g.target * 100))) : 0;
  return `<button class="card" data-act="goal" data-id="${g.id}">
    <div class="row"><span class="ico">${esc(g.icon)}</span><b class="grow">${esc(g.name)}</b><b>${money(have)}</b></div>
    ${g.target > 0 ? `<div class="progress"><i style="width:${pct}%"></i></div>
      <div class="sub row"><span>${t('pctOf', pct, money(g.target))}</span><span>${have < g.target ? t('left', money(g.target - have)) : t('goalDone')}</span></div>`
    : `<div class="sub" style="margin-top:4px">${t('goalNoTarget')}</div>`}
  </button>`;
}

/* Строка счёта: сумма в своей валюте, для чужой валюты — ещё и в основной */
function accRow(a, b, extra = '') {
  const v = b[a.id] || 0, cur = accCur(a), foreign = cur !== S.currency;
  const r = rate(cur);
  const conv2 = foreign ? `<div class="sub">${r == null ? t('noRate') : '≈ ' + money(conv(v, cur))}</div>` : '';
  return `<button class="item" data-act="acc" data-id="${a.id}"><span class="ico">${esc(a.icon)}</span>
    <span class="grow"><div class="t">${esc(a.name)}</div>${extra}</span>
    <span style="text-align:right"><div class="amt ${v < 0 ? 'neg' : ''}">${money(v, cur)}</div>${conv2}</span></button>`;
}

function monthNav(label, scope) {
  return `<div class="monthnav"><button data-act="nav" data-scope="${scope}" data-v="-1" aria-label="${t('prev')}">‹</button>
    <b>${label}</b><button data-act="nav" data-scope="${scope}" data-v="1" aria-label="${t('next')}">›</button></div>`;
}

/* ----- Главная ----- */
function vHome() {
  const b = balances(), accs = activeAccounts();
  const total = sumMain(accs, b);
  const savings = sumMain(accs.filter(a => a.group === 'savings'), b);
  const st = periodStats(thisMonth());
  let h = '';

  if (!S.tx.length && S.accounts.every(a => !a.start)) {
    h += `<div class="hint"><b>${t('startTitle')}</b>${t('startText')}<br><br>
      <button class="btn" data-act="goto" data-tab="more" data-sub="accounts">${t('startBtn')}</button>
      <button class="link" style="margin-left:12px" data-act="goto" data-tab="more" data-sub="help">${t('help')}</button></div>`;
  }

  const sp = spendInfo();
  h += `<button class="card" data-act="spend"><div class="row"><span class="sub grow">${t('canSpend')}</span><span class="sub">${t('details')}</span></div>
    <div class="big ${sp.free < 0 ? 'neg' : ''}">${money(sp.free)}</div>
    <div class="sub">${sp.free > 0 ? t('perDay', money(sp.perDay)) : ''}${t('daysLeft', sp.daysLeft)}</div>
    <div class="sub row" style="border-top:1px solid var(--line);padding-top:8px;margin-top:10px">
      <span>${t('inSavings')} <b>${money(savings)}</b></span><span>${t('total')} <b>${money(total)}</b></span></div></button>`;
  if (S.bills.length) h += `<div class="h2">${t('bills')}</div><div class="list">${sortBills(S.bills).map(billRow).join('')}</div>`;
  if (S.tx.length || S.bills.length) h += backupRow();
  h += `<div class="h2">${monthName(+thisMonth().slice(5))}</div>
    <div class="stats">
      <div class="stat"><span class="sub">${t('incomes')}</span><b class="pos">${money(st.inc)}</b></div>
      <div class="stat"><span class="sub">${t('expenses')}</span><b>${money(st.exp)}</b></div>
      <div class="stat"><span class="sub">${t('savedShort')}</span><b>${money(st.saved)}</b></div>
    </div>`;

  for (const g of GROUP_IDS) {
    const list = accs.filter(a => a.group === g);
    if (!list.length) continue;
    h += `<div class="h2">${t(g)}</div><div class="list">` + list.map(a => accRow(a, b)).join('') + `</div>`;
  }
  if (S.goals.length) h += `<div class="h2">${t('goals')}</div>` + S.goals.map(g => goalCard(g, b)).join('');
  const miss = missingRates();
  if (miss.length) h += `<div class="hint"><b>${t('noRateTitle', miss.join(', '))}</b>${t('noRateText')}
    <br><br><button class="btn" data-act="goto" data-tab="more" data-sub="currency">${t('mCurrency')}</button></div>`;

  const recent = sortTx(S.tx).slice(0, 5);
  if (recent.length) h += `<div class="h2">${t('recent')}</div><div class="list">${recent.map(x => txRow(x, true)).join('')}</div>
    <button class="ghost wide" data-act="tab" data-v="ops">${t('allOps')}</button>`;
  return h;
}

/* ----- Операции ----- */
function vOps() {
  let list, h = '';
  if (ui.filter?.acc) {
    // операции одного счёта за месяц: всё, что ушло с него и пришло на него
    const id = ui.filter.acc, a = accById(id), cur = accCur(a);
    list = S.tx.filter(x => x.date.startsWith(ui.month) && (x.account === id || x.to === id));
    let inn = 0, out = 0;
    for (const x of list) {
      if (x.account === id) { if (x.type === 'income') inn += x.amount; else out += x.amount; }
      else if (x.to === id) inn += toAmt(x);
    }
    h += `<div class="filter"><span>${esc(a?.icon || '')} <b>${esc(a?.name || t('deletedAcc'))}</b></span>
      <button data-act="clearfilter" aria-label="${t('clearFilter')}">✕</button></div>`;
    h += monthNav(monthLabel(ui.month), 'ops');
    h += `<div class="card"><div class="row"><span class="grow sub">${t('accIn')}</span><b class="pos">+${money(inn, cur)}</b></div>
      <div class="row" style="margin-top:4px"><span class="grow sub">${t('accOut')}</span><b>−${money(out, cur)}</b></div>
      <div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line)"><span class="grow">${t('balanceNow')}</span>
      <b>${money(balances()[id] || 0, cur)}</b></div></div>`;
  } else if (ui.filter) {
    const c = catById(ui.filter.cat);
    list = S.tx.filter(x => x.date.startsWith(ui.filter.prefix) && x.category === ui.filter.cat);
    h += `<div class="filter"><span>${c?.icon || ''} <b>${esc(c?.name || '')}</b> · ${periodLabel(ui.filter.prefix)}</span>
      <button data-act="clearfilter" aria-label="${t('clearFilter')}">✕</button></div>`;
  } else {
    list = S.tx.filter(x => x.date.startsWith(ui.month));
    h += monthNav(monthLabel(ui.month), 'ops');
  }
  if (!list.length) return h + `<div class="empty">${t('noOps')}</div>`;
  const sum = list.reduce((s, x) => s + (x.type === 'income' ? txMain(x) : x.type === 'expense' ? -txMain(x) : 0), 0);
  if (ui.filter?.cat) h += `<div class="card row"><span class="grow sub">${t('sumTotal')}</span><b>${money(Math.abs(sum))}</b></div>`;
  // Итог за день справа от даты: сколько пришло и сколько ушло.
  // По одному счёту — в валюте счёта и с переводами (как в банке), иначе — доходы и расходы в основной валюте.
  const accId = ui.filter?.acc, dayCur = accId ? accCur(accById(accId)) : undefined;
  let day = '', dayItems = [], dIn = 0, dOut = 0;
  const flush = () => {
    if (!dayItems.length) return;
    const tot = [dIn ? `<span class="pos">+${money(dIn, dayCur)}</span>` : '', dOut ? `<span>−${money(dOut, dayCur)}</span>` : ''].filter(Boolean).join(' ');
    h += `<div class="daylabel"><span>${dayLabel(day)}</span><span class="daytot">${tot}</span></div><div class="list">${dayItems.join('')}</div>`;
    dayItems = []; dIn = 0; dOut = 0;
  };
  for (const x of sortTx(list)) {
    if (x.date !== day) { flush(); day = x.date; }
    dayItems.push(txRow(x, false, accId));
    if (accId) {
      if (x.account === accId) { if (x.type === 'income') dIn += x.amount; else dOut += x.amount; }
      else if (x.to === accId) dIn += toAmt(x);
    } else if (x.type === 'income') dIn += txMain(x);
    else if (x.type === 'expense') dOut += txMain(x);
  }
  flush();
  return h;
}

/* ----- Отчёты ----- */
function catBars(rows, prefix, kind) {
  if (!rows.length) return `<div class="card sub">${t('noRecords')}</div>`;
  const max = rows[0].v, total = rows.reduce((s, r) => s + r.v, 0);
  return `<div class="list">` + rows.map(r => `<button class="item" data-act="catops" data-id="${r.id}" data-p="${prefix}">
    <span class="ico">${r.c?.icon || '❔'}</span><span class="grow"><div class="row"><span class="grow t">${esc(r.c?.name || t('noCategory'))}</span>
    <span class="amt">${money(r.v)}</span></div><div class="row"><div class="grow"><div class="bar ${kind === 'income' ? 'inc' : ''}" style="width:${Math.max(2, max ? r.v / max * 100 : 0)}%"></div></div>
    <span class="sub" style="width:40px;text-align:right">${total ? Math.round(r.v / total * 100) : 0}%</span></div></span></button>`).join('') + `</div>`;
}
function vReports() {
  const isM = ui.rep === 'month';
  const prefix = isM ? ui.repMonth : String(ui.repYear);
  const st = periodStats(prefix);
  let h = `<div class="seg"><button data-act="rep" data-v="month" class="${isM ? 'on' : ''}">${t('month')}</button>
    <button data-act="rep" data-v="year" class="${!isM ? 'on' : ''}">${t('year')}</button></div>`;
  h += monthNav(periodLabel(prefix), 'rep');
  h += `<div class="stats">
    <div class="stat"><span class="sub">${t('incomes')}</span><b class="pos">${money(st.inc)}</b></div>
    <div class="stat"><span class="sub">${t('expenses')}</span><b>${money(st.exp)}</b></div>
    <div class="stat"><span class="sub">${t('diff')}</span><b class="${st.inc - st.exp < 0 ? 'neg' : ''}">${money(st.inc - st.exp)}</b></div></div>`;
  h += `<div class="card row"><span class="grow sub">${t('savedToSavings')}</span><b>${money(st.saved)}</b></div>`;
  h += `<div class="h2">${t('expByCat')}</div>` + catBars(byCategory(prefix, 'expense'), prefix, 'expense');
  h += `<div class="h2">${t('incBySrc')}</div>` + catBars(byCategory(prefix, 'income'), prefix, 'income');
  if (!isM) {
    h += `<div class="h2">${t('byMonth')}</div><div class="card"><table class="year"><tr><th>${t('month')}</th><th>${t('incomes')}</th><th>${t('expenses')}</th><th>${t('diff')}</th></tr>`;
    for (let m = 1; m <= 12; m++) {
      const s = periodStats(`${prefix}-${p2(m)}`);
      if (!s.inc && !s.exp) continue;
      h += `<tr><td>${monthShort(m)}</td><td class="pos">${money(s.inc)}</td><td>${money(s.exp)}</td><td class="${s.inc - s.exp < 0 ? 'neg' : ''}">${money(s.inc - s.exp)}</td></tr>`;
    }
    h += `</table></div>`;
  }
  h += `<p class="note">${t('repNote')} ${S.accounts.some(a => accCur(a) !== S.currency) ? t('repFx', S.currency) : ''}</p>`;
  return h;
}

/* ----- Ещё ----- */
function vMore() {
  if (ui.sub) return `<button class="link" data-act="back" style="margin-bottom:12px">${t('backLink')}</button>` + ({
    accounts: vAccounts, categories: vCategories, goals: vGoals, recurring: vRecurring, backup: vBackup,
    help: vHelp, currency: vCurrency, lang: vLang, bills: vBills, about: vAbout }[ui.sub])();
  const it = (sub, icon, name, hint) => `<button class="item" data-act="sub" data-v="${sub}"><span class="ico">${icon}</span>
    <span class="grow"><div>${name}</div><div class="sub">${hint}</div></span><span class="sub">›</span></button>`;
  return `<div class="list">
    ${it('bills', '🧾', t('bills'), S.bills.length ? t('billsCount', S.bills.length) : t('mBillsHint'))}
  </div>
  <div class="list">
    ${it('accounts', '💳', t('mAccounts'), t('mAccountsHint'))}
    ${it('goals', '🎯', t('mGoals'), t('mGoalsHint'))}
    ${it('categories', '🏷️', t('mCategories'), t('mCategoriesHint'))}
    ${it('recurring', '🔁', t('mRecurring'), t('mRecurringHint'))}
    ${it('currency', '💱', t('mCurrency'), t('mCurrencyHint', S.currency))}
    ${it('backup', '💾', t('mBackup'), t('mBackupHint'))}
  </div>
  <div class="list">
    ${it('lang', '🌐', t('mLang'), LANGS[S.lang])}
    ${it('help', '❓', t('mHelp'), t('mHelpHint'))}
    ${it('about', 'ℹ️', t('mAbout'), t('version') + ' ' + APP_VERSION)}
  </div>
  <p class="note">${t('privacy')}</p>
  <button class="ghost wide" data-act="update">🔄 ${t('updCheck')}</button>
  <p class="note" style="text-align:center">${t('version')} ${APP_VERSION}</p>`;
}
function vBills() {
  return (S.bills.length ? `<div class="list">${sortBills(S.bills).map(billRow).join('')}</div>` : `<div class="empty">${t('noBills')}</div>`) +
    `<button class="ghost wide" data-act="bill">${t('addBill')}</button><p class="note">${t('billsNote')}</p>`;
}
function vAbout() {
  const tg = AUTHOR.telegram.replace(/^@/, '');
  const link = (href, icon, text) => `<a class="item" href="${href}" target="_blank" rel="noopener"><span class="ico">${icon}</span>
    <span class="grow">${text}</span><span class="sub">›</span></a>`;
  const ch = (AUTHOR.channel || '').replace(/^@/, '');
  const contacts = [ch && link('https://t.me/' + encodeURIComponent(ch), '📣', `${t('authorChannel')}<div class="sub">${esc(AUTHOR.channelName || '@' + ch)}</div>`),
    tg && link('https://t.me/' + encodeURIComponent(tg), '✈️', `${t('writeTg')}<div class="sub">@${esc(tg)}</div>`),
    AUTHOR.email && link('mailto:' + AUTHOR.email, '✉️', `${t('writeMail')}<div class="sub">${esc(AUTHOR.email)}</div>`)].filter(Boolean);
  return `<div class="card" style="text-align:center">
      <img src="icon-180.png" alt="" style="width:72px;height:72px;border-radius:16px;margin:4px auto 8px;display:block">
      <b style="font-size:20px">${t('aboutName')}</b>
      <div class="sub">${t('version')} ${APP_VERSION}</div>
      ${AUTHOR.name ? `<div style="margin-top:10px">${t('author')}: <b>${esc(AUTHOR.name)}</b></div>` : ''}
      <button class="ghost wide" data-act="update" style="margin-top:12px">🔄 ${t('updCheck')}</button>
    </div>
    ${contacts.length ? `<div class="list">${contacts.join('')}</div>` : ''}
    <div class="card"><p style="margin:0">${t('aboutText')}</p></div>
    <p class="note" style="text-align:center">${t('madeWith')}</p>`;
}
function vLang() {
  return `<div class="list">${Object.entries(LANGS).map(([code, name]) => `<button class="item" data-act="lang" data-v="${code}">
    <span class="grow">${name}</span><span style="color:var(--accent);font-weight:700">${S.lang === code ? '✓' : ''}</span></button>`).join('')}</div>
    <p class="note">${t('langNote')}</p>`;
}
/* ----- Изменение порядка: строки перетаскиваются за значок ≡ ----- */
const sortRow = (id, icon, name) => `<div class="item" data-id="${id}"><span class="ico">${esc(icon)}</span>
  <span class="grow t">${esc(name)}</span><span class="handle" aria-hidden="true">≡</span></div>`;
const reorderBar = () => `<div class="row" style="justify-content:flex-end;margin-bottom:4px">
  <button class="link${ui.reorder ? ' strong' : ''}" data-act="reorder">${ui.reorder ? t('reorderDone') : '↕ ' + t('reorder')}</button></div>
  ${ui.reorder ? `<p class="note" style="margin-top:0">${t('reorderHint')}</p>` : ''}`;
/* Новый порядок части списка (одной группы): записываем элементы на их же места в общем списке */
function applyOrder(arr, ids) {
  const set = new Set(ids), byId = {}, slots = [];
  arr.forEach((x, i) => { if (set.has(x.id)) { slots.push(i); byId[x.id] = x; } });
  const copy = arr.slice();
  slots.forEach((pos, k) => { copy[pos] = byId[ids[k]]; });
  return copy;
}
const SORT_LISTS = { accounts: 'accounts', categories: 'categories', goals: 'goals' };
function initSort(list) {
  list.addEventListener('pointerdown', e => {
    const handle = e.target.closest('.handle');
    if (!handle) return;
    e.preventDefault();
    const item = handle.closest('[data-id]'), items = [...list.querySelectorAll(':scope > [data-id]')];
    const from = items.indexOf(item), rects = items.map(x => x.getBoundingClientRect()), hgt = rects[from].height;
    const y0 = e.clientY; let to = from;
    item.classList.add('dragging');
    try { handle.setPointerCapture(e.pointerId); } catch (er) { }
    const move = ev => {
      const raw = ev.clientY - y0;   // куда сдвинут палец; сама строка не выходит за края списка
      const dy = Math.max(rects[0].top - rects[from].top, Math.min(rects[items.length - 1].bottom - rects[from].bottom, raw));
      item.style.transform = `translateY(${dy}px)`;
      const mid = rects[from].top + hgt / 2 + raw;
      to = items.filter((x, i) => i !== from && rects[i].top + rects[i].height / 2 < mid).length;
      items.forEach((x, i) => {
        if (i === from) return;
        x.style.transform = from < i && i <= to ? `translateY(${-hgt}px)` : to <= i && i < from ? `translateY(${hgt}px)` : '';
      });
    };
    const end = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
      items.forEach(x => { x.style.transform = ''; });
      item.classList.remove('dragging');
      if (to === from) return;
      const ids = items.map(x => x.dataset.id);
      ids.splice(to, 0, ids.splice(from, 1)[0]);
      const key = SORT_LISTS[list.dataset.sort];
      S[key] = applyOrder(S[key], ids);
      save(); render();
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  });
}

function vAccounts() {
  const b = balances(); let h = '';
  for (const g of GROUP_IDS) {
    const list = S.accounts.filter(a => a.group === g);
    if (!list.length) continue;
    h += ui.reorder ? `<div class="h2">${t(g)}</div><div class="list" data-sort="accounts">` + list.map(a => sortRow(a.id, a.icon, a.name)).join('') + `</div>`
      : `<div class="h2">${t(g)}</div><div class="list">` + list.map(a => accRow(a, b, a.archived ? `<div class="sub">${t('hidden')}</div>` : '')).join('') + `</div>`;
  }
  if (ui.reorder) return reorderBar() + h;
  return reorderBar() + h + `<button class="ghost wide" data-act="acc">${t('addAccount')}</button>
    <p class="note">${t('accNote')}</p>`;
}
function vCategories() {
  const cnt = {}; S.tx.forEach(x => { if (x.category) cnt[x.category] = (cnt[x.category] || 0) + 1; });
  if (ui.reorder) return reorderBar() + [['expense', t('expenses')], ['income', t('incomes')]].map(([kind, title]) => `<div class="h2">${title}</div><div class="list" data-sort="categories">`
    + S.categories.filter(c => c.kind === kind).map(c => sortRow(c.id, c.icon, c.name)).join('') + `</div>`).join('');
  const sec = (kind, title) => `<div class="h2">${title}</div><div class="list">` + S.categories.filter(c => c.kind === kind).map(c =>
    `<button class="item" data-act="cat" data-id="${c.id}"><span class="ico">${esc(c.icon)}</span><span class="grow t">${esc(c.name)}</span>
     <span class="sub">${cnt[c.id] || 0}</span></button>`).join('') + `</div>
    <button class="ghost wide" data-act="cat" data-kind="${kind}">${t('add')}</button>`;
  return reorderBar() + sec('expense', t('expenses')) + sec('income', t('incomes'));
}
function vGoals() {
  const b = balances();
  if (ui.reorder) return reorderBar() + `<div class="list" data-sort="goals">${S.goals.map(g => sortRow(g.id, g.icon, g.name)).join('')}</div>`;
  return (S.goals.length > 1 ? reorderBar() : '') + S.goals.map(g => goalCard(g, b)).join('') + `<button class="ghost wide" data-act="goal">${t('newGoalBtn')}</button>
    <p class="note">${t('goalsNote')}</p>`;
}
function vRecurring() {
  let h = '';
  if (S.recurring.length) h += `<div class="list">` + S.recurring.map(r => {
    const what = r.type === 'transfer' ? `${esc(accName(r.account))} → ${esc(accName(r.to))}` : `${esc(catById(r.category)?.name || '')} · ${esc(accName(r.account))}`;
    return `<button class="item" data-act="rec" data-id="${r.id}"><span class="ico">🔁</span>
      <span class="grow"><div class="t">${what}</div><div class="sub">${t('recDay', r.day)} · ${r.active ? t('recNext', shortDate(r.next)) : t('recOff')}</div></span>
      <span class="amt">${money(r.amount, curOf(r.account))}</span></button>`;
  }).join('') + `</div>`;
  else h += `<div class="empty">${t('noRec')}</div>`;
  return h + `<button class="ghost wide" data-act="rec">${t('addRec')}</button>
    <p class="note">${t('recNote')}</p>`;
}
function vCurrency() {
  const main = S.currency, r = S.rates;
  const used = new Set(S.accounts.filter(a => !a.archived).map(accCur));
  const list = [...new Set([...used, 'EUR', 'USD'])].filter(c => c !== main);
  const rows = list.map(c => {
    const v = rate(c), man = r.manual[c] > 0;
    return `<div class="item"><span class="ico">${curSymbol(c)}</span>
      <span class="grow"><div>1 ${c} = ${v == null ? '—' : money(Math.round(v * 100), main)}</div>
      <div class="sub">${man ? t('manualRate') : v == null ? t('noRateShort') : t('nbpRate', r.date ? shortDate(r.date) : '')}${used.has(c) ? '' : t('unused')}</div></span>
      <input data-rate="${c}" inputmode="decimal" placeholder="${t('manualPh')}" value="${man ? String(r.manual[c]).replace('.', L.dec) : ''}"
        style="width:96px;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--bg);text-align:right"></div>`;
  }).join('');
  return `<div class="card"><b>${t('mainCur')}</b>
      <p class="sub">${t('mainCurText')}</p>
      <label class="field" style="background:var(--bg)"><span>${t('currencyW')}</span>${curSelect('main-cur', main)}</label></div>
    <div class="h2">${t('ratesTo', main)}</div>
    <div class="list">${rows}</div>
    <button class="ghost wide" data-act="rates">${t('updateRates')}</button>
    <p class="note">${t('ratesNote')}</p>`;
}
function setMainCurrency(cur) {
  const old = S.currency;
  if (cur === old) return;
  if (!confirm(t('confirmMain', cur))) { render(); return; }
  const nbp = S.rates.nbp, pln = c => c === 'PLN' ? 1 : nbp[c];
  const k = pln(old) > 0 && pln(cur) > 0 ? pln(old) / pln(cur) : null;
  if (k) S.goals.forEach(g => { g.target = Math.round((g.target || 0) * k); });   // суммы целей — в новую валюту
  S.rates.manual = {};   // ручные курсы были к старой валюте
  S.currency = cur;
  save(); render(); toast(t('mainSet', cur));
}

function vBackup() {
  return `<div class="card"><b>${t('bSave')}</b><p class="sub">${t('bSaveText')}</p>
    <button class="btn" data-act="export">${t('bSave')}</button>
    <p class="sub">${S.lastBackup ? t('bLast', new Date(S.lastBackup).toLocaleString(LOC())) : t('bNever')}</p></div>
  <div class="card"><b>${t('bLoad')}</b><p class="sub">${t('bLoadText')}</p>
    <button class="btn" data-act="import">${t('bChoose')}</button></div>
  <button class="danger wide" data-act="wipe">${t('wipeBtn')}</button>`;
}

/* ----- Справка (тексты — в i18n.js) ----- */
function vHelp() {
  const list = HELP[S.lang] || HELP.ru;
  return `<div class="help">${list.map(([icon, title, body], i) =>
    `<details${i === 0 ? ' open' : ''}><summary><span>${icon}</span>${title}</summary><div class="body">${body}</div></details>`).join('')}</div>`;
}

/* ---------- окна редактирования ---------- */
function modal(html) {
  const m = $('#modal');
  m.innerHTML = `<div class="backdrop"></div><div class="sheet">${html}</div>`;
  m.hidden = false;
  m.querySelector('.backdrop').onclick = closeModal;
  const x = m.querySelector('[data-x]'); if (x) x.onclick = closeModal;
  return m.querySelector('.sheet');
}
function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; }
function head(title) { return `<div class="sheet-head"><button class="link" data-x>${t('cancel')}</button><b>${title}</b><button class="link strong" data-save>${t('done')}</button></div>`; }
function accSelect(id, sel) {
  const opts = g => S.accounts.filter(a => a.group === g && (!a.archived || a.id === sel))
    .map(a => `<option value="${a.id}" ${a.id === sel ? 'selected' : ''}>${esc(a.name)}</option>`).join('');
  return `<select id="${id}">${GROUP_IDS.map(g => `<optgroup label="${t(g)}">${opts(g)}</optgroup>`).join('')}</select>`;
}

/* Набор значков: нажал — значок подставился в поле */
const ICONS = ['💳', '💵', '💶', '💷', '💴', '€', '$', 'zł', '₴', '£', '🪙', '💰', '🏦', '🐷', '🛟', '💎',
  '🛒', '🍞', '🥛', '🥩', '🍎', '🍫', '🍰', '🍬', '☕', '🍕', '🍽️', '🍺', '🏠', '💡', '💧', '🔥',
  '📱', '🌐', '📺', '🧾', '🚌', '🚗', '⛽', '🚕', '✈️', '🏖️', '💊', '🏥', '🦷', '👓', '👕', '👟',
  '🧸', '🎒', '📚', '🎓', '👶', '🎬', '🎮', '⚽', '🏋️', '🎁', '❤️', '🙏', '⛪', '🐶', '🐱', '💇',
  '🧴', '🧹', '🔧', '🛠️', '💻', '🖥️', '📦', '💼', '➕', '🎯', '🚲', '🌿', '🎉', '🎨', '🎵', '🏡'];
function iconPicker(inputId, sel) {
  return `<div class="icons" data-for="${inputId}">${ICONS.map(i => `<button type="button" data-icon="${i}" class="${i === sel ? 'on' : ''}"
    style="${i.length > 1 && !/\p{Extended_Pictographic}/u.test(i) ? 'font-size:16px;font-weight:600' : ''}">${i}</button>`).join('')}</div>`;
}
function bindIcons(sh) {
  sh.querySelectorAll('.icons').forEach(box => {
    const inp = sh.querySelector('#' + box.dataset.for);
    box.querySelectorAll('[data-icon]').forEach(b => b.onclick = () => {
      inp.value = b.dataset.icon;
      box.querySelectorAll('.on').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
    });
  });
}

function curSelect(id, sel) {
  const list = CURRENCIES.includes(sel) ? CURRENCIES : [sel, ...CURRENCIES];
  return `<select id="${id}">${list.map(c => `<option value="${c}" ${c === sel ? 'selected' : ''}>${c} (${curSymbol(c)})</option>`).join('')}</select>`;
}

/* Операция или автоплатёж (isRec = true). opt.preset — готовые поля, opt.onSaved — что сделать после записи */
function openTx(id, isRec, opt = {}) {
  const store = isRec ? S.recurring : S.tx;
  const ex = id ? store.find(x => x.id === id) : null;
  const def = activeAccounts()[0]?.id;
  const o = ex ? { ...ex } : { type: 'expense', amount: 0, date: today(), account: accById(S.lastAccount) ? S.lastAccount : def,
    to: null, category: null, note: '', day: new Date().getDate(), active: true, ...opt.preset };
  if (isRec && !o.next) o.next = firstDate(o.day);
  const oldPhoto = ex?.photo || null;
  let nx = null;

  const grab = sh => {
    o.amount = parseAmt(sh.querySelector('#f-amount').value);
    const fo = sh.querySelector('#f-orig'); if (fo) { o.origAmt = parseAmt(fo.value) || null; o.origCur = sh.querySelector('#f-ocur').value; }
    o.account = sh.querySelector('#f-acc').value;
    const to = sh.querySelector('#f-to'); if (to) o.to = to.value;
    const at = sh.querySelector('#f-amount-to'); if (at) o.amountTo = parseAmt(at.value) || null;
    o.note = sh.querySelector('#f-note').value.trim();
    if (isRec) { o.day = Math.min(31, Math.max(1, +sh.querySelector('#f-day').value || 1)); o.next = sh.querySelector('#f-next').value || firstDate(o.day); o.active = sh.querySelector('#f-active').checked; }
    else o.date = sh.querySelector('#f-date').value || today();
  };

  const draw = () => {
    if (o.type === 'transfer' && (!o.to || o.to === o.account)) o.to = activeAccounts().find(a => a.id !== o.account)?.id;
    const cats = S.categories.filter(c => c.kind === o.type);
    const c1 = curOf(o.account), c2 = o.type === 'transfer' ? curOf(o.to) : c1, fx = c1 !== c2;
    // примерная сумма «получено» по текущему курсу
    const r1 = rate(c1), r2 = rate(c2);
    const est = fx && o.amount > 0 && r1 && r2 ? Math.round(o.amount * r1 / r2) : 0;
    // оплата в другой валюте (например, 5,30 $ с карты в злотых): только для расходов и доходов
    const payFx = o.type !== 'transfer' && !isRec && !!o.origCur;
    const pfEst = payFx ? estCharge(o.origAmt, o.origCur, c1) : 0, pfRate = payFx ? estCharge(100, o.origCur, c1) : 0;
    const payBlock = o.type === 'transfer' || isRec ? '' : !payFx
      ? `<button type="button" class="link" data-payfx style="display:block;margin:-6px auto 8px;font-size:15px">💱 ${t('payOther')}</button>`
      : `<div class="label">${t('paidAmt')}</div>
        <div class="payfx"><input class="amount" id="f-orig" inputmode="decimal" autocomplete="off" placeholder="${zero()}" value="${amtInput(o.origAmt)}">
          <select id="f-ocur">${CURRENCIES.filter(c => c !== c1 || c === o.origCur).map(c => `<option value="${c}" ${c === o.origCur ? 'selected' : ''}>${c} ${curSymbol(c)}</option>`).join('')}</select></div>
        <div class="label">${t('chargedAmt', curSymbol(c1))}</div>`;
    const payNote = payFx ? `<p class="note" style="margin-top:-4px">${pfRate ? t('payRate', curSymbol(o.origCur), money(pfRate, c1)) + ' ' + t('payNote') : t('payNoRate')}</p>
      <button type="button" class="link" data-payfx style="display:block;margin:-4px auto 8px;font-size:15px">✕ ${t('payOtherOff')}</button>` : '';
    const sh = modal(`${head(ex ? (isRec ? t('recEdit') : t('edit')) : opt.preset ? t('payBillT') : (isRec ? t('recNew') : t('txNew')))}
      <div class="seg">${['expense', 'income', 'transfer'].map(k => `<button data-type="${k}" class="${o.type === k ? 'on' : ''}">${t(k)}</button>`).join('')}</div>
      ${fx ? `<div class="label">${t('gave')}</div>` : ''}${payFx ? payBlock : ''}
      <input class="amount" id="f-amount" inputmode="decimal" autocomplete="off" placeholder="${payFx ? '≈ ' + (pfEst ? amtInput(pfEst) : zero()) : zero()} ${curSymbol(c1)}" value="${payFx && o.est ? '' : amtInput(o.amount)}">
      ${payFx ? payNote : payBlock}
      ${o.type !== 'transfer' ? `<div class="label">${o.type === 'income' ? t('incFrom') : t('category')}</div>
        <div class="chips">${cats.map(c => `<button data-cat="${c.id}" class="chip ${o.category === c.id ? 'on' : ''}">${esc(c.icon)} ${esc(c.name)}</button>`).join('')}</div>` : ''}
      <label class="field"><span>${o.type === 'income' ? t('toAcc') : o.type === 'transfer' ? t('from') : t('fromAcc')}</span>${accSelect('f-acc', o.account)}</label>
      ${o.type === 'transfer' ? `<label class="field"><span>${t('to')}</span>${accSelect('f-to', o.to)}</label>` : ''}
      ${fx ? `<div class="label">${t('got')}</div>
        <input class="amount" id="f-amount-to" inputmode="decimal" autocomplete="off" placeholder="${est ? amtInput(est) : zero()} ${curSymbol(c2)}" value="${amtInput(o.amountTo)}">
        <p class="note">${t('fxNote')}${r1 && r2 ? t('fxRate', curSymbol(c2), money(Math.round(100 * r2 / r1), c1)) : ''}${est ? t('fxAuto') : ''}</p>` : ''}
      ${isRec ? `<label class="field"><span>${t('dayOfMonth')}</span><input type="number" id="f-day" min="1" max="31" value="${o.day}"></label>
        <label class="field"><span>${t('nextTime')}</span><input type="date" id="f-next" value="${o.next}"></label>
        <label class="field"><span>${t('enabled')}</span><input type="checkbox" id="f-active" ${o.active ? 'checked' : ''}></label>`
      : `<label class="field"><span>${t('date')}</span><input type="date" id="f-date" value="${o.date}"></label>`}
      <label class="field"><span>${t('note')}</span><input id="f-note" value="${esc(o.note)}" placeholder="${t('optional')}"></label>
      ${o.photo && PHOTOS[o.photo] ? `<div class="photo"><img src="${PHOTOS[o.photo]}" data-view alt="${t('receipt')}">
        <div class="row"><span class="sub">${t('receipt')}</span><button type="button" class="link" data-rmphoto style="color:var(--red)">${t('rmPhoto')}</button></div></div>` : ''}
      ${!ex && !isRec && !opt.preset ? `<button class="ghost wide" data-newbill>${t('billLink')}</button>` : ''}
      ${ex ? `<button class="danger wide" data-del>${isRec ? t('delRec') : t('delTx')}</button>` : ''}
      ${isRec && ex ? `<p class="note">${t('recDelNote')}</p>` : ''}`);

    sh.querySelectorAll('[data-type]').forEach(b => b.onclick = () => { grab(sh); if (o.type !== b.dataset.type) { o.type = b.dataset.type; o.category = null; } draw(); });
    sh.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => {
      o.category = b.dataset.cat;
      sh.querySelectorAll('[data-cat]').forEach(x => x.classList.toggle('on', x === b));
    });
    // при смене счёта может смениться валюта — перерисовать окно
    ['#f-acc', '#f-to'].forEach(s => { const el = sh.querySelector(s); if (el) el.onchange = () => { grab(sh); draw(); }; });
    const pf = sh.querySelector('[data-payfx]');
    if (pf) pf.onclick = () => {
      grab(sh);
      if (payFx) { o.origCur = null; o.origAmt = null; o.est = false; }
      else { o.origCur = S.lastPayCur && S.lastPayCur !== c1 ? S.lastPayCur : (c1 === 'USD' ? 'EUR' : 'USD'); o.amount = 0; o.est = true; }
      draw(); setTimeout(() => sh.querySelector(payFx ? '#f-amount' : '#f-orig')?.focus(), 50);
    };
    if (payFx) {   // подсказка «≈ сколько спишут» меняется по мере ввода
      const fo = sh.querySelector('#f-orig'), fc = sh.querySelector('#f-ocur');
      const upd = () => { const e = estCharge(parseAmt(fo.value), fc.value, c1); sh.querySelector('#f-amount').placeholder = `≈ ${e ? amtInput(e) : zero()} ${curSymbol(c1)}`; };
      fo.oninput = upd; fc.onchange = () => { grab(sh); draw(); };
    }
    const fa = sh.querySelector('#f-amount');
    if (fx && r1 && r2) fa.oninput = () => {   // подсказка «≈ сколько получите» меняется по мере ввода
      const v = parseAmt(fa.value);
      sh.querySelector('#f-amount-to').placeholder = `${v > 0 ? amtInput(Math.round(v * r1 / r2)) : zero()} ${curSymbol(c2)}`;
    };
    sh.querySelector('[data-save]').onclick = () => {
      grab(sh);
      if (o.type === 'transfer' || isRec || !o.origCur) { o.origCur = null; o.origAmt = null; o.est = false; }
      else {
        if (!(o.origAmt > 0)) return toast(t('enterPaid'));
        if (o.amount > 0) o.est = false;   // вписана точная сумма из банка
        else { o.amount = estCharge(o.origAmt, o.origCur, curOf(o.account)); o.est = true; if (!o.amount) return toast(t('enterCharged')); }
        S.lastPayCur = o.origCur;
      }
      if (!(o.amount > 0)) return toast(t('enterAmount'));
      if (o.type !== 'transfer' && !o.category) return toast(t('chooseCat'));
      if (o.type === 'transfer' && o.to === o.account) return toast(t('diffAccs'));
      const fx2 = o.type === 'transfer' && curOf(o.account) !== curOf(o.to);
      if (fx2 && !(o.amountTo > 0)) {
        const a1 = rate(curOf(o.account)), a2 = rate(curOf(o.to));
        if (!(a1 && a2)) return toast(t('enterGot'));
        o.amountTo = Math.round(o.amount * a1 / a2);
      }
      if (!fx2) o.amountTo = null;
      if (o.type !== 'transfer') o.to = null; else o.category = null;
      if (ex) Object.assign(ex, o);
      else store.push(nx = { ...o, id: uid(), created: Date.now() });
      if (ex && oldPhoto && oldPhoto !== ex.photo) delPhoto(oldPhoto);
      if (!isRec) S.lastAccount = o.account;
      save(); closeModal();
      if (isRec) applyRecurring();
      render(); toast(ex ? t('changed') : t('savedMsg'));
      if (nx && opt.onSaved) opt.onSaved(nx);
    };
    const del = sh.querySelector('[data-del]');
    if (del) del.onclick = () => {
      if (!confirm(isRec ? t('confirmDelRec') : t('confirmDelTx'))) return;
      store.splice(store.indexOf(ex), 1); delPhoto(ex.photo); save(); closeModal(); render(); toast(t('deleted'));
    };
    const img = sh.querySelector('[data-view]'); if (img) img.onclick = () => viewPhoto(img.src);
    const rp = sh.querySelector('[data-rmphoto]');
    if (rp) rp.onclick = () => { if (!confirm(t('confirmRmPhoto'))) return; grab(sh); o.photo = null; draw(); };
    const nb = sh.querySelector('[data-newbill]'); if (nb) nb.onclick = () => { closeModal(); openBill(); };
    if (!ex && !opt.preset) setTimeout(() => sh.querySelector('#f-amount')?.focus(), 50);
  };
  draw();
}

/* Счёт к оплате: фото квитанции, сумма, срок, номер счёта */
function openBill(id) {
  const ex = id ? S.bills.find(x => x.id === id) : null;
  const o = ex ? { ...ex } : { name: '', amount: 0, account: accById(S.lastAccount) ? S.lastAccount : activeAccounts()[0]?.id,
    category: null, due: '', iban: '', note: '', photo: null };
  let photo = o.photo ? PHOTOS[o.photo] || null : null;   // само фото (картинка)
  let photoChanged = false;
  const cats = S.categories.filter(c => c.kind === 'expense');
  const sh = modal(`${head(ex ? t('billT') : t('newBillT'))}
    <div id="b-photo"></div>
    <input type="file" id="b-file" accept="image/*" hidden>
    <label class="field"><span>${t('billName')}</span><input id="b-name" value="${esc(o.name)}" placeholder="${t('billPh')}"></label>
    <input class="amount" id="b-amount" inputmode="decimal" autocomplete="off" placeholder="${zero()} ${curSymbol(curOf(o.account))}" value="${amtInput(o.amount)}">
    <label class="field"><span>${t('payBy')}</span><input type="date" id="b-due" value="${o.due || ''}"></label>
    <label class="field"><span>${t('payFrom')}</span>${accSelect('b-acc', o.account)}</label>
    <div class="label">${t('category')}</div>
    <div class="chips">${cats.map(c => `<button data-cat="${c.id}" class="chip ${o.category === c.id ? 'on' : ''}">${esc(c.icon)} ${esc(c.name)}</button>`).join('')}</div>
    <div class="field"><span>${t('iban')}</span><input id="b-iban" value="${esc(o.iban)}" autocomplete="off" autocapitalize="characters" placeholder="${t('optional')}">
      <button type="button" class="link" data-copy style="font-size:15px">${t('copy')}</button></div>
    <label class="field"><span>${t('note')}</span><input id="b-note" value="${esc(o.note)}" placeholder="${t('optional')}"></label>
    ${ex ? `<button class="btn wide" data-paid>✓ ${t('paidBtn')}</button><button class="danger wide" data-del>${t('delBill')}</button>` : ''}
    <p class="note">${t('billFormNote')}</p>`);
  const file = sh.querySelector('#b-file');
  const drawPhoto = () => {
    sh.querySelector('#b-photo').innerHTML = photo
      ? `<div class="photo"><img src="${photo}" data-view alt="${t('receipt')}"><div class="row">
          <button type="button" class="link" data-shoot>${t('retake')}</button>
          <button type="button" class="link" data-rmphoto style="color:var(--red)">${t('rmPhoto')}</button></div></div>`
      : `<button type="button" class="ghost wide" data-shoot style="margin:0 0 12px">📷 ${t('takePhoto')}</button>`;
  };
  drawPhoto();
  sh.addEventListener('click', e => {
    const el = e.target;
    if (el.closest('[data-shoot]')) file.click();
    else if (el.closest('[data-rmphoto]')) { photo = null; photoChanged = true; drawPhoto(); }
    else if (el.closest('[data-view]')) viewPhoto(photo);
    else if (el.closest('[data-copy]')) { const v = sh.querySelector('#b-iban').value.trim(); if (v) copyText(v); }
    else if (el.closest('[data-cat]')) {
      const b = el.closest('[data-cat]');
      o.category = o.category === b.dataset.cat ? null : b.dataset.cat;   // повторное нажатие снимает выбор
      sh.querySelectorAll('[data-cat]').forEach(x => x.classList.toggle('on', x.dataset.cat === o.category));
    }
  });
  file.onchange = async () => {
    const f = file.files[0]; file.value = '';
    if (!f) return;
    try { photo = await shrinkPhoto(f); photoChanged = true; drawPhoto(); }
    catch (e) { toast(t('photoFail')); }
  };
  sh.querySelector('#b-acc').onchange = e => { sh.querySelector('#b-amount').placeholder = `${zero()} ${curSymbol(curOf(e.target.value))}`; };
  const grab = () => {
    o.name = sh.querySelector('#b-name').value.trim();
    o.amount = parseAmt(sh.querySelector('#b-amount').value);
    o.due = sh.querySelector('#b-due').value || '';
    o.account = sh.querySelector('#b-acc').value;
    o.iban = sh.querySelector('#b-iban').value.trim();
    o.note = sh.querySelector('#b-note').value.trim();
  };
  // записать счёт; false — если что-то не так
  const store = async () => {
    grab();
    if (!o.name) { toast(t('enterName')); return false; }
    if (isNaN(o.amount)) { toast(t('checkSum')); return false; }
    if (photoChanged) {
      const old = o.photo;
      if (photo) {
        const pid = uid();
        try { await putPhoto(pid, photo); } catch (e) { alert(t('photoSaveFail')); return false; }
        o.photo = pid;
      } else o.photo = null;
      if (old) delPhoto(old);
      photoChanged = false;
    }
    if (ex) Object.assign(ex, o); else S.bills.push({ ...o, id: uid(), created: Date.now() });
    save();
    return true;
  };
  sh.querySelector('[data-save]').onclick = async () => {
    if (!(await store())) return;
    closeModal(); render(); toast(t('savedMsg'));
  };
  const paid = sh.querySelector('[data-paid]');
  if (paid) paid.onclick = async () => {
    if (!(await store())) return;
    closeModal(); render(); payBill(ex);
  };
  const del = sh.querySelector('[data-del]');
  if (del) del.onclick = () => {
    if (!confirm(t('confirmDelBill'))) return;
    S.bills = S.bills.filter(x => x !== ex); delPhoto(ex.photo); save(); closeModal(); render(); toast(t('deleted'));
  };
  if (!ex) setTimeout(() => sh.querySelector('#b-name')?.focus(), 50);
}
/* «Оплачено»: открыть готовый расход; после записи убрать счёт, фото — оставить у расхода или удалить */
function payBill(b) {
  openTx(null, false, {
    preset: { type: 'expense', amount: b.amount || 0, account: accById(b.account) ? b.account : activeAccounts()[0]?.id,
      category: b.category, note: b.name, date: today() },
    onSaved: tx => {
      S.bills = S.bills.filter(x => x !== b);
      if (b.photo) { if (confirm(t('keepPhoto'))) tx.photo = b.photo; else delPhoto(b.photo); }
      save(); render(); toast(t('billPaid'));
    },
  });
}

function openSpend() {
  const sp = spendInfo();
  const row = (icon, name, sub, amt, cls = '') => `<div class="item">${icon ? `<span class="ico">${icon}</span>` : ''}
    <span class="grow"><div class="t">${name}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</span><span class="amt ${cls}">${amt}</span></div>`;
  const sh = modal(`<div class="sheet-head"><span></span><b>${t('canSpend')}</b><button class="link strong" data-x>${t('close')}</button></div>
    <div class="h2">${t('spendCards')}</div>
    <div class="list">${sp.accs.map(a => row(esc(a.icon), esc(a.name), accCur(a) !== S.currency ? '≈ ' + money(conv(sp.b[a.id] || 0, accCur(a))) : '', money(sp.b[a.id], accCur(a)))).join('') || row('', t('noAccs'), '', '')}
      ${row('', `<b>${t('sumTotal')}</b>`, '', `<b>${money(sp.have)}</b>`)}</div>
    <div class="h2">${t('upcoming')}</div>
    <div class="list">${sp.upcoming.map(r => row('🔁',
      r.type === 'transfer' ? `${esc(accName(r.to))}` : esc(catById(r.category)?.name || ''),
      `${shortDate(r.next)} · ${esc(accName(r.account))}`, '−' + money(r.amount, curOf(r.account)))).join('') || row('', t('nothingPlanned'), '', '')}
      ${sp.upcoming.length ? row('', `<b>${t('sumTotal')}</b>`, '', `<b>−${money(sp.planned)}</b>`) : ''}</div>
    ${sp.bills.length ? `<div class="h2">${t('bills')}</div><div class="list">${sp.bills.map(x => row('🧾', esc(x.name), x.due ? t('dueBy', shortDate(x.due)) : t('noDue'), '−' + money(x.amount, curOf(x.account)))).join('')}
      ${row('', `<b>${t('sumTotal')}</b>`, '', `<b>−${money(sp.billsSum)}</b>`)}</div>` : ''}
    <div class="card row"><b class="grow">${t('canSpend')}</b><b class="${sp.free < 0 ? 'neg' : ''}">${money(sp.free)}</b></div>
    <p class="note">${t('spendNote')}</p>
    <button class="ghost wide" data-goto-rec>${t('mRecurring')}</button>`);
  sh.querySelector('[data-goto-rec]').onclick = () => { closeModal(); ui.tab = 'more'; ui.sub = 'recurring'; render(); scrollTo(0, 0); };
}

function openReconcile(id) {
  const account = accById(id), cur = accCur(account), before = balances()[id];
  const sh = modal(`<div class="sheet-head"><b>${t('reconcile')}</b><button class="link" data-x>${t('cancel')}</button></div>
    <div class="card"><b>${esc(account.name)} · ${esc(cur)}</b>
      <div class="row" style="margin-top:10px"><span class="grow sub">${t('recorded')}</span><b>${money(before,cur)}</b></div></div>
    <label class="label" for="actual">${t('actual')} (${esc(cur)})</label>
    <input id="actual" class="amount" inputmode="decimal" autocomplete="off" placeholder="${zero()}">
    <div class="card" aria-live="polite" id="difference" hidden></div>
    <label class="field"><span>${t('note')}</span><input id="adjust-note" placeholder="${t('optional')}"></label>
    <p class="note">${t('reconcileHint')}</p>
    <button class="btn wide" data-adjust disabled>${t('adjust')}</button>`);
  const input = sh.querySelector('#actual'), preview = sh.querySelector('#difference'), button = sh.querySelector('[data-adjust]');
  function update() {
    const raw = input.value.trim();
    const actual = /^-?(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,]\d{1,2})?$/.test(raw) ? parseAmt(raw) : NaN;
    const delta = actual - before;
    const valid = Number.isSafeInteger(actual) && Number.isSafeInteger(delta);
    button.disabled = !valid || !delta;
    button.style.opacity = button.disabled ? '.45' : '1';
    preview.hidden = !raw;
    preview.className = 'card';
    if (button.disabled) {
      preview.textContent = valid ? t('matches') : t('checkSum');
      return;
    }
    const type = delta < 0 ? 'expense' : 'income';
    const key = 'adjust_' + type, name = t(key);
    const cat = S.categories.find(c => c.kind === type && c.id === key)
      || S.categories.find(c => c.kind === type && c.name === name)
      || { id: key, name, kind: type, icon: '⚖️' };
    preview.classList.add(delta < 0 ? 'neg' : 'pos');
    preview.textContent = cat.name + ' ' + (delta > 0 ? '+' : '−') + money(Math.abs(delta),cur);
    return {delta, type, cat, actual};
  }
  input.oninput = update;
  update();
  button.onclick = () => {
    const change = update();
    if (!change || !sh.isConnected) return;
    const {delta, type, cat, actual} = change;
    if (balances()[id] !== before) return openReconcile(id);
    if (!confirm([account.name, money(before,cur) + ' → ' + money(actual,cur), preview.textContent, t('adjust') + '?'].join('\n'))) return;
    const tx = {id: uid(), created: Date.now(), date: today(), account: id, type, amount: Math.abs(delta),
      category: cat.id, note: sh.querySelector('#adjust-note').value.trim() || t('reconcile')};
    const next = {...S, categories: S.categories.includes(cat) ? S.categories : [...S.categories,cat], tx: [...S.tx,tx]};
    if (!save(next)) return;
    S = next;
    closeModal(); render(); toast(t('matches'));
  };
}

function openAccount(id) {
  const ex = id ? accById(id) : null;
  const a = ex ? { ...ex } : { name: '', group: 'card', icon: '💳', start: 0, archived: false, currency: S.currency };
  const used = ex ? S.tx.some(x => x.account === id || x.to === id) || S.recurring.some(r => r.account === id || r.to === id) : false;
  const sh = modal(`${head(ex ? t('account') : t('newAccount'))}
    ${ex ? `<button class="ghost wide" data-accops style="margin-top:0">📋 ${t('accOps')}</button>
      <button class="ghost wide" data-reconcile style="margin-bottom:12px">⚖️ ${t('reconcile')}</button>` : ''}
    <label class="field"><span>${t('name')}</span><input id="a-name" value="${esc(a.name)}" placeholder="${t('accPh')}"></label>
    <label class="field"><span>${t('icon')}</span><input id="a-icon" value="${esc(a.icon)}" maxlength="4"></label>
    ${iconPicker('a-icon', a.icon)}
    <label class="field"><span>${t('type')}</span><select id="a-group">${GROUP_IDS.map(k => `<option value="${k}" ${a.group === k ? 'selected' : ''}>${t(k)}</option>`).join('')}</select></label>
    <label class="field"><span>${t('currencyW')}</span>${curSelect('a-cur', accCur(a))}</label>
    <label class="field"><span>${t('startBal')}</span><input id="a-start" inputmode="decimal" value="${amtInput(a.start)}" placeholder="${zero()}"></label>
    <p class="note">${t('startNote')}</p>
    <label class="field" id="a-ex-row" ${a.group === 'savings' ? 'hidden' : ''}><span>${t('excludeSpend')}</span><input type="checkbox" id="a-ex" ${a.excludeSpend ? 'checked' : ''}></label>
    ${ex ? `<label class="field"><span>${t('hideAcc')}</span><input type="checkbox" id="a-arch" ${a.archived ? 'checked' : ''}></label>
      <button class="danger wide" data-del>${t('delAcc')}</button>` : ''}`);
  bindIcons(sh);
  const ao = sh.querySelector('[data-accops]');
  if (ex) sh.querySelector('[data-reconcile]').onclick = () => openReconcile(id);
  if (ao) ao.onclick = () => { closeModal(); ui.tab = 'ops'; ui.sub = null; ui.month = thisMonth(); ui.filter = { acc: id }; render(); scrollTo(0, 0); };
  sh.querySelector('#a-group').onchange = e => { sh.querySelector('#a-ex-row').hidden = e.target.value === 'savings'; };
  sh.querySelector('[data-save]').onclick = () => {
    const name = sh.querySelector('#a-name').value.trim();
    if (!name) return toast(t('enterName'));
    const start = parseAmt(sh.querySelector('#a-start').value);
    if (isNaN(start)) return toast(t('checkStart'));
    const currency = sh.querySelector('#a-cur').value;
    if (ex && used && currency !== accCur(ex) && !confirm(t('confirmCur', currency))) return;
    Object.assign(a, { name, currency, icon: sh.querySelector('#a-icon').value.trim() || '💳', group: sh.querySelector('#a-group').value, start,
      archived: !!sh.querySelector('#a-arch')?.checked, excludeSpend: !!sh.querySelector('#a-ex').checked });
    if (ex) Object.assign(ex, a); else S.accounts.push({ ...a, id: uid() });
    save(); closeModal(); render(); toast(t('savedMsg'));
  };
  const del = sh.querySelector('[data-del]');
  if (del) del.onclick = () => {
    if (used) return alert(t('accUsed'));
    if (!confirm(t('confirmDelAcc'))) return;
    S.accounts = S.accounts.filter(x => x.id !== id);
    S.goals.forEach(g => g.accounts = g.accounts.filter(x => x !== id));
    save(); closeModal(); render();
  };
}

function openCategory(id, kind) {
  const ex = id ? catById(id) : null;
  const c = ex ? { ...ex } : { name: '', icon: '🏷️', kind: kind || 'expense' };
  const count = ex ? S.tx.filter(x => x.category === id).length + S.recurring.filter(r => r.category === id).length : 0;
  const sh = modal(`${head(ex ? t('categoryT') : c.kind === 'income' ? t('newIncSrc') : t('newExpCat'))}
    <label class="field"><span>${t('name')}</span><input id="c-name" value="${esc(c.name)}" placeholder="${t('catPh')}"></label>
    <label class="field"><span>${t('icon')}</span><input id="c-icon" value="${esc(c.icon)}" maxlength="4"></label>
    ${iconPicker('c-icon', c.icon)}
    ${ex ? `<button class="danger wide" data-del>${t('delCat')}</button>` : ''}`);
  bindIcons(sh);
  sh.querySelector('[data-save]').onclick = () => {
    const name = sh.querySelector('#c-name').value.trim();
    if (!name) return toast(t('enterName'));
    c.name = name; c.icon = sh.querySelector('#c-icon').value.trim() || '🏷️';
    if (ex) Object.assign(ex, c); else S.categories.push({ ...c, id: uid() });
    save(); closeModal(); render(); toast(t('savedMsg'));
  };
  const del = sh.querySelector('[data-del]');
  if (del) del.onclick = () => {
    if (count) return alert(t('catUsed', count));
    if (!confirm(t('confirmDelCat'))) return;
    S.categories = S.categories.filter(x => x.id !== id); save(); closeModal(); render();
  };
}

function openGoal(id) {
  const ex = id ? S.goals.find(g => g.id === id) : null;
  const g = ex ? { ...ex, accounts: [...ex.accounts] } : { name: '', icon: '🎯', target: 0, accounts: [] };
  const sh = modal(`${head(ex ? t('goalT') : t('newGoalT'))}
    <label class="field"><span>${t('name')}</span><input id="g-name" value="${esc(g.name)}" placeholder="${t('goalPh')}"></label>
    <label class="field"><span>${t('icon')}</span><input id="g-icon" value="${esc(g.icon)}" maxlength="4"></label>
    ${iconPicker('g-icon', g.icon)}
    <label class="field"><span>${t('targetSum', curSymbol(S.currency))}</span><input id="g-target" inputmode="decimal" value="${amtInput(g.target)}" placeholder="${zero()}"></label>
    ${!ex ? `<div class="checks"><label><input type="checkbox" id="g-new" checked><span>${t('piggy')}</span></label></div>
      <p class="note">${t('piggyNote')}</p>` : ''}
    <div class="label">${t('goalAccs')}</div>
    <div class="checks">${S.accounts.filter(a => !a.archived || g.accounts.includes(a.id)).map(a =>
      `<label><input type="checkbox" value="${a.id}" class="g-acc" ${g.accounts.includes(a.id) ? 'checked' : ''}><span>${esc(a.icon)} ${esc(a.name)}</span></label>`).join('')}</div>
    ${ex ? `<button class="danger wide" data-del>${t('delGoal')}</button><p class="note">${t('goalDelNote')}</p>` : ''}`);
  bindIcons(sh);
  sh.querySelector('[data-save]').onclick = () => {
    const name = sh.querySelector('#g-name').value.trim();
    if (!name) return toast(t('enterName'));
    const target = parseAmt(sh.querySelector('#g-target').value);
    if (isNaN(target)) return toast(t('checkSum'));
    g.name = name; g.icon = sh.querySelector('#g-icon').value.trim() || '🎯'; g.target = target;
    g.accounts = [...sh.querySelectorAll('.g-acc:checked')].map(x => x.value);
    if (sh.querySelector('#g-new')?.checked) {
      const aid = uid(); S.accounts.push({ id: aid, name, group: 'savings', icon: g.icon, start: 0, archived: false, currency: S.currency }); g.accounts.push(aid);
    }
    if (ex) Object.assign(ex, g); else S.goals.push({ ...g, id: uid() });
    save(); closeModal(); render(); toast(t('savedMsg'));
  };
  const del = sh.querySelector('[data-del]');
  if (del) del.onclick = () => {
    if (!confirm(t('confirmDelGoal'))) return;
    S.goals = S.goals.filter(x => x.id !== id); save(); closeModal(); render();
  };
}

/* ---------- обновление программы (только по кнопке) ----------
   Программа открывается из памяти телефона и не ждёт интернета.
   По кнопке: узнаём номер версии на сайте; если он другой — скачиваем все файлы
   и только потом, целиком, кладём их в память (APP_CACHE, как в sw.js). */
const APP_CACHE = 'finansy-app';
const APP_FILES = ['./', './index.html', './i18n.js', './app.js', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
let updating = false;
async function checkUpdate() {
  if (updating) return;
  updating = true;
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 60000);
  const get = f => fetch(f + (f.includes('?') ? '&' : '?') + 'fresh=' + Date.now(), { cache: 'no-store', signal: ctl.signal });
  try {
    toast(t('updChecking'));
    const res = await get('app.js');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const v = ((await res.text()).match(/APP_VERSION = '([^']+)'/) || [])[1];
    if (!v) throw new Error('no version');
    if (v === APP_VERSION) { toast(t('updLatest')); return; }
    if (!confirm(t('updAvailable', v))) return;
    toast(t('updLoading'));
    const got = await Promise.all(APP_FILES.map(async f => { const r = await get(f); if (!r.ok) throw new Error(f); return [f, r]; }));
    if ('caches' in window) {
      const c = await caches.open(APP_CACHE);
      for (const [f, r] of got) await c.put(f, r);
    }
    try { sessionStorage.setItem('updated', '1'); } catch (e) { }
    location.reload();
  } catch (e) { toast(t('updFail')); }
  finally { clearTimeout(timer); updating = false; }
}

/* ---------- резервная копия ---------- */
async function exportData() {
  const name = `finansy-${today()}.json`;
  const photos = {}; usedPhotoIds().forEach(id => { if (PHOTOS[id]) photos[id] = PHOTOS[id]; });   // фото квитанций — тоже в копию
  const file = new File([JSON.stringify({ ...S, photos }, null, 1)], name, { type: 'application/json' });
  const mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const done = () => { S.lastBackup = Date.now(); save(); render(); toast(t('backupSaved')); };
  if (mobile && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); done(); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  done();
}
$('#importFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!Array.isArray(d.accounts) || !Array.isArray(d.tx)) throw new Error(t('notBackup'));
    if (!confirm(t('importConfirm', d.tx.length))) return;
    const photos = d.photos || {}; delete d.photos;
    S = d; fixData();
    for (const [pid, p] of Object.entries(photos)) await putPhoto(pid, p).catch(() => {});
    cleanPhotos();
    save(); applyRecurring(); fetchRates(); ui.sub = null; ui.tab = 'home'; render(); toast(t('loaded'));
  } catch (err) { alert(t('importFail', err.message)); }
};
function wipe() {
  if (!confirm(t('wipe1'))) return;
  if (!confirm(t('wipe2'))) return;
  S = defaults(S.lang); fixData(); cleanPhotos(); save(); ui.sub = null; ui.tab = 'home'; render();
}

/* ---------- обработка нажатий ---------- */
const ACT = {
  tab: el => { ui.tab = el.dataset.v; ui.sub = null; ui.filter = null; ui.reorder = false; render(); scrollTo(0, 0); },
  add: () => openTx(),
  tx: el => openTx(el.dataset.id),
  nav: el => {
    const d = +el.dataset.v;
    if (el.dataset.scope === 'ops') ui.month = shiftMonth(ui.month, d);
    else if (ui.rep === 'month') ui.repMonth = shiftMonth(ui.repMonth, d);
    else ui.repYear += d;
    render();
  },
  rep: el => { ui.rep = el.dataset.v; render(); },
  catops: el => { ui.filter = { cat: el.dataset.id, prefix: el.dataset.p }; ui.tab = 'ops'; render(); scrollTo(0, 0); },
  clearfilter: () => { ui.filter = null; render(); },
  sub: el => { ui.sub = el.dataset.v; ui.reorder = false; render(); scrollTo(0, 0); },
  back: () => { ui.sub = null; ui.reorder = false; render(); },
  reorder: () => { ui.reorder = !ui.reorder; render(); },
  goto: el => { ui.tab = el.dataset.tab; ui.sub = el.dataset.sub || null; render(); scrollTo(0, 0); },
  lang: el => { S.lang = el.dataset.v; applyLang(S.lang); save(); render(); },
  spend: openSpend,
  rates: () => fetchRates(true),
  acc: el => openAccount(el.dataset.id),
  cat: el => openCategory(el.dataset.id, el.dataset.kind),
  goal: el => openGoal(el.dataset.id),
  rec: el => openTx(el.dataset.id, true),
  bill: el => openBill(el.dataset.id),
  export: exportData,
  update: checkUpdate,
  import: () => $('#importFile').click(),
  wipe,
};
document.addEventListener('change', e => {
  const el = e.target;
  if (el.closest('#modal')) return;
  if (el.id === 'main-cur') setMainCurrency(el.value);
  else if (el.dataset.rate) {
    const v = parseFloat(el.value.replace(/\s/g, '').replace(',', '.'));
    if (el.value.trim() && !(v > 0)) { toast(t('checkRate')); return; }
    if (v > 0) S.rates.manual[el.dataset.rate] = v; else delete S.rates.manual[el.dataset.rate];
    save(); render(); toast(t('rateSaved'));
  }
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && !el.closest('#modal')) ACT[el.dataset.act]?.(el);
});

/* ---------- запуск ---------- */
load();
if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // когда на сайте появилась новая версия и она установилась — один раз перезагрузить страницу
  const hadSW = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadSW || reloaded || !$('#modal').hidden) return;   // не мешать, если открыто окно с вводом
    reloaded = true; location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
applyRecurring();
render();
fetchRates();
loadPhotos().then(render);
try { if (sessionStorage.getItem('updated')) { sessionStorage.removeItem('updated'); setTimeout(() => toast(t('updDone', APP_VERSION)), 400); } } catch (e) { }
