(() => {
const C = CONFIG, T = C.text, $ = s => document.querySelector(s);
document.title = `Happy Birthday ${C.herName} 🌻`;
document.querySelectorAll('[data-c]').forEach(e => e.textContent = T[e.dataset.c]);

/* ---------- flowers (drawn in SVG, no image files needed) ---------- */
const P = (n, rx, ry, cy, f, rot = 0) => Array.from({length: n}, (_, i) =>
  `<ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${i * 360 / n + rot} 50 50)"/>`).join('');
const seeds = () => { let s = ''; for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 2.6 * Math.sqrt(i);
  s += `<circle cx="${50 + r * Math.cos(a)}" cy="${50 + r * Math.sin(a)}" r="1.5" fill="#2e1a0c"/>`; } return s; };
const F = {
  sunflower: () => P(18, 6, 17, 22, '#f1a900') + P(18, 6.5, 16, 24, '#ffd23f', 10) + '<circle cx="50" cy="50" r="17" fill="#5a3412"/>' + seeds(),
  rose: () => P(8, 13, 16, 28, '#f08aa8') + '<circle cx="50" cy="50" r="19" fill="#d9487a"/><circle cx="50" cy="50" r="13" fill="#c23367"/><path d="M50 41a9 9 0 1 1-8 9 5 5 0 1 1 7 3" fill="none" stroke="#f9c6d4" stroke-width="2"/>',
  tulip: () => '<path d="M28 30Q28 70 50 74Q72 70 72 30L61 44L50 24L39 44Z" fill="#f2698a"/><path d="M39 44L50 24L61 44Q50 62 39 44Z" fill="#e0457a"/>',
  lily: () => P(6, 9, 26, 24, '#fff1f4') + P(6, 4, 20, 28, '#f9b3c8', 30) + '<circle cx="50" cy="50" r="5" fill="#ffd23f"/>',
  daisy: () => P(14, 5, 17, 22, '#fff') + '<circle cx="50" cy="50" r="10" fill="#f6b800"/>'
};
const stemmed = t => `<svg viewBox="0 0 100 170" aria-hidden="true"><path d="M50 90Q46 130 50 170" stroke="#4f8a3c" stroke-width="4" fill="none"/><path d="M48 135Q28 120 26 105Q44 110 48 135Z" fill="#6aa84f"/>${F[t]()}</svg>`;
$('#heroFlower').innerHTML = `<svg viewBox="0 0 100 100">${F.sunflower()}</svg>`;
$('#garden').innerHTML = ['daisy', 'tulip', 'sunflower', 'rose', 'lily'].map(t =>
  `<button class="fl ${t === 'sunflower' ? 'main' : ''}" data-f="${t}" aria-label="${t}">${stemmed(t)}</button>`).join('');
$('#garden').onclick = e => { const b = e.target.closest('.fl'); if (b) $('#flowerMsg').textContent = C.flowerMessages[b.dataset.f]; };
$('#bouquet').innerHTML = ['sunflower', 'rose', 'sunflower', 'rose', 'sunflower'].map((t, i) =>
  `<div class="b" style="transition-delay:${i * .3}s">${stemmed(t)}</div>`).join('');

/* ---------- utilities ---------- */
const toast = (m, ms = 4500) => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove('show'), ms); };
const heart = (x, y, ch = '❤️') => { const h = document.createElement('div'); h.className = 'heart'; h.textContent = ch; h.style.left = x - 12 + 'px'; h.style.top = y - 12 + 'px'; document.body.append(h); setTimeout(() => h.remove(), 1400); };
document.addEventListener('click', e => heart(e.clientX, e.clientY));
const pc = ['#ffd23f', '#f9c6d4', '#ffffff', '#f6b800'];
for (let i = 0; i < 18; i++) { const p = document.createElement('i'); p.className = 'pt';
  p.style.cssText = `left:${Math.random() * 100}%;background:${pc[i % 4]};animation-duration:${9 + Math.random() * 8}s;animation-delay:-${Math.random() * 15}s`; $('#petals').append(p); }

/* ---------- countdown, days together, locations ---------- */
const [bm, bd] = C.birthday.split('-').map(Number), now = new Date();
let nb = new Date(now.getFullYear(), bm - 1, bd);
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
if (+nb === +today) $('#countdown').textContent = `Today is your day, ${C.herName}! 🎉`;
else { if (nb < today) nb.setFullYear(nb.getFullYear() + 1); $('#countdown').textContent = `${Math.round((nb - today) / 864e5)} days until your birthday 🌻`; }
$('#days').textContent = Math.max(0, Math.floor((now - new Date(C.togetherSince)) / 864e5)).toLocaleString();
$('#yc').textContent = C.yourCity; $('#hc').textContent = C.herCity; $('#km').textContent = C.distanceKm;
const md = C.meetingDate && Math.ceil((new Date(C.meetingDate) - today) / 864e5);
$('#meet').textContent = md > 0 ? `${md} days until I see you. ${C.meetingText}` : C.meetingText;
$('#miss').innerHTML = C.longDistanceMessages.map((m, i) => `<p style="animation-delay:${i * 1.2}s">${m}</p>`).join('');

