import { qs, qsa } from '../utils/dom.js';

function initActiveSectionLinks() {
    if (document.body.dataset.page !== 'home' || !('IntersectionObserver' in window)) return;

    const navLinks = qsa('.nav-desktop a[href^="#"], .mobile-drawer a[href^="#"]');
    const homeLinks = qsa('.nav-desktop a[href="index.html"], .mobile-drawer a[href="index.html"]');
    const sectionIds = ['services', 'packages', 'fleet', 'reviews', 'faqs', 'contact'];
    const sections = sectionIds.map((id) => qs(`#${id}`)).filter(Boolean);
    if (!sections.length) return;

    const setActiveHash = (hash) => {
        navLinks.forEach((link) => {
            link.classList.toggle('is-active', hash !== '' && link.getAttribute('href') === hash);
        });
        homeLinks.forEach((link) => {
            link.classList.toggle('is-active', hash === '');
        });
    };

    const visibleSections = new Map();
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    visibleSections.set(entry.target.id, entry.intersectionRatio);
                } else {
                    visibleSections.delete(entry.target.id);
                }
            });

            if (window.scrollY < 160 || visibleSections.size === 0) {
                setActiveHash('');
                return;
            }

            let bestId = '';
            let bestRatio = -1;
            visibleSections.forEach((ratio, id) => {
                if (ratio > bestRatio) {
                    bestRatio = ratio;
                    bestId = id;
                }
            });
            setActiveHash(bestId ? `#${bestId}` : '');
        },
        { rootMargin: '-20% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => sectionObserver.observe(section));
}

export function initNavigation() {
    const header = qs('#siteHeader');
    const toggleBtn = qs('#mobileMenuToggle');
    const drawer = qs('#mobileDrawer');
    const backToTop = qs('#backToTop');

    const onScroll = () => {
        const y = window.scrollY;
        if (header && !header.classList.contains('is-solid')) {
            header.classList.toggle('is-scrolled', y > 36);
        }
        if (backToTop) {
            backToTop.classList.toggle('is-visible', y > 420);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggleBtn && drawer) {
        let previousBodyOverflow = '';
        drawer.inert = true;

        const closeDrawer = () => {
            if (!drawer.classList.contains('is-open')) return;
            drawer.classList.remove('is-open');
            drawer.inert = true;
            if (header) header.classList.remove('has-open-drawer');
            toggleBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = previousBodyOverflow;
        };

        const openDrawer = () => {
            previousBodyOverflow = document.body.style.overflow;
            drawer.classList.add('is-open');
            drawer.inert = false;
            if (header) header.classList.add('has-open-drawer');
            toggleBtn.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        };

        toggleBtn.addEventListener('click', () => {
            if (drawer.classList.contains('is-open')) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });

        qsa('a, button', drawer).forEach((item) => {
            item.addEventListener('click', closeDrawer);
        });

        document.addEventListener('click', (e) => {
            if (drawer.classList.contains('is-open') && header && !header.contains(e.target)) {
                closeDrawer();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
                closeDrawer();
                toggleBtn.focus();
            }
        });

        const desktopMq = window.matchMedia('(min-width: 1024px)');
        desktopMq.addEventListener('change', (e) => {
            if (e.matches) closeDrawer();
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        });
    }

    initActiveSectionLinks();
}
