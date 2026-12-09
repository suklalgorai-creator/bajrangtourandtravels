import { qsa } from '../utils/dom.js';

const STORAGE_KEY = 'bajrang-theme';

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);

    qsa('[data-theme-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(isDark));
        btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        const icon = btn.querySelector('i');
        if (icon) {
            icon.classList.toggle('ph-sun', isDark);
            icon.classList.toggle('ph-moon', !isDark);
        }
    });
}

export function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (systemPrefersDark ? 'dark' : 'light');
    applyTheme(initial);

    qsa('[data-theme-toggle]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.body.classList.add('theme-transition');
            const next = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            localStorage.setItem(STORAGE_KEY, next);
            applyTheme(next);
            window.setTimeout(() => document.body.classList.remove('theme-transition'), 350);
        });
    });
}
