// ================================================================
// VITAVOLT GLOBAL - Master Script v20260927research (+ i18n + layered navigation)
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
            <a href="/services.html#danismanlik" class="nav-link">DANIŞMANLIK</a>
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
            <a href="/mesken-ges.html" class="nav-link">KONUT & VİLLA</a>
            <a href="/about.html" class="nav-link">KURUMSAL</a>
            <a href="/blog/" class="nav-link">BİLGİ MERKEZİ</a>
            <a href="/contact.html" class="nav-link">İLETİŞİM</a>`;

        const style = document.createElement('style');
        style.id = 'vv-layered-nav-style';
        style.textContent = `
            .vv-nav-dropdown{position:relative;display:flex;align-items:center}.vv-nav-trigger{appearance:none;background:none;border:0;cursor:pointer;font-family:inherit;line-height:inherit;color:inherit}.vv-chevron{display:inline-block;margin-left:.25rem;font-size:.85em;transition:transform .25s ease}.vv-nav-dropdown.open .vv-chevron{transform:rotate(180deg)}
            .vv-mega-menu,.vv-mini-menu{position:absolute;top:calc(100% + 14px);left:50%;transform:translateX(-50%) translateY(-6px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s ease,transform .2s ease,visibility .2s ease;z-index:1400}.vv-nav-dropdown.open .vv-mega-menu,.vv-nav-dropdown.open .vv-mini-menu{opacity:1;visibility:visible;pointer-events:auto;transform:translateX(-50%) translateY(0)}
            .vv-mega-menu{width:min(720px,calc(100vw - 40px));display:grid;grid-template-columns:260px 1fr;background:rgba(4,15,26,.98);border:1px solid rgba(0,174,239,.25);border-radius:14px;box-shadow:0 24px 70px rgba(0,0,0,.48);overflow:hidden;backdrop-filter:blur(18px)}.vv-mega-lead{padding:18px;border-right:1px solid rgba(255,255,255,.09)}
            .vv-mega-category{display:grid;grid-template-columns:38px 1fr 18px;gap:10px;align-items:center;padding:14px 10px;border-radius:10px;color:var(--color-text);transition:background .2s ease,color .2s ease;text-decoration:none}.vv-mega-category:hover,.vv-mega-category:focus-visible{background:rgba(0,174,239,.10);color:var(--color-text)}.vv-mega-category.vv-secondary{margin-top:8px;border-top:1px solid rgba(255,255,255,.08);border-radius:0 0 10px 10px;padding-top:16px}.vv-mega-category-icon{font-size:22px;color:var(--color-success)}.vv-mega-category strong{display:block;font-size:13px;line-height:1.35}.vv-mega-category small{display:block;color:var(--color-text-muted);font-size:11px;line-height:1.4;margin-top:4px}.vv-arrow{font-size:22px;color:var(--color-primary)}
            .vv-mega-content{padding:22px 24px 20px}.vv-mega-heading{font-size:10px;letter-spacing:.14em;font-weight:800;color:var(--color-primary);margin-bottom:10px}.vv-mega-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px}.vv-mega-item{display:flex;align-items:center;gap:10px;padding:9px 7px;border-radius:7px;color:var(--color-text-secondary);font-size:12px;font-weight:600;text-decoration:none}.vv-mega-item:hover,.vv-mega-item:focus-visible{background:rgba(255,255,255,.06);color:var(--color-text)}.vv-mega-icon{width:20px;text-align:center;color:var(--color-success);font-size:16px;flex:none}.vv-mini-menu{width:260px;padding:10px;background:rgba(4,15,26,.98);border:1px solid rgba(0,174,239,.22);border-radius:12px;box-shadow:0 20px 55px rgba(0,0,0,.42);backdrop-filter:blur(18px)}.vv-mini-menu .vv-mega-item{padding:11px 10px}.vv-nav-dropdown.active-parent>.vv-nav-trigger{color:var(--color-text)}
            @media(max-width:1023px){
              .vv-nav-dropdown{display:block;width:100%}
              .vv-nav-trigger{width:100%;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:14px 0;background:transparent!important;color:#e2e8f0!important;-webkit-tap-highlight-color:transparent}
              .vv-nav-trigger:after{display:none}
              .vv-mega-menu,.vv-mini-menu{position:static;width:100%;transform:none!important;opacity:1;visibility:visible;pointer-events:auto;display:none;margin:0;padding:0;background:transparent;border:0;border-radius:0;box-shadow:none;backdrop-filter:none}
              .vv-nav-dropdown.open .vv-mega-menu,.vv-nav-dropdown.open .vv-mini-menu{display:block}
              .vv-mega-menu{grid-template-columns:1fr}
              .vv-mega-lead{padding:0 0 8px;border-right:0}
              .vv-mega-category{padding:12px 10px;margin:4px 0;border:1px solid rgba(255,255,255,.08);border-radius:10px;background:rgba(16,37,61,.45)}
              .vv-mega-category.vv-secondary{margin-top:4px;border-top:1px solid rgba(255,255,255,.08);padding-top:12px}
              .vv-mega-content{padding:8px 0 8px 8px}
              .vv-mega-heading{font-size:9px;margin:10px 0 6px}
              .vv-mega-grid{grid-template-columns:1fr;gap:0}
              .vv-mega-item{padding:10px 8px;font-size:13px}
              .vv-mini-menu{padding:0 0 6px 8px}
              .vv-simple-dropdown .vv-mega-item{border-bottom:1px solid rgba(255,255,255,.05)}
            }`;
        document.head.appendChild(style);

        navMenu.querySelectorAll('.vv-nav-dropdown').forEach(drop => {
            const btn = drop.querySelector('.vv-nav-trigger');
            if (!btn) return;
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const wasOpen = drop.classList.contains('open');
                navMenu.querySelectorAll('.vv-nav-dropdown.open').forEach(d => {
                    d.classList.remove('open');
                    const b = d.querySelector('.vv-nav-trigger');
                    if (b) b.setAttribute('aria-expanded', 'false');
                });
                if (!wasOpen) {
                    drop.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        });

        const pathNow = window.location.pathname.replace(/^\/vitavolt-global-arsivi/, '') || '/';
        navMenu.querySelectorAll('.vv-nav-dropdown').forEach(drop => {
            const menu = drop.dataset.menu;
            let active = false;
            if (menu === 'solutions') active = /izmir-ges|izmir-bess|izmir-endustriyel|izmir-karbon|izmir-yagmur|services\.html|yenilenebilir-enerji|sustainability-carbon|isletmeler|mesken-ges/.test(pathNow);
            if (menu === 'vita') active = /vita-energy-intelligence/.test(pathNow);
            if (menu === 'research') active = /\/research|anne-ai|edcs|oxygen-climate|acs-active|solis-lumen|publications|ai-discoverability/.test(pathNow);
            drop.classList.toggle('active-parent', active);
        });
    }


    // Archive mode: keep the original site self-contained under its archive path.
    const archivePrefix = '/vitavolt-global-arsivi';
    const archivePath = (value, element) => {
        if (!value || value.startsWith('#') || value.startsWith('//')) return value;
        if (element && element.hasAttribute('data-current-site')) return value;
        try {
            const parsed = new URL(value, window.location.origin);
            if (parsed.origin === window.location.origin) {
                const p = parsed.pathname || '/';
                if (p === archivePrefix || p.startsWith(archivePrefix + '/')) return value;
                if (value.startsWith('http:') || value.startsWith('https:')) {
                    return archivePrefix + p + parsed.search + parsed.hash;
                }
                if (p.startsWith('/')) return archivePrefix + p + parsed.search + parsed.hash;
            }
        } catch (e) {}
        if (value === '/') return archivePrefix + '/';
        if (value.startsWith('/') && !value.startsWith(archivePrefix + '/')) return archivePrefix + value;
        return value;
    };
    const fixArchivePaths = root => {
        const selector = 'a[href], area[href], img[src], source[src], link[href], script[src], form[action], iframe[src], video[poster], audio[src], object[data], [data-src], [data-href]';
        const nodes = [];
        if (root && root.matches && root.matches(selector)) nodes.push(root);
        if (root && root.querySelectorAll) nodes.push(...root.querySelectorAll(selector));
        nodes.forEach(el => {
            ['href','src','action','poster','data','data-src','data-href'].forEach(attr => {
                if (!el.hasAttribute(attr)) return;
                const value = el.getAttribute(attr);
                const next = archivePath(value, el);
                if (next !== value) el.setAttribute(attr, next);
            });
        });
        if (root && root.querySelectorAll) {
            root.querySelectorAll('[style]').forEach(el => {
                el.style.cssText = el.style.cssText.replace(/url\((\s*['"]?)\/(?!\/)/g, 'url($1' + archivePrefix + '/');
            });
        }
    };
    fixArchivePaths(document);
    const archiveNotice = document.createElement('div');
    archiveNotice.className = 'vv-legacy-archive-notice';
    archiveNotice.innerHTML = '<strong>VITAVOLT GLOBAL · ORİJİNAL SİTE ARŞİVİ</strong><span>Kaynak sürümü: 20 Kasım 2026</span><a data-current-site="true" href="https://vitavoltglobal.com/">Güncel siteye dön ↗</a>';
    archiveNotice.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:9px clamp(14px,3vw,30px);background:#061421;border-bottom:1px solid rgba(56,189,248,.28);color:#dbe7ef;font:12px/1.45 Inter,Arial,sans-serif;position:relative;z-index:1500;';
    archiveNotice.querySelector('a').style.cssText = 'color:#38bdf8;font-weight:700;text-decoration:none;white-space:nowrap;';
    document.body.insertBefore(archiveNotice, document.body.firstChild);
    const archiveObserver = new MutationObserver(records => {
        records.forEach(record => record.addedNodes.forEach(node => {
            if (node.nodeType === 1) fixArchivePaths(node);
        }));
    });
    archiveObserver.observe(document.body, { childList: true, subtree: true });

    const navLinks = document.querySelectorAll('.nav-link');
    const path = window.location.pathname.replace(/^\/vitavolt-global-arsivi/, '') || '/';
    const currentPage = path.split('/').pop() || 'index.html';
    const isResearchPath = path.indexOf('/research') !== -1 || ['anne.html', 'edcs.html', 'anne-ai.html', 'acs-active-coating-system.html', 'oxygen-climate-tech.html', 'solis-lumen.html', 'publications.html'].includes(currentPage);
    navLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        if (link.classList.contains('vv-nav-trigger')) return;
        let isActive =
            href === currentPage ||
            (href === 'index.html' && (currentPage === '' || currentPage === '/')) ||
            (href === '/index.html' && (currentPage === 'index.html' || currentPage === '' || path === '/')) ||
            (href.indexOf('/services.html') === 0 && currentPage === 'services.html') ||
            (href === '/isletmeler.html' && path.indexOf('isletmeler') !== -1) ||
            (href === '/mesken-ges.html' && path.indexOf('mesken-ges') !== -1) ||
            (href === '/blog/' && path.indexOf('/blog') !== -1) ||
            (href === '/research/' && isResearchPath) ||
            (href === '/about.html' && currentPage === 'about.html') ||
            (href === '/contact.html' && currentPage === 'contact.html') ||
            (href === '/investment/' && path.indexOf('/investment') !== -1);
        link.classList.toggle('active', isActive);
    });

    const menuToggle = document.getElementById('menuToggle');
    const menuOverlay = document.querySelector('.menu-overlay');
    function closeMenu() {
        if (navMenu) navMenu.classList.remove('active');
        if (menuToggle) { menuToggle.classList.remove('active'); menuToggle.setAttribute('aria-expanded', 'false'); }
        if (menuOverlay) menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
        if (navMenu) navMenu.querySelectorAll('.vv-nav-dropdown.open').forEach(drop => {
            drop.classList.remove('open');
            const btn = drop.querySelector('.vv-nav-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }
    function openMenu() {
        if (navMenu) navMenu.classList.add('active');
        if (menuToggle) { menuToggle.classList.add('active'); menuToggle.setAttribute('aria-expanded', 'true'); }
        if (menuOverlay) menuOverlay.classList.add('active');
        document.body.classList.add('menu-open');
    }
    if (menuToggle && navMenu) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.addEventListener('click', () => navMenu.classList.contains('active') ? closeMenu() : openMenu());
        navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
        if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);
    }

    const langBtns = document.querySelectorAll('[data-set-lang]');
    function setLang(lang) {
        document.documentElement.lang = lang === 'en' ? 'en' : 'tr';
        document.querySelectorAll('[data-lang]').forEach(el => el.hidden = el.getAttribute('data-lang') !== lang);
        langBtns.forEach(btn => {
            const on = btn.getAttribute('data-set-lang') === lang;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', String(on));
        });
        try { localStorage.setItem('vv_lang', lang); } catch (e) {}
    }
    langBtns.forEach(btn => btn.addEventListener('click', () => setLang(btn.getAttribute('data-set-lang'))));
    try {
        const saved = localStorage.getItem('vv_lang');
        if (saved === 'en' || saved === 'tr') setLang(saved);
    } catch (e) {}

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const id = a.getAttribute('href');
            if (id.length > 1) {
                const el = document.querySelector(id);
                if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
            }
        });
    });
});
