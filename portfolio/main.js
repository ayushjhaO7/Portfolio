/* ── TYPEWRITER ── */
const roles = ['ML Engineer','Full-Stack Developer','Time-Series Analyst','React · Node.js Developer','Deep Learning Enthusiast'];
let ri = 0, ci = 0, del = false;
const el = document.getElementById('typed');
function type() {
  const w = roles[ri];
  el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
  if (!del && ci === w.length) { del = true; setTimeout(type, 1800); return; }
  if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, del ? 45 : 85);
}
type();

/* ── PARTICLES ── */
const cvs = document.getElementById('canvas');
const ctx = cvs.getContext('2d');
let pts = [];
const N = 55;

function resize() { cvs.width = innerWidth; cvs.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

for (let i = 0; i < N; i++) pts.push({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  vx: (Math.random() - .5) * .35,
  vy: (Math.random() - .5) * .35,
  r: Math.random() * 1.2 + .4
});

function draw() {
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  pts.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(96,165,250,.35)';
    ctx.fill();
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > cvs.width)  p.vx *= -1;
    if (p.y < 0 || p.y > cvs.height) p.vy *= -1;
  });
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
      const d = Math.hypot(dx, dy);
      if (d < 110) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(96,165,250,${.07 * (1 - d / 110)})`;
        ctx.lineWidth = .8;
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}
draw();

/* ── NAVBAR ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = scrollY > 40 ? '0 4px 40px rgba(0,0,0,.6)' : 'none';
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('nav-links').classList.remove('open'))
);

/* ── ACTIVE NAV ── */
const secs = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
  navAs.forEach(a => {
    const active = a.getAttribute('href') === '#' + cur;
    a.style.color = active ? 'var(--text)' : '';
    a.style.fontWeight = active ? '700' : '';
  });
});

/* ── REVEAL ON SCROLL ── */
const revObs = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ── KPI COUNTER ANIMATION ── */
function animateKPI(el) {
  const val = parseFloat(el.dataset.val);
  const dec = parseInt(el.dataset.dec || 0);
  const sfx = el.dataset.suffix || '';
  const dur = 1400, start = performance.now();
  const tick = t => {
    const p = Math.min((t - start) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = (e * val).toFixed(dec) + sfx;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = val.toFixed(dec) + sfx;
  };
  requestAnimationFrame(tick);
}

const kpiObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-val]').forEach(animateKPI);
      kpiObs.disconnect();
    }
  });
}, { threshold: .5 });
const kpis = document.querySelector('.hero-kpis');
if (kpis) kpiObs.observe(kpis);
