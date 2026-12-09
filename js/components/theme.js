/**
 * The public site intentionally uses light mode only.
 * Dark-mode CSS remains available for a future redesign, but system preference
 * and stale local storage cannot change the live experience.
 */
export function initTheme() {
    document.body.classList.remove('dark-mode');
    localStorage.removeItem('bajrang-theme');
}
