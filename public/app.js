/* app.js – Stadens vatten. Tekniska system i staden: vatten, avlopp och
   återvinning, och hur de förändrats över tid. Teknik åk 4–6 (Lgr22 TK.4-6.1.1).
   Allt ritas i kod, ingen bildfil och ingen talsyntes – bara förinspelade
   mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'vatten') ritaVatten(w, h);
  else if (typ === 'atervinning') ritaAtervinning(w, h);
  else ritaTid(w, h);
}

/* varningstriangel med utropstecken */
function varning(x, y, s) {
  ctx.fillStyle = '#E8B23A';
  ctx.strokeStyle = '#8A5A1E';
  ctx.lineWidth = Math.max(2, s * 0.05);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.58);
  ctx.lineTo(x + s * 0.58, y + s * 0.46);
  ctx.lineTo(x - s * 0.58, y + s * 0.46);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4A3418';
  ctx.beginPath(); ctx.roundRect(x - s * 0.06, y - s * 0.24, s * 0.12, s * 0.38, s * 0.05); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y + s * 0.28, s * 0.07, 0, Math.PI * 2); ctx.fill();
}

function gnista(x, y, s) {
  ctx.strokeStyle = '#D2553F';
  ctx.lineWidth = Math.max(2, s * 0.07);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.05, y - s * 0.30);
  ctx.lineTo(x - s * 0.12, y + s * 0.02);
  ctx.lineTo(x + s * 0.04, y + s * 0.02);
  ctx.lineTo(x - s * 0.08, y + s * 0.32);
  ctx.stroke();
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Nivå 1: sjön, vattenverket, vattentornet, kranen i huset och avloppet till reningsverket. */
function ritaVatten(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  /* himmel */
  ctx.fillStyle = '#EAF2F6';
  ctx.fillRect(0, 0, w, h * 0.42);
  /* sjö till vänster */
  const sjoY = h * 0.70;
  ctx.fillStyle = '#BBD9E6';
  ctx.beginPath();
  ctx.roundRect(w * 0.02, sjoY, w * 0.24, h * 0.24, u * 0.02); ctx.fill();
  ctx.strokeStyle = '#7FAEC2'; ctx.lineWidth = Math.max(2, u * 0.006); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const y = sjoY + h * 0.06 + i * h * 0.06;
    ctx.beginPath();
    ctx.moveTo(w * 0.05, y);
    ctx.quadraticCurveTo(w * 0.09, y - h * 0.025, w * 0.13, y);
    ctx.quadraticCurveTo(w * 0.17, y + h * 0.025, w * 0.21, y);
    ctx.stroke();
  }
  text('sjö', w * 0.14, sjoY - h * 0.05, u * 0.035, '#6E7F8A');

  /* vattenverk: byggnad med tak och rör in från sjön */
  const vx = w * 0.32, vy = h * 0.46, vw = w * 0.18, vh = h * 0.26;
  ctx.fillStyle = '#FFFDF8'; ctx.strokeStyle = '#C9B9A6'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, u * 0.02); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9FB4A6';
  ctx.beginPath();
  ctx.moveTo(vx - u * 0.012, vy);
  ctx.lineTo(vx + vw / 2, vy - vh * 0.38);
  ctx.lineTo(vx + vw + u * 0.012, vy);
  ctx.closePath(); ctx.fill();
  /* rör sjö -> verk */
  ctx.strokeStyle = '#6E9AAE'; ctx.lineWidth = Math.max(5, u * 0.016);
  ctx.beginPath(); ctx.moveTo(w * 0.25, sjoY + h * 0.12); ctx.lineTo(vx, sjoY + h * 0.12); ctx.lineTo(vx, vy + vh * 0.7); ctx.stroke();
  text('vattenverk', vx + vw / 2, vy + vh + h * 0.075, u * 0.037, '#3E4A42');

  /* vattentorn */
  const tx = w * 0.60, tw = w * 0.10, ty = h * 0.30;
  ctx.strokeStyle = '#C9B9A6'; ctx.lineWidth = Math.max(3, u * 0.01);
  ctx.beginPath(); ctx.moveTo(tx + tw * 0.25, ty + h * 0.16); ctx.lineTo(tx + tw * 0.12, h * 0.78);
  ctx.moveTo(tx + tw * 0.75, ty + h * 0.16); ctx.lineTo(tx + tw * 0.88, h * 0.78); ctx.stroke();
  ctx.fillStyle = '#A9C4D2'; ctx.beginPath();
  ctx.ellipse(tx + tw / 2, ty + h * 0.10, tw * 0.62, h * 0.10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8FB3C4';
  ctx.beginPath(); ctx.ellipse(tx + tw / 2, ty + h * 0.045, tw * 0.62, h * 0.055, 0, 0, Math.PI * 2); ctx.fill();
  text('vattentorn', tx + tw / 2, h * 0.86, u * 0.037, '#3E4A42');
  /* rör verk -> torn */
  ctx.strokeStyle = '#6E9AAE'; ctx.lineWidth = Math.max(5, u * 0.016);
  ctx.beginPath(); ctx.moveTo(vx + vw, vy + vh * 0.4); ctx.lineTo(tx + tw / 2, vy + vh * 0.4); ctx.lineTo(tx + tw / 2, ty + h * 0.16); ctx.stroke();

  /* hus med kran till höger */
  const hx = w * 0.76, hy = h * 0.30, hw = w * 0.20, hh = h * 0.40;
  ctx.fillStyle = '#F6E3D2'; ctx.strokeStyle = '#C9B9A6'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(hx, hy, hw, hh, u * 0.02); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#D98C63';
  ctx.beginPath(); ctx.moveTo(hx - u * 0.015, hy); ctx.lineTo(hx + hw / 2, hy - hh * 0.22); ctx.lineTo(hx + hw + u * 0.015, hy); ctx.closePath(); ctx.fill();
  /* kran */
  ctx.strokeStyle = '#7D8A93'; ctx.lineWidth = Math.max(4, u * 0.014); ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(hx + hw * 0.30, hy + hh * 0.62);
  ctx.lineTo(hx + hw * 0.30, hy + hh * 0.42);
  ctx.lineTo(hx + hw * 0.52, hy + hh * 0.42);
  ctx.stroke();
  ctx.fillStyle = '#8FB9CC';
  ctx.beginPath(); ctx.ellipse(hx + hw * 0.52, hy + hh * 0.55, u * 0.012, u * 0.018, 0, 0, Math.PI * 2); ctx.fill();
  text('kran', hx + hw * 0.5, hy + hh * 0.78, u * 0.037, '#3E4A42');
  /* rör torn -> hus */
  ctx.strokeStyle = '#6E9AAE'; ctx.lineWidth = Math.max(5, u * 0.016);
  ctx.beginPath(); ctx.moveTo(tx + tw / 2, h * 0.62); ctx.lineTo(hx, h * 0.62); ctx.stroke();

  /* avlopp: ned från huset till reningsverket längst ner till höger */
  ctx.strokeStyle = '#9C8F7E'; ctx.lineWidth = Math.max(5, u * 0.016);
  ctx.beginPath(); ctx.moveTo(hx + hw * 0.30, hy + hh); ctx.lineTo(hx + hw * 0.30, h * 0.90); ctx.lineTo(w * 0.60, h * 0.90); ctx.stroke();
  const rx = w * 0.40, ry = h * 0.84;
  ctx.fillStyle = '#FFFDF8'; ctx.strokeStyle = '#C9B9A6'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(rx, ry, w * 0.16, h * 0.12, u * 0.02); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#BBD9E6';
  ctx.beginPath(); ctx.arc(rx + w * 0.04, ry + h * 0.06, u * 0.018, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(rx + w * 0.09, ry + h * 0.06, u * 0.018, 0, Math.PI * 2); ctx.fill();
  text('reningsverk', rx + w * 0.08, ry - h * 0.035, u * 0.037, '#3E4A42');
  /* pil tillbaka till sjön */
  ctx.strokeStyle = '#7FAEC2'; ctx.lineWidth = Math.max(3, u * 0.009);
  ctx.beginPath(); ctx.moveTo(rx, h * 0.93); ctx.lineTo(w * 0.24, h * 0.93); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.24, h * 0.93); ctx.lineTo(w * 0.27, h * 0.90); ctx.moveTo(w * 0.24, h * 0.93); ctx.lineTo(w * 0.27, h * 0.96); ctx.stroke();
}

