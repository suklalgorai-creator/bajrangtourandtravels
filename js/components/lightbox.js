import { qs } from '../utils/dom.js';
import { closeModalDialog, wireModalDialog } from '../utils/dialog.js';
import { SITE_CONFIG } from '../config/site-config.js';

export function openLightbox({ src, title, credit = '' }) {
    const box = qs('#lightbox');
    if (!box) return;

    const img = qs('#lightboxImg', box);
    const titleEl = qs('#lightboxTitle', box);
    const creditEl = qs('#lightboxCredit', box);

    if (img) {
        img.src = src || SITE_CONFIG.fallbackImage;
        img.alt = title || 'Destination photograph';
    }
    if (titleEl) titleEl.textContent = title || '';
    if (creditEl) creditEl.textContent = credit || '';

    box.removeAttribute('data-closing');
    if (!box.open) {
        box.showModal();
    }

    const closeBtn = qs('#closeLightbox', box);
    if (closeBtn) closeBtn.focus();
}

export function closeLightbox() {
    const box = qs('#lightbox');
    if (box) closeModalDialog(box);
}

export function initLightbox() {
    const box = qs('#lightbox');
    if (!box) return;

    const closeBtn = qs('#closeLightbox', box);
    wireModalDialog(box, closeBtn);
}
