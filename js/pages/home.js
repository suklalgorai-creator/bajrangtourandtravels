import { SITE_CONFIG } from '../config/site-config.js';
import { SITE_DATA } from '../data/site-data.js';
import { qs, qsa, escapeHtml, todayIso, bindImageFallbacks } from '../utils/dom.js';
import { buildEnquiryMessage, buildWhatsAppUrl, validateIndianPhone } from '../services/whatsapp.js';

function initHeroSlideshow() {
    const container = qs('#heroSlides');
    const dotsWrap = qs('#heroControls');
    if (!container || !dotsWrap) return;

    const slides = SITE_DATA.hero.slides;
    container.innerHTML = slides
        .map(
            (s, i) => `
            <img
                src="${escapeHtml(s.image)}"
                alt="${escapeHtml(s.alt)}"
                class="hero-slide ${i === 0 ? 'is-active' : ''}"
                width="1280"
                height="853"
                ${i === 0 ? 'fetchpriority="high"' : ''}
                decoding="async"
                data-fallback
            >`
        )
        .join('');

    dotsWrap.innerHTML = slides
        .map(
            (_, i) => `
            <button
                type="button"
                class="hero-dot ${i === 0 ? 'is-active' : ''}"
                aria-label="Show slide ${i + 1}"
                data-slide-index="${i}"
            ></button>`
        )
        .join('');

    let current = 0;
    const slideEls = qsa('.hero-slide', container);
    const dotEls = qsa('.hero-dot', dotsWrap);

    const goTo = (index) => {
        slideEls[current].classList.remove('is-active');
        dotEls[current].classList.remove('is-active');
        current = (index + slides.length) % slides.length;
        // Restart the Ken Burns animation reliably when a slide is revisited.
        void slideEls[current].offsetWidth;
        slideEls[current].classList.add('is-active');
        dotEls[current].classList.add('is-active');
    };

    dotEls.forEach((dot) => {
        dot.addEventListener('click', () => goTo(Number(dot.dataset.slideIndex)));
    });

    // Reduced motion removes the zoom/crossfade in CSS, but the image rotation
    // remains available so the hero does not become a static block.
    setInterval(() => goTo(current + 1), 3000);
}

function renderServices() {
    const grid = qs('#servicesGrid');
    if (!grid) return;

    grid.innerHTML = SITE_DATA.services
        .map(
            (svc) => `
            <article class="card service-card reveal">
                <div class="service-icon" aria-hidden="true"><i class="ph-fill ${escapeHtml(svc.icon)}"></i></div>
                <h3>${escapeHtml(svc.title)}</h3>
                <p>${escapeHtml(svc.description)}</p>
            </article>`
        )
        .join('');
}

function renderRegions() {
    const grid = qs('#regionsGrid');
    if (!grid) return;

    grid.innerHTML = SITE_DATA.regions
        .map(
            (reg) => `
            <article class="card region-card reveal">
                <div class="region-media">
                    <img src="${escapeHtml(reg.image)}" alt="${escapeHtml(reg.alt)}" width="800" height="500" loading="lazy" decoding="async" data-fallback>
                    <span class="region-overlay-tag">${escapeHtml(reg.subtitle)}</span>
                </div>
                <div class="region-body">
                    <h3>${escapeHtml(reg.name)}</h3>
                    <p>${escapeHtml(reg.summary)}</p>
                    <div class="spot-chips">
                        ${reg.highlights.map((h) => `<span class="spot-chip">${escapeHtml(h)}</span>`).join('')}
                    </div>
                    <div class="region-footer">
                        <a href="places.html?region=${escapeHtml(reg.id)}" class="btn btn-primary">Explore ${escapeHtml(reg.name)}</a>
                        <button type="button" class="btn btn-outline" data-book-trigger="${escapeHtml(reg.name)} Sightseeing">Enquire</button>
                    </div>
                </div>
            </article>`
        )
        .join('');
}

function renderPackages() {
    const grid = qs('#packagesGrid');
    if (!grid) return;

    grid.innerHTML = SITE_DATA.packages
        .map(
            (pkg) => `
            <article class="card package-card ${pkg.popular ? 'is-popular' : ''} reveal">
                <div class="package-top">
                    <span class="tag">${escapeHtml(pkg.duration)}</span>
                    <span class="tag ${pkg.popular ? 'tag-accent' : ''}">${escapeHtml(pkg.tag)}</span>
                </div>
                <h3 class="package-title">${escapeHtml(pkg.title)} Package</h3>
                <p class="package-price">${escapeHtml(pkg.priceLabel)}</p>
                <p class="package-desc">${escapeHtml(pkg.description)}</p>
                <ul class="package-list">
                    ${pkg.inclusions
                        .map((item) => `<li><i class="ph-fill ph-check-circle" aria-hidden="true"></i><span>${escapeHtml(item)}</span></li>`)
                        .join('')}
                </ul>
                <details class="package-itinerary">
                    <summary><span>Sample Itinerary Outline</span><i class="ph ph-caret-down" aria-hidden="true"></i></summary>
                    <ul class="itinerary-steps">
                        ${pkg.itinerary.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
                    </ul>
                </details>
                <button type="button" class="btn ${pkg.popular ? 'btn-whatsapp' : 'btn-primary'} btn-block" data-book-trigger="${escapeHtml(pkg.title)} Package (${escapeHtml(pkg.duration)})">
                    <i class="ph-fill ph-whatsapp-logo" aria-hidden="true"></i> Enquire for ${escapeHtml(pkg.title)}
                </button>
            </article>`
        )
        .join('');
}

