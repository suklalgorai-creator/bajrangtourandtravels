import { qs } from '../utils/dom.js';
import { SITE_CONFIG } from '../config/site-config.js';

let lastFocus = null;

export function openLightbox({ src, title, credit = '' }) {
    const box = qs('#lightbox');
    if (!box) return;

    lastFocus = document.activeElement;
    const img = qs('#lightboxImg', box);
    const titleEl = qs('#lightboxTitle', box);
    const creditEl = qs('#lightboxCredit', box);

    if (img) {
        img.src = src || SITE_CONFIG.fallbackImage;
        img.alt = title || 'Destination photograph';
    }
    if (titleEl) titleEl.textContent = title || '';
    if (creditEl) creditEl.textContent = credit || '';

    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = qs('#closeLightbox', box);
    if (closeBtn) closeBtn.focus();
}

export function closeLightbox() {
    const box = qs('#lightbox');
    if (!box) return;
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
    }
}

export function initLightbox() {
    const box = qs('#lightbox');
    if (!box) return;

    const closeBtn = qs('#closeLightbox', box);
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    box.addEventListener('click', (e) => {
        if (e.target === box) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && box.classList.contains('is-open')) {
            closeLightbox();
        }
    });
}
