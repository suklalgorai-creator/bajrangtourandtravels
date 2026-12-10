import { SITE_CONFIG } from '../config/site-config.js';
import { SITE_DATA } from '../data/site-data.js';
import { qs, escapeHtml, todayIso, bindImageFallbacks } from '../utils/dom.js';
import { buildEnquiryMessage, buildWhatsAppUrl, validateIndianPhone } from '../services/whatsapp.js';
import { initHeroSlideshow } from '../components/hero-slideshow.js';
import { initCustomerReviewFlow } from '../components/customer-reviews.js';

function renderServices() {
    const grid = qs('#servicesGrid');
    if (!grid) return;

    grid.innerHTML = SITE_DATA.services
        .map(
            (svc) => `
            <article class="card service-card reveal">
                <div class="service-media">
                    <img src="${escapeHtml(svc.image)}" alt="${escapeHtml(svc.alt)}" width="800" height="420" loading="lazy" decoding="async" data-fallback>
                </div>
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
                <div class="package-media">
                    <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.alt)}" width="800" height="450" loading="lazy" decoding="async" data-fallback>
                </div>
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
                    <img src="${escapeHtml(v.image)}" alt="${escapeHtml(v.alt)}" width="480" height="280" loading="lazy" decoding="async" data-fallback>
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

function renderTestimonials(reviews = SITE_DATA.testimonials) {
    const grid = qs('#reviewsGrid');
    if (!grid) return;

    grid.innerHTML = reviews
        .map((rev) => {
            const safeRating = Math.max(1, Math.min(5, Math.round(Number(rev.rating) || 5)));
            const stars = Array.from({ length: safeRating }, () => '<i class="ph-fill ph-star" aria-hidden="true"></i>').join('');
            const initial = (rev.name || 'T').trim().charAt(0).toUpperCase();
            const meta = rev.packageName || rev.date || 'Traveller feedback';
            return `
            <article class="card review-card">
                <div class="review-stars" aria-label="${safeRating} out of 5 stars">${stars}</div>
                <p class="review-quote">“${escapeHtml(rev.text)}”</p>
                <div class="review-author">
                    <div class="review-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
                    <div>
                        <h4>${escapeHtml(rev.name)}</h4>
                        <span>${escapeHtml(meta)}${rev.verified ? ' • Verified traveller' : ''}</span>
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
        const distance = card.offsetWidth + gap;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (maxScroll <= 2) return;

        let target;
        if (direction > 0) {
            target = track.scrollLeft >= maxScroll - 4 ? 0 : Math.min(maxScroll, track.scrollLeft + distance);
        } else {
            target = track.scrollLeft <= 4 ? maxScroll : Math.max(0, track.scrollLeft - distance);
        }

        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        track.scrollTo({ left: target, behavior });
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
    const statusBox = qs('#contactFormStatus', form);
    if (dateInput) dateInput.min = todayIso();

    form.addEventListener('input', (e) => {
        if (e.target.hasAttribute('aria-invalid')) {
            e.target.removeAttribute('aria-invalid');
            if (errorBox) errorBox.textContent = '';
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (errorBox) errorBox.textContent = '';
        if (statusBox) statusBox.textContent = '';
        form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));

        const nameEl = qs('#contactName', form);
        const phoneEl = qs('#contactPhone', form);
        const dateEl = qs('#contactDate', form);
        const name = nameEl.value.trim();
        const phone = phoneEl.value.trim();
        const subject = qs('#contactService', form).value;
        const date = dateEl.value;
        const people = qs('#contactPeople', form).value;
        const notes = qs('#contactNotes', form).value.trim();

        if (!name) {
            nameEl.setAttribute('aria-invalid', 'true');
            if (errorBox) errorBox.textContent = 'Please enter your name.';
            nameEl.focus();
            return;
        }
        if (!validateIndianPhone(phone)) {
            phoneEl.setAttribute('aria-invalid', 'true');
            if (errorBox) errorBox.textContent = 'Please enter a valid 10-digit mobile number.';
            phoneEl.focus();
            return;
        }
        if (date && date < todayIso()) {
            dateEl.setAttribute('aria-invalid', 'true');
            if (errorBox) errorBox.textContent = 'Travel date cannot be in the past.';
            dateEl.focus();
            return;
        }

        const msg = buildEnquiryMessage({ subject, name, phone, date, people, notes });
        window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
        if (statusBox) statusBox.textContent = 'Opening WhatsApp with your enquiry details for review.';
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
    initCustomerReviewFlow(renderTestimonials);
    renderFaqs();
    initInlineContactForm();

    const mapFrame = qs('#ghatshilaMap');
    if (mapFrame) mapFrame.src = SITE_CONFIG.mapEmbedUrl;

    bindImageFallbacks(SITE_CONFIG.fallbackImage);
}