function renderFleet() {
    const grid = qs('#fleetGrid');
    if (!grid) return;

    grid.innerHTML = SITE_DATA.fleet
        .map(
            (v) => `
            <article class="card fleet-card reveal">
                <div class="fleet-media">
                    <img src="${escapeHtml(v.image)}" alt="${escapeHtml(v.alt)}" width="480" height="280" loading="lazy" decoding="async">
                </div>
                <div class="fleet-body">
                    <span class="tag">${escapeHtml(v.category)}</span>
                    <h3>${escapeHtml(v.name)}</h3>
                    <p>${escapeHtml(v.description)}</p>
                    <div class="fleet-meta">
                        ${v.specs.map((s) => `<span>${escapeHtml(s)}</span>`).join('')}
                    </div>
                    <button type="button" class="btn btn-outline btn-block" data-book-trigger="Car Rental: ${escapeHtml(v.name)}">
                        Enquire on WhatsApp
                    </button>
                </div>
            </article>`
        )
        .join('');
}

function renderTestimonials() {
    const grid = qs('#reviewsGrid');
    if (!grid) return;

    grid.innerHTML = SITE_DATA.testimonials
        .map((rev) => {
            const stars = Array.from({ length: rev.rating }, () => '<i class="ph-fill ph-star" aria-hidden="true"></i>').join('');
            const initial = rev.name.charAt(0).toUpperCase();
            return `
            <article class="card review-card reveal">
                <div class="review-stars" aria-label="${rev.rating} out of 5 stars">${stars}</div>
                <p class="review-quote">“${escapeHtml(rev.text)}”</p>
                <div class="review-author">
                    <div class="review-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
                    <div>
                        <h4>${escapeHtml(rev.name)}</h4>
                        <span>${escapeHtml(rev.date)}</span>
                    </div>
                </div>
            </article>`;
        })
        .join('');
}

function initReviewCarousel() {
    const track = qs('#reviewsGrid');
    const previous = qs('#reviewsPrevious');
    const next = qs('#reviewsNext');
    if (!track || !previous || !next) return;

    const move = (direction) => {
        const card = track.querySelector('.review-card');
        if (!card) return;
        const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
        track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' });
    };

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
}

function renderFaqs() {
    const list = qs('#faqList');
    if (!list) return;

    list.innerHTML = SITE_DATA.faqs
        .map(
            (faq, i) => `
            <details class="faq-item reveal" ${i === 0 ? 'open' : ''}>
                <summary>
                    <span>${escapeHtml(faq.question)}</span>
                    <i class="ph ph-caret-down" aria-hidden="true"></i>
                </summary>
                <div class="faq-answer"><p>${escapeHtml(faq.answer)}</p></div>
            </details>`
        )
        .join('');
}

function initInlineContactForm() {
    const form = qs('#contactEnquiryForm');
    if (!form) return;

    const dateInput = qs('#contactDate', form);
    const errorBox = qs('#contactFormError', form);
    if (dateInput) dateInput.min = todayIso();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (errorBox) errorBox.textContent = '';

        const name = qs('#contactName', form).value.trim();
        const phone = qs('#contactPhone', form).value.trim();
        const subject = qs('#contactService', form).value;
        const date = qs('#contactDate', form).value;
        const people = qs('#contactPeople', form).value;
        const notes = qs('#contactNotes', form).value.trim();

        if (!name) {
            if (errorBox) errorBox.textContent = 'Please enter your name.';
            return;
        }
        if (!validateIndianPhone(phone)) {
            if (errorBox) errorBox.textContent = 'Please enter a valid 10-digit mobile number.';
            return;
        }
        if (date && date < todayIso()) {
            if (errorBox) errorBox.textContent = 'Travel date cannot be in the past.';
            return;
        }

        const msg = buildEnquiryMessage({ subject, name, phone, date, people, notes });
        window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    });
}

export function initHomePage() {
    initHeroSlideshow();
    renderServices();
    renderRegions();
    renderPackages();
    renderFleet();
    renderTestimonials();
    initReviewCarousel();
    renderFaqs();
    initInlineContactForm();

    const mapFrame = qs('#ghatshilaMap');
    if (mapFrame) mapFrame.src = SITE_CONFIG.mapEmbedUrl;

    bindImageFallbacks(SITE_CONFIG.fallbackImage);
}