/* Nivå 2: fyra kärl och en pil som visar att materialet blir nya saker. */
function ritaAtervinning(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  const karl = [
    { f: '#9CC7A4', kant: '#5E8F6B', namn: 'glas', sak: 'flaska' },
    { f: '#A9C4DE', kant: '#5F7FA3', namn: 'papper', sak: 'tidning' },
    { f: '#CFCBC2', kant: '#8A8478', namn: 'metall', sak: 'burk' },
    { f: '#DCC29A', kant: '#9A7C4E', namn: 'mat', sak: 'äpple' }
  ];
  const bw = Math.min(w * 0.16, h * 0.30), gap = w * 0.045;
  const tot = karl.length * bw + (karl.length - 1) * gap;
  let x = (w - tot) / 2;
  const by = h * 0.44, bh = h * 0.34;
  karl.forEach(function (k) {
    /* lock */
    ctx.fillStyle = k.kant;
    ctx.beginPath(); ctx.roundRect(x - bw * 0.05, by - bh * 0.10, bw * 1.10, bh * 0.13, u * 0.015); ctx.fill();
    /* kropp */
    ctx.fillStyle = k.f; ctx.strokeStyle = k.kant; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x, by, bw, bh, u * 0.02); ctx.fill(); ctx.stroke();
    /* öppning */
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.beginPath(); ctx.roundRect(x + bw * 0.18, by + bh * 0.14, bw * 0.64, bh * 0.10, u * 0.01); ctx.fill();
    /* sak ovanför, som blir ny */
    const sx = x + bw / 2, sy = by - bh * 0.34, s = bw * 0.30;
    ctx.strokeStyle = k.kant; ctx.fillStyle = '#FFFDF8'; ctx.lineWidth = 2.5;
    if (k.sak === 'flaska') {
      ctx.beginPath();
      ctx.moveTo(sx - s * 0.32, sy + s); ctx.lineTo(sx - s * 0.32, sy + s * 0.2);
      ctx.lineTo(sx - s * 0.14, sy - s * 0.3); ctx.lineTo(sx + s * 0.14, sy - s * 0.3);
      ctx.lineTo(sx + s * 0.32, sy + s * 0.2); ctx.lineTo(sx + s * 0.32, sy + s);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (k.sak === 'tidning') {
      ctx.beginPath(); ctx.roundRect(sx - s, sy - s * 0.6, s * 2, s * 1.2, u * 0.008); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = k.kant; ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(sx - s * 0.75, sy - s * 0.25 + i * s * 0.32); ctx.lineTo(sx + s * 0.75, sy - s * 0.25 + i * s * 0.32); ctx.stroke();
      }
    } else if (k.sak === 'burk') {
      ctx.beginPath(); ctx.roundRect(sx - s * 0.55, sy - s * 0.8, s * 1.1, s * 1.7, u * 0.008); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx - s * 0.6, sy - s * 0.55); ctx.lineTo(sx + s * 0.6, sy - s * 0.55); ctx.stroke();
    } else {
      ctx.fillStyle = '#D98C63'; ctx.strokeStyle = '#A65E38';
      ctx.beginPath(); ctx.arc(sx, sy + s * 0.1, s * 0.72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#6E7F4E'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx, sy - s * 0.6); ctx.lineTo(sx + s * 0.1, sy - s * 0.95); ctx.stroke();
    }
    text(k.namn, x + bw / 2, by + bh + h * 0.075, u * 0.04, '#3E4A42');
    x += bw + gap;
  });
  /* återvinningens pil */
  ctx.strokeStyle = '#6E7F4E'; ctx.lineWidth = Math.max(3, u * 0.010); ctx.lineCap = 'round';
  const ax = w * 0.5, ay = h * 0.20, ar = Math.min(w * 0.30, h * 0.22);
  ctx.beginPath(); ctx.arc(ax, ay, ar, Math.PI * 0.15, Math.PI * 1.55); ctx.stroke();
  const ex = ax + ar * Math.cos(Math.PI * 1.55), ey = ay + ar * Math.sin(Math.PI * 1.55);
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - u * 0.028, ey - u * 0.014);
  ctx.moveTo(ex, ey); ctx.lineTo(ex + u * 0.010, ey + u * 0.030); ctx.stroke();
  text('blir nya saker', ax, ay + ar + h * 0.035, u * 0.036, '#4F5F3A');
}