/* ---------- globe ---------- */
$('#globe').innerHTML = `<defs><radialGradient id="g" cx=".35" cy=".3"><stop offset="0" stop-color="#7d5aa6"/><stop offset="1" stop-color="#2a1740"/></radialGradient></defs>
<circle cx="180" cy="125" r="112" fill="url(#g)" stroke="#ffd96b66"/>
<g fill="#ffd96b33"><path d="M95 90q25-25 55-5 10 25-15 40-30 5-40-35z"/><path d="M200 70q40-15 60 15 5 30-25 35-35 0-35-50z"/><path d="M205 150q30-10 40 20-10 30-35 20z"/></g>
<g stroke="#ffffff22" fill="none"><ellipse cx="180" cy="125" rx="112" ry="40"/><ellipse cx="180" cy="125" rx="50" ry="112"/></g>
<path id="rt" class="route" d="M110 105Q180 15 250 150" stroke="#ff8fb1" stroke-width="2.5" fill="none"/>
<circle class="dot" cx="110" cy="105" r="6" fill="#ffd23f"/><circle class="dot" cx="250" cy="150" r="6" fill="#ffd23f"/>
<text x="110" y="124" fill="#fff" font-size="11" text-anchor="middle">${C.yourCity}</text><text x="250" y="170" fill="#fff" font-size="11" text-anchor="middle">${C.herCity}</text>
<text font-size="16" text-anchor="middle">❤<animateMotion dur="4s" repeatCount="indefinite"><mpath href="#rt"/></animateMotion></text>`;

/* ---------- envelopes ---------- */
const envelope = (id, onOpen) => { const el = $(id), go = () => { if (!el.classList.contains('open')) { el.classList.add('open'); onOpen && onOpen(); } };
  el.onclick = go; el.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && go(); };
$('#paper1').innerHTML = C.loveLetter.map(l => `<p>${l}</p>`).join('');
envelope('#env');
envelope('#env2', () => { const p = $('#paper2'); let i = 0; p.textContent = '';
  const t = setInterval(() => { p.textContent += C.finalLetter[i++]; p.scrollTop = p.scrollHeight; if (i >= C.finalLetter.length) clearInterval(t); }, 35); });

/* ---------- gallery + slideshow ---------- */
const ph = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fde8ee"/><circle cx="50" cy="42" r="14" fill="#f6b800"/><circle cx="50" cy="42" r="7" fill="#5a3412"/><text x="50" y="80" font-size="8" text-anchor="middle" fill="#a0506a">Add your photo here</text></svg>`)}`;
$('#gallery').innerHTML = C.photos.map((p, i) => `<figure class="ph" style="--r:${(i % 2 ? 2 : -2) - i % 3}deg" data-i="${i}"><img src="${p.src}" alt="${p.caption}" loading="lazy" onerror="this.onerror=null;this.src='${ph}'"><span>${p.caption}</span></figure>`).join('');
let si = 0, st;
const showAt = i => { si = (i + C.photos.length) % C.photos.length; const p = C.photos[si], im = $('#showImg'); im.onerror = () => { im.onerror = null; im.src = ph; }; im.src = p.src; $('#showCap').textContent = p.caption; };
const stop = () => { clearInterval(st); $('#show').hidden = true; };
$('#gallery').onclick = e => { const f = e.target.closest('.ph'); if (f) { $('#show').hidden = false; showAt(+f.dataset.i); } };
$('#slideBtn').onclick = () => { $('#show').hidden = false; showAt(0); clearInterval(st); st = setInterval(() => showAt(si + 1), 3500); };
$('#close').onclick = stop;

/* ---------- fireworks, confetti, balloons ---------- */
const cv = $('#fx'), cx = cv.getContext('2d'); let ps = [], run = false;
const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
const loop = () => { cx.clearRect(0, 0, cv.width, cv.height);
  ps = ps.filter(p => p.l > 0); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += p.g; p.l--; cx.globalAlpha = Math.min(1, p.l / 25); cx.fillStyle = p.c;
    p.r ? cx.fillRect(p.x, p.y, 6, 9) : (cx.beginPath(), cx.arc(p.x, p.y, 2.5, 0, 7), cx.fill()); });
  ps.length ? requestAnimationFrame(loop) : (run = false, cx.clearRect(0, 0, cv.width, cv.height)); };
