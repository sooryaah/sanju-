import './style.css';

const weddingDate = new Date('2026-08-02T17:00:00+05:30').getTime();
const previous: Record<string, string | null> = { d: null, h: null, m: null, s: null };

function setNum(id: string, value: number, key: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const str = String(value).padStart(2, '0');
  if (previous[key] !== str) {
    el.textContent = str;
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
    previous[key] = str;
  }
}

function tick() {
  const diff = Math.max(0, weddingDate - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  setNum('cd-days', d, 'd');
  setNum('cd-hours', h, 'h');
  setNum('cd-mins', m, 'm');
  setNum('cd-secs', s, 's');
}

tick();
setInterval(tick, 1000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const particleWrap = document.getElementById('particles');
if (particleWrap) {
  for (let i = 0; i < 28; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.animationDuration = `${10 + Math.random() * 14}s`;
    particle.style.animationDelay = `${Math.random() * 12}s`;
    const size = 2 + Math.random() * 3;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particleWrap.appendChild(particle);
  }
}

document.getElementById('openBtn')?.addEventListener('click', () => {
  document.getElementById('opener')?.classList.add('hidden');
  document.body.classList.remove('locked');
  document.getElementById('hero')?.classList.add('show');
});
