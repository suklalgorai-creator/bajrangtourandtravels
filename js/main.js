import { SITE_CONFIG } from './config/site-config.js';
import { qsa } from './utils/dom.js';
import { buildEnquiryMessage, buildWhatsAppUrl } from './services/whatsapp.js';
import { initTheme } from './components/theme.js';
import { initNavigation } from './components/navigation.js';
import { initBookingModal } from './components/modal.js';
import { initLightbox } from './components/lightbox.js';
import { initReveal } from './components/reveal.js';
import { initHomePage } from './pages/home.js';
import { initPlacesPage } from './pages/places.js';

function wireDirectWhatsAppLinks() {
    const defaultUrl = buildWhatsAppUrl(buildEnquiryMessage({ subject: 'Ghatshila Tour / Cab Enquiry' }));
    qsa('[data-wa-direct]').forEach((link) => {
        link.href = defaultUrl;
    });

    qsa('[data-phone-primary]').forEach((link) => {
        link.href = SITE_CONFIG.phones[0].href;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initBookingModal();
    initLightbox();
    wireDirectWhatsAppLinks();

    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    if (page === 'places') initPlacesPage();

    initReveal();
});
