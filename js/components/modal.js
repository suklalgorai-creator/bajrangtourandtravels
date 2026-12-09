import { qs, todayIso } from '../utils/dom.js';
import { buildEnquiryMessage, buildWhatsAppUrl, validateIndianPhone } from '../services/whatsapp.js';

let lastFocusedElement = null;

export function openBookingModal(subject = 'Custom Ghatshila Tour Enquiry') {
    const modal = qs('#bookingModal');
    if (!modal) return;

    lastFocusedElement = document.activeElement;
    const subjectInput = qs('#bookSubject', modal);
    const subtitle = qs('#bookingModalSubtitle', modal);
    const dateInput = qs('#bookDate', modal);

    if (subjectInput) subjectInput.value = subject;
    if (subtitle) subtitle.textContent = subject;
    if (dateInput) dateInput.min = todayIso();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const firstInput = qs('#bookName', modal);
    if (firstInput) firstInput.focus();
}

export function closeBookingModal() {
    const modal = qs('#bookingModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

export function initBookingModal() {
    const modal = qs('#bookingModal');
    if (!modal) return;

    const closeBtn = qs('#closeBookingModal', modal);
    const form = qs('#bookingForm', modal);
    const errorBox = qs('#bookingFormError', modal);

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-book-trigger]');
        if (trigger) {
            e.preventDefault();
            openBookingModal(trigger.dataset.bookTrigger || 'Tour Enquiry');
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeBookingModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeBookingModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeBookingModal();
        }
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (errorBox) errorBox.textContent = '';

            const name = qs('#bookName', form).value.trim();
            const phone = qs('#bookPhone', form).value.trim();
            const date = qs('#bookDate', form).value;
            const people = qs('#bookPeople', form).value;
            const pickup = qs('#bookPickup', form).value.trim();
            const notes = qs('#bookNotes', form).value.trim();
            const subject = qs('#bookSubject', form).value || 'Tour Enquiry';

            if (!name) {
                if (errorBox) errorBox.textContent = 'Please enter your full name.';
                return;
            }
            if (!validateIndianPhone(phone)) {
                if (errorBox) errorBox.textContent = 'Please enter a valid 10-digit mobile number.';
                return;
            }
            if (date && date < todayIso()) {
                if (errorBox) errorBox.textContent = 'Please choose today or a future travel date.';
                return;
            }

            const msg = buildEnquiryMessage({ subject, name, phone, date, people, pickup, notes });
            window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
            closeBookingModal();
        });
    }
}
