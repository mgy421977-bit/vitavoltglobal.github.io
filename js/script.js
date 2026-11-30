// ================================================================
// VITAVOLT GLOBAL - Master Script v20261130pillars (+ i18n + layered navigation)
// ================================================================

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    if (header) window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 50), { passive: true });

    // Dual entry: İşletmeler | VITA HOME — Çözümler = endüstriyel/ticari teknik liste
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        const solutionItems = [
            ['☀', 'GES — Güneş Enerji Sistemleri', '/izmir-ges.html'],
            ['▣', 'BESS — Enerji Depolama', '/izmir-bess-enerji-depolama.html'],
            ['▦', 'EPC — Endüstriyel Uygulama', '/izmir-endustriyel-epc.html'],
            ['⚡', 'Filo & Şarj Altyapısı', '/isletmeler.html#elektrikli-filo-sarj'],
            ['◉', 'Karbon & Sürdürülebilirlik', '/sustainability-carbon-advisory.html'],
            ['◌', 'Su Yönetimi', '/izmir-yagmur-suyu-hasat.html']
        ];
        const makeItems = items => items.map(([icon, label, href]) =>
            `<a class="vv-mega-item" href="${href}"><span class="vv-mega-icon" aria-hidden="true">${icon}</span><span>${label}</span></a>`
        ).join('');

        navMenu.innerHTML = `
            <a href="/index.html" class="nav-link">ANA SAYFA</a>
            <a href="/isletmeler.html" class="nav-link">İŞLETMELER</a>
            <div class="vv-nav-dropdown" data-menu="solutions">
                <button class="nav-link vv-nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">ÇÖZÜMLER <span class="vv-chevron" aria-hidden="true">⌄</span></button>
                <div class="vv-mega-menu vv-mega-menu--compact" role="menu">
                    <div class="vv-mega-lead">
                        <a class="vv-mega-category" href="/isletmeler.html"><span class="vv-mega-category-icon">🏭</span><span><strong>İşletmeler</strong><small>Fabrika, otel, depo ve üretim tesisleri.</small></span><span class="vv-arrow">›</span></a>
                        <a class="vv-mega-category vv-secondary" href="/mesken-ges.html"><span class="vv-mega-category-icon">⌂</span><span><strong>Konut & Villa</strong><small>Konut ve villa enerji altyapısı.</small></span><span class="vv-arrow">›</span></a>
                    </div>
                    <div class="vv-mega-content">
                        <div class="vv-mega-heading">ENERJİ & SÜRDÜRÜLEBİLİRLİK ÇÖZÜMLERİ</div>
                        <div class="vv-mega-grid">${makeItems(solutionItems)}</div>
                    </div>
                </div>
            </div>
            <a href="/vita-energy-intelligence.html" class="nav-link">VITA</a>
            <a href="/research/" class="nav-link">RESEARCH</a>
            <a href="/investment/" class="nav-link">YATIRIM</a>
            <a href="/about.html" class="nav-link">KURUMSAL</a>
            <a href="/contact.html" class="nav-link">İLETİŞİM</a>`;

        const style = document.createElement('style');
        style.id = 'vv-layered-nav-style';
        style.textContent = `
            .vv-nav-dropdown{position:relative;display:flex;align-items:center}.vv-nav-trigger{appearance:none;background:none;border:0;cursor:pointer;font-family:inherit;line-height:inherit;color:inherit}.vv-chevron{display:inline-block;margin-left:.25rem;font-size:.85em;transition:transform .25s ease}.vv-nav-dropdown.open .vv-chevron{transform:rotate(180deg)}
            .vv-mega-menu{position:absolute;top:calc(100% + 12px);left:50%;transform:translateX(-50%) translateY(8px);width:min(640px,92vw);display:grid;grid-template-columns:220px 1fr;gap:0;padding:0;background:rgba(4,15,26,.98);border:1px solid rgba(0,174,239,.22);border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.45);backdrop-filter:blur(18px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s ease,transform .2s ease,visibility .2s;z-index:100}.vv-nav-dropdown.open .vv-mega-menu{opacity:1;visibility:visible;pointer-events:auto;transform:translateX(-50%) translateY(0)}
            .vv-mega-lead{padding:16px 14px;border-right:1px solid rgba(255,255,255,.08);background:rgba(0,174,239,.04)}
            .vv-mega-category{display:grid;grid-template-columns:38px 1fr 18px;gap:10px;align-items:center;padding:14px 10px;border-radius:10px;color:var(--color-text);transition:background .2s ease,color .2s ease;text-decoration:none}.vv-mega-category:hover,.vv-mega-category:focus-visible{background:rgba(0,174,239,.10);color:var(--color-text)}.vv-mega-category.vv-secondary{margin-top:8px;border-top:1px solid rgba(255,255,255,.08);border-radius:0 0 10px 10px;padding-top:16px}.vv-mega-category-icon{font-size:22px;color:var(--color-success)}.vv-mega-category strong{display:block;font-size:13px;line-height:1.35}.vv-mega-category small{display:block;color:var(--color-text-muted);font-size:11px;line-height:1.4;margin-top:4px}.vv-arrow{font-size:22px;color:var(--color-primary)}
            .vv-mega-content{padding:22px 24px 20px}.vv-mega-heading{font-size:10px;letter-spacing:.14em;font-weight:800;color:var(--color-primary);margin-bottom:10px}.vv-mega-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px}.vv-mega-item{display:flex;align-items:center;gap:10px;padding:9px 7px;border-radius:7px;color:var(--color-text-secondary);font-size:12px;font-weight:600;text-decoration:none}.vv-mega-item:hover,.vv-mega-item:focus-visible{background:rgba(255,255,255,.06);color:var(--color-text)}.vv-mega-icon{width:20px;text-align:center;color:var(--color-success);font-size:16px;flex:none}.vv-mini-menu{width:260px;padding:10px;background:rgba(4,15,26,.98);border:1px solid rgba(0,174,239,.22);border-radius:12px;box-shadow:0 20px 55px rgba(0,0,0,.42);backdrop-filter:blur(18px)}.vv-mini-menu .vv-mega-item{padding:11px 10px}.vv-nav-dropdown.active-parent>.vv-nav-trigger{color:var(--color-text)}
            @media(max-width:1023px){
              .vv-nav-dropdown{display:block;width:100%}
              .vv-nav-trigger{width:100%;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:14px 0;background:transparent!important;color:#e2e8f0!important;-webkit-tap-highlight-color:transparent}
              .vv-nav-trigger:after{display:none}
              .vv-mega-menu,.vv-mini-menu{position:static;width:100%;transform:none!important;opacity:1;visibility:visible;pointer-events:auto;display:none;margin:0;padding:0;background:transparent;border:0;border-radius:0;box-shadow:none;backdrop-filter:none}
              .vv-nav-dropdown.open .vv-mega-menu,.vv-nav-dropdown.open .vv-mini-menu{display:block}
              .vv-mega-menu{grid-template-columns:1fr}
              .vv-mega-lead{border-right:0;border-bottom:1px solid rgba(255,255,255,.08);padding:8px 0 12px}
              .vv-mega-content{padding:12px 0 4px}.vv-mega-grid{grid-template-columns:1fr}
            }
        `;
        if (!document.getElementById('vv-layered-nav-style')) document.head.appendChild(style);

        navMenu.querySelectorAll('.vv-nav-dropdown').forEach(drop => {
            const trigger = drop.querySelector('.vv-nav-trigger');
            if (!trigger) return;
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const open = drop.classList.contains('open');
                navMenu.querySelectorAll('.vv-nav-dropdown.open').forEach(d => {
                    if (d !== drop) {
                        d.classList.remove('open');
                        const t = d.querySelector('.vv-nav-trigger');
                        if (t) t.setAttribute('aria-expanded', 'false');
                    }
                });
                drop.classList.toggle('open', !open);
                trigger.setAttribute('aria-expanded', String(!open));
            });
        });

        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target)) {
                navMenu.querySelectorAll('.vv-nav-dropdown.open').forEach(drop => {
                    drop.classList.remove('open');
                    const t = drop.querySelector('.vv-nav-trigger');
                    if (t) t.setAttribute('aria-expanded', 'false');
                });
            }
        });

        // Active parent highlight
        const pathNow = location.pathname.replace(/\/+$/, '') || '/';
        navMenu.querySelectorAll('.vv-nav-dropdown').forEach(drop => {
            const menu = drop.getAttribute('data-menu');
            let active = false;
            if (menu === 'solutions') active = /isletmeler|mesken-ges|izmir-ges|izmir-bess|izmir-endustriyel|sustainability|yagmur|gri-su/.test(pathNow);
            if (menu === 'research') active = /\/research|anne-ai|edcs|oxygen-climate|acs-active|solis-lumen|publications|ai-discoverability/.test(pathNow);
            if (active) drop.classList.add('active-parent');
        });
    }

    const navLinks = document.querySelectorAll('.nav-link');
    const path = window.location.pathname;
    const currentPage = path.split('/').pop() || 'index.html';
    const isResearchPath = path.indexOf('/research') !== -1 || ['anne.html', 'edcs.html', 'anne-ai.html', 'acs-active-coating-system.html', 'oxygen-climate-tech.html', 'solis-lumen.html', 'publications.html'].includes(currentPage);

    navLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        const isActive =
            (href === '/index.html' && (path === '/' || path.endsWith('/index.html'))) ||
            (href !== '/index.html' && href !== '/' && path.indexOf(href.replace(/\.html$/, '')) !== -1) ||
            (href === '/research/' && isResearchPath) ||
            (href === '/investment/' && path.indexOf('/investment') !== -1);
        if (isActive) link.classList.add('active');
    });

    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = () => {
        if (navMenu) navMenu.classList.remove('active');
        if (menuToggle) {
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
        if (navMenu) navMenu.querySelectorAll('.vv-nav-dropdown.open').forEach(drop => {
            drop.classList.remove('open');
            const t = drop.querySelector('.vv-nav-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
        });
    };
    const openMenu = () => {
        if (navMenu) navMenu.classList.add('active');
        if (menuToggle) {
            menuToggle.classList.add('active');
            menuToggle.setAttribute('aria-expanded', 'true');
        }
    };
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => navMenu.classList.contains('active') ? closeMenu() : openMenu());
        navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    }

    // Smooth scroll for hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id.length > 1) {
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
