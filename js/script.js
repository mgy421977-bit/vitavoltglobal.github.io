// ================================================================
// VITA ENERGY with Mgyılm@z — Site navigation and shared interactions
// Domain unchanged: vitavoltglobal.com
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  if (header) window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 50), { passive: true });

  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.innerHTML = `
      <a href="/" class="nav-link">ANA SAYFA</a>
      <a href="/vita.html" class="nav-link">VITA HİZMETLERİ</a>
      <a href="/danismanlik.html" class="nav-link">DANIŞMANLIK</a>
      <a href="/services.html" class="nav-link">DANIŞMANLIK PAKETLERİ</a>
      <a href="/vita-home.html" class="nav-link">VITA HOME</a>
      <a href="/vita-energy-intelligence.html" class="nav-link">VITA INTELLIGENCE</a>
      <a href="/quick-calculation.html" class="nav-link">HIZLI HESAPLAMA</a>
      <a href="/about.html" class="nav-link">HAKKIMDA</a>
      <a href="/vitavolt-global-arsivi/" class="nav-link nav-link-vv" style="color:#38bdf8;font-size:.72rem;white-space:nowrap" title="Vitavolt Global kurumsal web sitesi">VITAVOLT GLOBAL</a>
      <a href="/contact.html" class="nav-link">İLETİŞİM</a>`;
  }

  document.querySelectorAll('.logo .logo-text').forEach(logo => {
    logo.innerHTML = 'VITA ENERGY<span class="logo-sub">with Mgyılm@z</span>';
  });

  const path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    const target = (link.getAttribute('href') || '').split('#')[0];
    const isActive = (target === '/' && (path === '/' || path.endsWith('/index.html'))) ||
      (target && target !== '/' && path === target);
    if (isActive) link.classList.add('active');
  });

  const menuToggle = document.getElementById('menuToggle') || document.getElementById('navToggle');
  const closeMenu = () => {
    if (navMenu) navMenu.classList.remove('active');
    if (menuToggle) {
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  };
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const open = !navMenu.classList.contains('active');
      navMenu.classList.toggle('active', open);
      menuToggle.classList.toggle('active', open);
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeMenu();
        }
      }
    });
  });
});
