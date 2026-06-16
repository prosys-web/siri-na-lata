/* ============================================================
   SIRI NA LATA — Shared Header & Footer injection
   ============================================================ */

const WA_NUMBER = '5500000000000'; // [PENDENTE] substituir pelo número real

const HEADER_HTML = `
<header class="site-header">
  <div class="header-inner">
    <a href="index.html" class="header-logo" aria-label="Siri na Lata — Início">
      <img src="https://res.cloudinary.com/dslj0yjkm/image/upload/v1781643267/logo_rc943s.png" alt="Siri na Lata logo">
    </a>
    <nav aria-label="Menu principal">
      <ul class="nav-list">
        <li><a href="index.html">Início</a></li>
        <li><a href="quem-somos.html">Quem Somos</a></li>
        <li><a href="produtos.html">Produtos</a></li>
        <li><a href="segmentos.html">Segmentos</a></li>
        <li><a href="galeria.html">Galeria</a></li>
        <li><a href="contato.html">Contato</a></li>
        <li><a href="orcamento.html" class="nav-cta">Orçamento</a></li>
      </ul>
    </nav>
    <button class="hamburger" aria-label="Abrir menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
`;

const FOOTER_HTML = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="footer-logo">
          <img src="https://res.cloudinary.com/dslj0yjkm/image/upload/v1781643267/logo_rc943s.png" alt="Siri na Lata">
        </a>
        <p>Fabricamos conforto, estampamos histórias. Mais de 30 anos vestindo times, empresas, igrejas e eventos em Fortaleza e região.</p>
      </div>
      <div class="footer-col">
        <h4>Navegação</h4>
        <ul>
          <li><a href="index.html">Início</a></li>
          <li><a href="quem-somos.html">Quem Somos</a></li>
          <li><a href="produtos.html">Produtos</a></li>
          <li><a href="segmentos.html">Segmentos</a></li>
          <li><a href="galeria.html">Galeria</a></li>
          <li><a href="orcamento.html">Orçamento</a></li>
          <li><a href="contato.html">Contato</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contato</h4>
        <ul>
          <li><a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener">WhatsApp</a></li>
          <li><a href="https://instagram.com/siri.na.lata" target="_blank" rel="noopener">@siri.na.lata</a></li>
          <li><a href="contato.html">Ver endereço</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 Siri na Lata Confecção e Serigrafia · Fortaleza, CE</p>
      <p>Site por <a href="#">Presença Pro Agência Digital</a></p>
    </div>
  </div>
</footer>
<a href="https://wa.me/${WA_NUMBER}" class="wa-float" target="_blank" rel="noopener" aria-label="Fale no WhatsApp">
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
</a>
`;

const WAVE_DIVIDER = (fromColor = '#0A1A3C', toColor = '#0E2358') => `
<div class="ocean-divider" aria-hidden="true">
  <svg viewBox="0 0 1440 70" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0,35 C180,70 360,0 540,35 C720,70 900,0 1080,35 C1260,70 1440,0 1440,35 L1440,70 L0,70 Z" fill="${toColor}"/>
    <path d="M0,35 C180,70 360,0 540,35 C720,70 900,0 1080,35 C1260,70 1440,0 1440,35 L1440,70 L0,70 Z" fill="${toColor}" transform="translate(720, 0)"/>
  </svg>
</div>
`;

// Inject header
const headerEl = document.getElementById('site-header');
if (headerEl) headerEl.outerHTML = HEADER_HTML;

// Inject footer
const footerEl = document.getElementById('site-footer');
if (footerEl) footerEl.outerHTML = FOOTER_HTML;

// Expose wave helper
window.waveDivider = WAVE_DIVIDER;
