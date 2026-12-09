import { qs, qsa } from '../utils/dom.js';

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

        const closeDrawer = () => {
            drawer.classList.remove('is-open');
            toggleBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = previousBodyOverflow;
        };

        toggleBtn.addEventListener('click', () => {
            const isOpen = drawer.classList.toggle('is-open');
            toggleBtn.setAttribute('aria-expanded', String(isOpen));
            if (isOpen) {
                previousBodyOverflow = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = previousBodyOverflow;
            }
        });

        qsa('a', drawer).forEach((link) => {
            link.addEventListener('click', closeDrawer);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
                closeDrawer();
                toggleBtn.focus();
            }
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}