const kick = () => { if (!run) { run = true; requestAnimationFrame(loop); } };
const col = () => ['#ffd23f', '#ff8fb1', '#fff', '#ff7a45', '#a6e3ff'][Math.random() * 5 | 0];
const burst = (x = Math.random() * cv.width, y = Math.random() * cv.height * .5) => { const c = col();
  for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, s = 1 + Math.random() * 4; ps.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .05, l: 60 + Math.random() * 30, c}); } kick(); };
const confetti = n => { for (let i = 0; i < n; i++) ps.push({x: Math.random() * cv.width, y: -10, vx: Math.random() * 2 - 1, vy: 1 + Math.random() * 3, g: .03, l: 200, c: col(), r: 1}); kick(); };
const balloons = () => { for (let i = 0; i < 8; i++) { const b = document.createElement('div'); b.className = 'balloon';
  b.style.cssText = `left:${5 + i * 12}%;background:${['#ffd23f', '#ff8fb1', '#fff', '#f6b800'][i % 4]};animation-delay:${i * .4}s`; document.body.append(b); setTimeout(() => b.remove(), 9000); } };

/* ---------- cake + celebration ---------- */
const flame = x => `<g class="flame"><ellipse cx="${x}" cy="62" rx="5" ry="9" fill="#ff9d2e"/><ellipse cx="${x}" cy="64" rx="2.5" ry="5" fill="#fff3a0"/></g><rect x="${x - 2}" y="70" width="4" height="26" fill="#f08aa8"/>`;
$('#cake').innerHTML = `<ellipse cx="100" cy="176" rx="90" ry="9" fill="#e7c9a0"/><rect x="25" y="130" width="150" height="44" rx="10" fill="#f9c6d4"/><rect x="48" y="94" width="104" height="38" rx="9" fill="#fff2c9"/>
<path d="M48 104q13 16 26 0t26 0 26 0 26 0" fill="#fff" opacity=".8"/>${[60, 80, 100, 120, 140].map(flame).join('')}<circle cx="60" cy="150" r="4" fill="#d9487a"/><circle cx="100" cy="155" r="4" fill="#f6b800"/><circle cx="140" cy="150" r="4" fill="#d9487a"/>`;
const celebrate = () => { $('#cake').classList.add('out'); $('#bday').classList.add('show'); $('#bouquet').classList.add('bloom');
  [0, 300, 600, 900, 1300].forEach(t => setTimeout(burst, t)); confetti(120); balloons(); };
$('#wish').onclick = () => { celebrate(); $('#wish').textContent = 'Celebrate again ✨'; };

/* ---------- hug, kiss, gift ---------- */
const overlay = (em, msg) => { const o = $('#overlay'); o.innerHTML = `<div>${em}<p class="script">${msg}</p></div>`; o.hidden = false;
  for (let i = 0; i < 10; i++) setTimeout(() => heart(innerWidth / 2 + (Math.random() - .5) * 240, innerHeight / 2 + 80, '💛'), i * 150); setTimeout(() => o.hidden = true, 2300); };
$('#hug').onclick = () => overlay('🫂', 'A big warm hug, all the way from me');
$('#kiss').onclick = () => overlay('💋', 'One kiss, delivered');
$('#gift').onclick = () => { confetti(60); burst(); toast(T.giftMessage, 6000); };

/* ---------- music ---------- */
const au = $('#audio'), mb = $('#music'); au.src = C.music; let warned = false;
const play = () => au.play().then(() => mb.classList.add('on')).catch(() => { if (!warned) { warned = true; toast('Add your MP3 to assets/music/ to hear the song 🎵'); } });
mb.onclick = () => au.paused ? play() : (au.pause(), mb.classList.remove('on'));

/* ---------- open surprise, nav, visited ---------- */
$('#open').onclick = () => { document.body.classList.remove('locked'); play(); burst(innerWidth / 2, innerHeight / 3); confetti(60);
  setTimeout(() => $('#s2').scrollIntoView({behavior: 'smooth'}), 600); };
const names = ['Welcome', 'Garden', 'Long distance', 'Memories', 'Celebration', 'Message'];
$('#nav').innerHTML = names.map((n, i) => `<a href="#s${i + 1}" title="${n}" aria-label="${n}"></a>`).join('');
const seen = new Set(); let done = false;
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const id = e.target.id;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + id));
  if (id === 's5') setTimeout(() => $('#bouquet').classList.add('bloom'), 500);
  if (!document.body.classList.contains('locked')) seen.add(id);
  if (seen.size === 6 && !done) { done = true; setTimeout(() => { toast(T.surprise, 8000); burst(); }, 800); } }), {threshold: .55});
document.querySelectorAll('.page').forEach(s => io.observe(s));

/* ---------- final celebration ---------- */
let fin;
$('#finale').onclick = () => { $('#finalScreen').hidden = false; play(); celebrate(); fin = setInterval(() => burst(), 500); };
$('#finalClose').onclick = () => { $('#finalScreen').hidden = true; clearInterval(fin); };
})();
