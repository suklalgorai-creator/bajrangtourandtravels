import { SITE_DATA } from '../data/site-data.js';
import { qs, qsa, escapeHtml } from '../utils/dom.js';

export function initHeroSlideshow() {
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
                class="hero-slide ${i === 0 ? 'is-active is-initial' : ''}"
                width="1280"
                height="853"
                ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
                decoding="async"
                data-fallback
            >`
        )
        .join('');

    dotsWrap.innerHTML =
        slides
            .map(
                (_, i) => `
                <button
                    type="button"
                    class="hero-dot ${i === 0 ? 'is-active' : ''}"
                    aria-label="Show slide ${i + 1}"
                    aria-current="${i === 0 ? 'true' : 'false'}"
                    data-slide-index="${i}"
                ></button>`
            )
            .join('') +
        `<button type="button" class="hero-pause-btn" id="heroPauseBtn" aria-label="Pause slideshow">
            <i class="ph-fill ph-pause" aria-hidden="true"></i>
        </button>`;

    let current = 0;
    let previousTimer = null;
    let intervalId = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPaused = reducedMotion;

    const slideEls = qsa('.hero-slide', container);
    const dotEls = qsa('.hero-dot', dotsWrap);
    const pauseBtn = qs('#heroPauseBtn', dotsWrap);

    const syncPauseButton = () => {
        if (!pauseBtn) return;
        pauseBtn.setAttribute('aria-label', isPaused ? 'Play slideshow' : 'Pause slideshow');
        const icon = pauseBtn.querySelector('i');
        if (icon) icon.className = isPaused ? 'ph-fill ph-play' : 'ph-fill ph-pause';
    };

    const goTo = (index) => {
        const nextIndex = (index + slides.length) % slides.length;
        if (nextIndex === current) return;

        const prevEl = slideEls[current];
        const nextEl = slideEls[nextIndex];

        slideEls.forEach((el) => el.classList.remove('is-previous', 'is-initial'));
        prevEl.classList.remove('is-active');
        prevEl.classList.add('is-previous');
        dotEls[current].classList.remove('is-active');
        dotEls[current].setAttribute('aria-current', 'false');

        current = nextIndex;
        void nextEl.offsetWidth;
        nextEl.classList.add('is-active');
        dotEls[current].classList.add('is-active');
        dotEls[current].setAttribute('aria-current', 'true');

        if (previousTimer) clearTimeout(previousTimer);
        previousTimer = setTimeout(() => {
            prevEl.classList.remove('is-previous');
        }, 1150);
    };

    const stopTimer = () => {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    };

    const startTimer = () => {
        stopTimer();
        if (isPaused || document.hidden) return;
        intervalId = setInterval(() => goTo(current + 1), 6000);
    };

    dotEls.forEach((dot) => {
        dot.addEventListener('click', () => {
            goTo(Number(dot.dataset.slideIndex));
            startTimer();
        });
    });

    if (pauseBtn) {
        syncPauseButton();
        pauseBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            syncPauseButton();
            if (isPaused) {
                stopTimer();
            } else {
                startTimer();
            }
        });
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopTimer();
        } else {
            startTimer();
        }
    });

    startTimer();
}
