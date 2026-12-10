import { SITE_DATA } from '../data/site-data.js';
import { qs, qsa } from '../utils/dom.js';
import { fetchApprovedReviews, reviewsAreConfigured, submitCustomerReview } from '../services/reviews.js';

export async function initCustomerReviewFlow(renderTestimonials) {
    const form = qs('#customerReviewForm');
    const panel = qs('#reviewFormPanel');
    const openButton = qs('#openReviewForm');
    const closeButton = qs('#closeReviewForm');
    const status = qs('#reviewFormStatus');
    if (!form || !panel || !openButton || !closeButton) return;

    const ratingInput = qs('#reviewRating', form);
    const ratingButtons = qsa('[data-rating-button]', form);
    const nameInput = qs('#reviewName', form);
    const messageInput = qs('#reviewMessage', form);

    const setRating = (rating, moveFocus = false) => {
        const value = String(rating || '');
        if (ratingInput) ratingInput.value = value;
        ratingButtons.forEach((button, idx) => {
            const isExact = value !== '' && Number(button.dataset.ratingButton) === Number(rating);
            const selected = value !== '' && Number(button.dataset.ratingButton) <= Number(rating);
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-checked', String(isExact));
            button.tabIndex = isExact || (value === '' && idx === 0) ? 0 : -1;
            const icon = button.querySelector('i');
            if (icon) icon.className = selected ? 'ph-fill ph-star' : 'ph ph-star';
            if (moveFocus && isExact) button.focus();
        });
        ratingButtons[0]?.closest('.star-rating')?.removeAttribute('aria-invalid');
    };

    ratingButtons.forEach((button, index) => {
        button.addEventListener('click', () => setRating(button.dataset.ratingButton));
        button.addEventListener('keydown', (event) => {
            let nextIndex = null;
            if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
                nextIndex = (index + 1) % ratingButtons.length;
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
                nextIndex = (index - 1 + ratingButtons.length) % ratingButtons.length;
            } else if (event.key === 'Home') {
                nextIndex = 0;
            } else if (event.key === 'End') {
                nextIndex = ratingButtons.length - 1;
            }
            if (nextIndex !== null) {
                event.preventDefault();
                setRating(ratingButtons[nextIndex].dataset.ratingButton, true);
            }
        });
    });

    form.addEventListener('reset', () => {
        setRating('');
        form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    });

    form.addEventListener('input', (e) => {
        if (e.target.hasAttribute('aria-invalid')) {
            e.target.removeAttribute('aria-invalid');
        }
    });

    openButton.addEventListener('click', () => {
        panel.hidden = false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
        nameInput?.focus();
    });

    closeButton.addEventListener('click', () => {
        panel.hidden = true;
        openButton.focus();
    });

    const submitButton = form.querySelector('button[type="submit"]');
    if (!reviewsAreConfigured()) {
        submitButton.disabled = true;
        if (status) status.textContent = 'Review form setup is pending. Please configure Firebase before accepting submissions.';
        return;
    }

    try {
        const approvedReviews = await fetchApprovedReviews();
        if (approvedReviews.length) {
            renderTestimonials([
                ...SITE_DATA.testimonials,
                ...approvedReviews.map((review) => ({
                    name: review.name,
                    rating: review.rating,
                    text: review.message,
                    packageName: review.packageName,
                    verified: true
                }))
            ]);
        }
    } catch (error) {
        console.error('Unable to load approved customer reviews.', error);
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));

        const name = nameInput?.value.trim() || '';
        const rating = ratingInput?.value || '';
        const message = messageInput?.value.trim() || '';

        if (name.length < 2) {
            nameInput?.setAttribute('aria-invalid', 'true');
            if (status) status.textContent = 'Please enter your name (at least 2 characters).';
            nameInput?.focus();
            return;
        }
        if (!rating) {
            if (status) status.textContent = 'Please select a star rating from 1 to 5.';
            ratingButtons[0]?.focus();
            return;
        }
        if (message.length < 10) {
            messageInput?.setAttribute('aria-invalid', 'true');
            if (status) status.textContent = 'Please write at least 10 characters in your review.';
            messageInput?.focus();
            return;
        }

        submitButton.disabled = true;
        if (status) status.textContent = 'Submitting your review…';

        try {
            await submitCustomerReview({
                name,
                rating,
                packageName: qs('#reviewPackage', form).value,
                message
            });
            form.reset();
            if (status) status.textContent = 'Thank you! Your review was submitted for approval.';
        } catch (error) {
            console.error('Unable to submit customer review.', error);
            if (status) status.textContent = 'We could not submit your review right now. Please try again later.';
        } finally {
            submitButton.disabled = false;
        }
    });
}
