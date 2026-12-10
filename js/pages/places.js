import { SITE_CONFIG } from '../config/site-config.js';
import { SITE_DATA } from '../data/site-data.js';
import { qs, qsa, escapeHtml, bindImageFallbacks } from '../utils/dom.js';
import { openLightbox } from '../components/lightbox.js';
import { refreshReveals } from '../components/reveal.js';

function renderPhotoCards(region) {
    const grid = qs('#placesPhotoGrid');
    if (!grid) return;

    const items =
        region === 'all'
            ? SITE_DATA.destinations
            : SITE_DATA.destinations.filter((d) => d.region === region);

    grid.innerHTML = items
        .map(
            (place) => `
            <article class="card place-card reveal">
                <div
                    class="place-media"
                    role="button"
                    tabindex="0"
                    aria-label="View full photograph of ${escapeHtml(place.name)}"
                    data-lightbox-id="${escapeHtml(place.id)}"
                >
                    <img
                        src="${escapeHtml(place.image)}"
                        alt="${escapeHtml(place.alt)}"
                        width="800"
                        height="600"
                        loading="lazy"
                        decoding="async"
                        data-fallback
                    >
                    <span class="place-media-caption">${escapeHtml(place.name)}</span>
                    <span class="place-zoom-badge" aria-hidden="true"><i class="ph ph-magnifying-glass-plus"></i></span>
                </div>
                <div class="place-body">
                    <span class="tag">${escapeHtml(place.regionLabel)}</span>
                    <h3>${escapeHtml(place.name)}</h3>
                    <p>${escapeHtml(place.description)}</p>
                    <div class="place-actions">
                        <a
                            class="place-map-link"
                            href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i class="ph-fill ph-map-pin" aria-hidden="true"></i> Map
                        </a>
                        <button
                            type="button"
                            class="btn btn-outline"
                            data-book-trigger="Sightseeing Enquiry: ${escapeHtml(place.name)}"
                        >
                            Add to Trip
                        </button>
                    </div>
                </div>
            </article>`
        )
        .join('');

    bindImageFallbacks(SITE_CONFIG.fallbackImage);

    qsa('[data-lightbox-id]', grid).forEach((el) => {
        const trigger = () => {
            const match = SITE_DATA.destinations.find((d) => d.id === el.dataset.lightboxId);
            if (match) {
                openLightbox({ src: match.image, title: match.name, credit: match.credit });
            }
        };
        el.addEventListener('click', trigger);
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
    });
}

function renderAdditionalSpots(region) {
    const grid = qs('#moreSpotsGrid');
    if (!grid) return;

    const items =
        region === 'all'
            ? SITE_DATA.additionalSpots
            : SITE_DATA.additionalSpots.filter((s) => s.region === region);

    grid.innerHTML = items
        .map(
            (spot, index) => `
            <article class="card spot-directory-card reveal ${index >= 4 ? 'is-more-hidden' : ''}">
                <div class="spot-directory-media">
                    <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.alt)}" width="800" height="600" loading="lazy" decoding="async" data-fallback>
                </div>
                <span class="tag">${escapeHtml(spot.regionLabel)}</span>
                <h3>${escapeHtml(spot.name)}</h3>
                <p>${escapeHtml(spot.note)}</p>
                <button
                    type="button"
                    class="btn btn-outline btn-block"
                    data-book-trigger="Sightseeing Enquiry: ${escapeHtml(spot.name)}"
                >
                    Include in Enquiry
                </button>
            </article>`
        )
        .join('');

    bindImageFallbacks(SITE_CONFIG.fallbackImage);
    const showMoreButton = qs('#showMorePlaces');
    const hiddenCards = qsa('.is-more-hidden', grid);
    if (showMoreButton) {
        showMoreButton.hidden = hiddenCards.length === 0;
        showMoreButton.setAttribute('aria-expanded', 'false');
        showMoreButton.textContent = 'Show More Places';
        showMoreButton.onclick = () => {
            const expanded = showMoreButton.getAttribute('aria-expanded') === 'true';
            hiddenCards.forEach((card) => card.classList.toggle('is-more-hidden', expanded));
            showMoreButton.setAttribute('aria-expanded', String(!expanded));
            showMoreButton.textContent = expanded ? 'Show More Places' : 'Show Fewer Places';
            if (expanded) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            refreshReveals();
        };
    }
}

export function initPlacesPage() {
    const tabs = qsa('[data-region-tab]');
    const params = new URLSearchParams(window.location.search);
    const initialRegion = ['all', 'ghatshila', 'jamshedpur'].includes(params.get('region'))
        ? params.get('region')
        : 'all';

    const selectRegion = (region) => {
        tabs.forEach((tab) => {
            const isSelected = tab.dataset.regionTab === region;
            tab.setAttribute('aria-selected', String(isSelected));
        });
        renderPhotoCards(region);
        renderAdditionalSpots(region);
        refreshReveals();
    };

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => selectRegion(tab.dataset.regionTab));
    });

    selectRegion(initialRegion);
}
