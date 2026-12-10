import { qsa } from '../utils/dom.js';

let observer = null;
let domObserver = null;
let rafPending = false;
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let scrollDirection = 'down';

function applyRevealStagger(el) {
    if (el.dataset.delayAssigned) return;
    const siblings = Array.from(el.parentElement?.children || []).filter((child) =>
        child.classList.contains('reveal')
    );
    const index = siblings.indexOf(el);
    el.style.setProperty('--reveal-delay', `${Math.min(Math.max(index, 0), 4) * 65}ms`);
    el.dataset.delayAssigned = 'true';
}

const settleTimers = new WeakMap();

function showElement(el) {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');

    const prevTimer = settleTimers.get(el);
    if (prevTimer) clearTimeout(prevTimer);

    const settle = () => {
        settleTimers.delete(el);
        el.classList.add('is-settled');
    };
    const onEnd = (event) => {
        if (event.target === el && event.propertyName === 'opacity') {
            el.removeEventListener('transitionend', onEnd);
            const timer = settleTimers.get(el);
            if (timer) clearTimeout(timer);
            settle();
        }
    };
    el.addEventListener('transitionend', onEnd);
    settleTimers.set(el, setTimeout(settle, 900));
}

function resetElement(el, bounds) {
    const timer = settleTimers.get(el);
    if (timer) {
        clearTimeout(timer);
        settleTimers.delete(el);
    }
    el.classList.remove('is-visible', 'is-settled');
    el.dataset.revealDir = bounds.bottom < 0 ? 'up' : 'down';
}

function revealWithDirection(el, dir) {
    if (el.classList.contains('is-visible')) return;
    if (el.dataset.revealDir !== dir) {
        el.dataset.revealDir = dir;
        void el.offsetWidth;
    }
    showElement(el);
}

function syncVisibleReveals() {
    rafPending = false;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const viewportTop = -12;
    const viewportBottom = vh * 0.96;

    qsa('.reveal').forEach((el) => {
        const bounds = el.getBoundingClientRect();
        if (bounds.width === 0 && bounds.height === 0) return;

        if (bounds.top <= viewportBottom && bounds.bottom >= viewportTop) {
            const dir = scrollDirection === 'up' && bounds.top < vh * 0.35 ? 'up' : 'down';
            revealWithDirection(el, dir);
        } else if (bounds.bottom < -80 || bounds.top > vh + 80) {
            resetElement(el, bounds);
        }
    });
}

function scheduleSync() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(syncVisibleReveals);
}

export function refreshReveals() {
    const items = qsa('.reveal');
    if (!items.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible', 'is-settled'));
        return;
    }

    items.forEach((el) => {
        applyRevealStagger(el);
        if (observer && !el.dataset.revealObserved) {
            el.dataset.revealObserved = 'true';
            observer.observe(el);
        }
    });

    scheduleSync();
}

export function initReveal() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
        qsa('.reveal').forEach((el) => el.classList.add('is-visible', 'is-settled'));
        return;
    }

    if (!observer) {
        observer = new IntersectionObserver(
            (entries) => {
                const vh = window.innerHeight || document.documentElement.clientHeight;
                entries.forEach((entry) => {
                    const el = entry.target;
                    const bounds = entry.boundingClientRect;
                    if (entry.isIntersecting) {
                        const dir = scrollDirection === 'up' && bounds.top < vh * 0.35 ? 'up' : 'down';
                        revealWithDirection(el, dir);
                    } else if (bounds.bottom < -80 || bounds.top > vh + 80) {
                        resetElement(el, bounds);
                    }
                });
            },
            { threshold: [0, 0.08], rootMargin: '20px 0px -4% 0px' }
        );

        const onScroll = () => {
            const currentY = window.scrollY;
            if (Math.abs(currentY - lastScrollY) > 2) {
                scrollDirection = currentY < lastScrollY ? 'up' : 'down';
                lastScrollY = currentY;
            }
            scheduleSync();
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', scheduleSync, { passive: true });

        const main = document.querySelector('main');
        if (main && 'MutationObserver' in window) {
            domObserver = new MutationObserver(() => refreshReveals());
            domObserver.observe(main, { childList: true, subtree: true });
        }
    }

    refreshReveals();
}
