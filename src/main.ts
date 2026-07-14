import './style.css';

// Opening screen handler
(function(){
  const openBtn = document.getElementById('open-btn');
  const openingScreen = document.getElementById('opening-screen');
  if (openBtn && openingScreen) {
    openBtn.addEventListener('click', () => {
      openingScreen.classList.add('hidden');
      document.body.classList.remove('no-scroll');
    });
  }
})();


// Petals
(function(){
  const wrap = document.getElementById('petals');
  if (wrap) {
    const count = window.innerWidth < 600 ? 10 : 16;
    for(let i=0; i<count; i++){
      const p = document.createElement('div');
      p.className = 'petal';
      p.style.left = (Math.random()*100) + 'vw';
      p.style.animationDuration = (10 + Math.random()*8) + 's';
      p.style.animationDelay = (Math.random()*10) + 's';
      p.style.width = p.style.height = (8 + Math.random()*10) + 'px';
      p.style.opacity = String(0.3 + Math.random()*0.4);
      wrap.appendChild(p);
    }
  }
})();

// Reveal on scroll
(function(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold:0.15 });
  els.forEach(function(el){
    io.observe(el);
  });
})();

// Countdown to Nikkah: 2 Aug 2026, 11:00 AM IST
(function(){
  const target = new Date('2026-08-02T11:00:00+05:30').getTime();
  function setDigit(id: string, value: number){
    const el = document.getElementById(id);
    if (el) {
      const str = String(value).padStart(2,'0');
      if(el.textContent !== str){
        el.textContent = str;
        el.classList.remove('pop');
        void el.offsetWidth; // restart animation
        el.classList.add('pop');
      }
    }
  }
  function tick(){
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    setDigit('cd-days', d);
    setDigit('cd-hours', h);
    setDigit('cd-mins', m);
    setDigit('cd-secs', s);
  }
  tick();
  setInterval(tick, 1000);
})();

// WhatsApp share
(function(){
  const link = document.getElementById('whatsapp-share') as HTMLAnchorElement | null;
  if (link) {
    const text = "You're invited! Safa & Sanjeed's wedding — Sunday, 2nd August 2026, MSN Auditorium, Thonnurkkara, Chelakkara. " + window.location.href;
    link.href = "https://wa.me/?text=" + encodeURIComponent(text);
  }
})();