/* ============================================================
   SIRI NA LATA — Main JS
   ============================================================ */

// ── Header scroll ──────────────────────────────────────────
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── Hamburger ──────────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navList   = document.querySelector('.nav-list');
if (hamburger && navList) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navList.classList.toggle('open');
  });
  navList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navList.classList.remove('open');
    });
  });
}

// ── Active nav link ────────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-list a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ── Fade-up on scroll ──────────────────────────────────────
const fadeEls = document.querySelectorAll('.fade-up');
if (fadeEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 0.08}s`;
    io.observe(el);
  });
}

// ── Animated Counters ──────────────────────────────────────
function animateCounter(el, target, suffix) {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 28);
}

const counterEls = document.querySelectorAll('[data-counter]');
if (counterEls.length) {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.counter, 10);
        const suffix = e.target.dataset.suffix || '';
        animateCounter(e.target, target, suffix);
        cio.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => cio.observe(el));
}

// ── Lightbox (galeria) ─────────────────────────────────────
function initLightbox() {
  const items = document.querySelectorAll('[data-lightbox]');
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.innerHTML = `
    <div class="lb-backdrop"></div>
    <button class="lb-close" aria-label="Fechar">✕</button>
    <button class="lb-prev" aria-label="Anterior">‹</button>
    <button class="lb-next" aria-label="Próximo">›</button>
    <div class="lb-content">
      <img src="" alt="" class="lb-img">
      <p class="lb-caption"></p>
    </div>
  `;
  document.body.appendChild(overlay);

  const style = document.createElement('style');
  style.textContent = `
    #lightbox { position:fixed; inset:0; z-index:9000; display:none; align-items:center; justify-content:center; }
    #lightbox.open { display:flex; }
    .lb-backdrop { position:absolute; inset:0; background:rgba(4,10,28,0.93); backdrop-filter:blur(8px); }
    .lb-content { position:relative; z-index:1; max-width:90vw; max-height:88vh; text-align:center; }
    .lb-img { max-width:90vw; max-height:80vh; object-fit:contain; border-radius:8px; box-shadow:0 20px 60px rgba(0,0,0,0.6); }
    .lb-caption { color:rgba(255,255,255,0.6); font-size:0.82rem; margin-top:0.75rem; }
    .lb-close,
    .lb-prev,
    .lb-next { position:absolute; z-index:2; background:rgba(255,255,255,0.1); border:none; color:#fff; font-size:1.6rem; line-height:1; border-radius:50%; width:44px; height:44px; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:background .2s; }
    .lb-close:hover,.lb-prev:hover,.lb-next:hover { background:rgba(79,168,255,0.35); }
    .lb-close { top:1rem; right:1rem; font-size:1rem; }
    .lb-prev  { left:1rem;  top:50%; transform:translateY(-50%); }
    .lb-next  { right:1rem; top:50%; transform:translateY(-50%); }
  `;
  document.head.appendChild(style);

  const imgs = Array.from(items);
  let current = 0;

  function open(idx) {
    current = idx;
    const src = imgs[idx].dataset.lightbox;
    const cap = imgs[idx].dataset.caption || '';
    overlay.querySelector('.lb-img').src = src;
    overlay.querySelector('.lb-caption').textContent = cap;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  function prev() { open((current - 1 + imgs.length) % imgs.length); }
  function next() { open((current + 1) % imgs.length); }

  imgs.forEach((img, i) => img.addEventListener('click', () => open(i)));
  overlay.querySelector('.lb-close').addEventListener('click', close);
  overlay.querySelector('.lb-prev').addEventListener('click', prev);
  overlay.querySelector('.lb-next').addEventListener('click', next);
  overlay.querySelector('.lb-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
}
initLightbox();

// ── Budget Form ────────────────────────────────────────────
const budgetForm = document.getElementById('budget-form');
if (budgetForm) {
  const requiredFields = budgetForm.querySelectorAll('[required]');
  const submitBtn      = document.getElementById('submit-btn');

  function validateForm() {
    const valid = Array.from(requiredFields).every(f => f.value.trim() !== '');
    submitBtn.disabled = !valid;
    submitBtn.style.opacity = valid ? '1' : '0.5';
  }

  requiredFields.forEach(f => f.addEventListener('input', validateForm));
  validateForm();

  budgetForm.addEventListener('submit', e => {
    e.preventDefault();
    const d = {};
    new FormData(budgetForm).forEach((v, k) => d[k] = v);
    const msg = `Olá, vim pelo site da Siri na Lata!
    
Nome: ${d.nome}
Empresa: ${d.empresa || 'Não informado'}
Quantidade de peças: ${d.quantidade}
Tecido: ${d.tecido}
Cor: ${d.cor}
Técnica: ${d.tecnica}
Prazo desejado: ${d.prazo}
Observações: ${d.observacoes || 'Nenhuma'}

Gostaria de receber um orçamento. 😊`;

    const waNumber = '5500000000000'; // [PENDENTE] — substituir pelo número real
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  });
}

// ── Ken Burns hero ─────────────────────────────────────────
const heroImg = document.querySelector('.hero-bg-img');
if (heroImg) {
  const style2 = document.createElement('style');
  style2.textContent = `
    @keyframes ken-burns {
      0%   { transform: scale(1)    translateX(0)     translateY(0); }
      50%  { transform: scale(1.06) translateX(-1.5%) translateY(-1%); }
      100% { transform: scale(1)    translateX(0)     translateY(0); }
    }
    .hero-bg-img { animation: ken-burns 18s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .hero-bg-img { animation: none; } }
  `;
  document.head.appendChild(style2);
}