/* Nivå 3: förr till vänster (brunn, utedass), nu till höger (kran, soptunna). */
function ritaTid(w, h) {
  const u = Math.min(w, h);
  /* vänster halva i sepia, höger i nutid */
  ctx.fillStyle = '#EFE3CF';
  ctx.fillRect(0, 0, w * 0.5, h);
  ctx.fillStyle = '#F4F1EA';
  ctx.fillRect(w * 0.5, 0, w * 0.5, h);
  ctx.strokeStyle = '#C9B9A6'; ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.06); ctx.lineTo(w * 0.5, h * 0.94); ctx.stroke();
  ctx.setLineDash([]);
  /* mark */
  ctx.fillStyle = '#CDBF9F';
  ctx.fillRect(0, h * 0.80, w * 0.5, h * 0.20);
  ctx.fillStyle = '#C8CBBF';
  ctx.fillRect(w * 0.5, h * 0.80, w * 0.5, h * 0.20);

  /* brunn */
  const bx = w * 0.16, by = h * 0.52;
  ctx.fillStyle = '#B8A88C'; ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(bx - w * 0.055, by, w * 0.11, h * 0.28, u * 0.012); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#6E7F8A';
  ctx.beginPath(); ctx.ellipse(bx, by, w * 0.055, h * 0.035, 0, 0, Math.PI * 2); ctx.fill();
  /* vev och hink */
  ctx.strokeStyle = '#7A6A4E'; ctx.lineWidth = Math.max(3, u * 0.009);
  ctx.beginPath(); ctx.moveTo(bx - w * 0.05, by - h * 0.14); ctx.lineTo(bx + w * 0.05, by - h * 0.14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bx, by - h * 0.14); ctx.lineTo(bx, by - h * 0.02); ctx.stroke();
  ctx.fillStyle = '#9FB4A6';
  ctx.beginPath(); ctx.roundRect(bx - u * 0.022, by - h * 0.02, u * 0.044, h * 0.06, u * 0.008); ctx.fill();
  text('brunn', bx, h * 0.90, u * 0.042, '#5A4A34');

  /* utedass */
  const dx = w * 0.36, dy = h * 0.48, dw = w * 0.11, dh = h * 0.30;
  ctx.fillStyle = '#C9A882'; ctx.strokeStyle = '#8A6A48'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(dx, dy, dw, dh, u * 0.012); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9A7C58';
  ctx.beginPath(); ctx.moveTo(dx - u * 0.012, dy); ctx.lineTo(dx + dw / 2, dy - dh * 0.22); ctx.lineTo(dx + dw + u * 0.012, dy); ctx.closePath(); ctx.fill();
  /* dörr med hjärta */
  ctx.strokeStyle = '#7A5A38'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(dx + dw * 0.22, dy + dh * 0.20, dw * 0.56, dh * 0.66, u * 0.006); ctx.stroke();
  ctx.fillStyle = '#7A5A38';
  const hxx = dx + dw * 0.5, hyy = dy + dh * 0.30, hs = u * 0.010;
  ctx.beginPath(); ctx.arc(hxx - hs, hyy, hs, 0, Math.PI * 2); ctx.arc(hxx + hs, hyy, hs, 0, Math.PI * 2);
  ctx.moveTo(hxx - hs * 2, hyy); ctx.lineTo(hxx, hyy + hs * 2.2); ctx.lineTo(hxx + hs * 2, hyy); ctx.fill();
  text('utedass', dx + dw / 2, h * 0.90, u * 0.042, '#5A4A34');

  /* nutid: kran med droppe */
  const kx = w * 0.64, ky = h * 0.40;
  ctx.strokeStyle = '#7D8A93'; ctx.lineWidth = Math.max(5, u * 0.016); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(kx, ky + h * 0.18); ctx.lineTo(kx, ky); ctx.lineTo(kx + w * 0.10, ky); ctx.stroke();
  ctx.fillStyle = '#8FB9CC';
  ctx.beginPath(); ctx.ellipse(kx + w * 0.10, ky + h * 0.05, u * 0.014, u * 0.020, 0, 0, Math.PI * 2); ctx.fill();
  text('kran', kx + w * 0.05, h * 0.66, u * 0.042, '#3E4A42');

  /* nutid: soptunna med lock och pilarna */
  const sx2 = w * 0.80, sy2 = h * 0.50, sw = w * 0.11, sh = h * 0.28;
  ctx.fillStyle = '#9CC7A4'; ctx.strokeStyle = '#5E8F6B'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(sx2, sy2, sw, sh, u * 0.012); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5E8F6B';
  ctx.beginPath(); ctx.roundRect(sx2 - sw * 0.06, sy2 - h * 0.045, sw * 1.12, h * 0.05, u * 0.008); ctx.fill();
  /* återvinningspil */
  ctx.strokeStyle = '#5E8F6B'; ctx.lineWidth = Math.max(2, u * 0.008);
  ctx.beginPath(); ctx.arc(sx2 + sw / 2, sy2 + sh * 0.45, sw * 0.26, Math.PI * 0.2, Math.PI * 1.5); ctx.stroke();
  text('återvinning', sx2 + sw / 2, h * 0.90, u * 0.042, '#3E4A42');
}

function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  layout();
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', function () {
    if (!S.klar || $('#nastarad').hidden) return;
    $('#nastarad').hidden = true;
    stegaVidare();
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
