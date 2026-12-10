import { qs, todayIso } from '../utils/dom.js';
import { closeModalDialog, wireModalDialog } from '../utils/dialog.js';
import { buildEnquiryMessage, buildWhatsAppUrl, validateIndianPhone } from '../services/whatsapp.js';

function clearBookingErrors(form, errorBox) {
    if (errorBox) errorBox.textContent = '';
    if (!form) return;
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

export function openBookingModal(subject = 'Custom Ghatshila Tour Enquiry') {
    const modal = qs('#bookingModal');
    if (!modal) return;

    const subjectInput = qs('#bookSubject', modal);
    const subtitle = qs('#bookingModalSubtitle', modal);
    const dateInput = qs('#bookDate', modal);
    const form = qs('#bookingForm', modal);
    const errorBox = qs('#bookingFormError', modal);

    if (form) form.reset();
    if (subjectInput) subjectInput.value = subject;
    if (subtitle) subtitle.textContent = subject;
    if (dateInput) dateInput.min = todayIso();
    clearBookingErrors(form, errorBox);
    modal.removeAttribute('data-closing');

    if (!modal.open) {
        modal.showModal();
    }

    const firstInput = qs('#bookName', modal);
    if (firstInput) firstInput.focus();
}

export function closeBookingModal() {
    const modal = qs('#bookingModal');
    if (modal) closeModalDialog(modal);
}

export function initBookingModal() {
    const modal = qs('#bookingModal');
    if (!modal) return;

    const closeBtn = qs('#closeBookingModal', modal);
    const form = qs('#bookingForm', modal);
    const errorBox = qs('#bookingFormError', modal);

    wireModalDialog(modal, closeBtn);

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-book-trigger]');
        if (trigger) {
            e.preventDefault();
            openBookingModal(trigger.dataset.bookTrigger || 'Tour Enquiry');
        }
    });

    if (form) {
        form.addEventListener('input', (e) => {
            if (e.target.hasAttribute('aria-invalid')) {
                e.target.removeAttribute('aria-invalid');
                if (errorBox) errorBox.textContent = '';
            }
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            clearBookingErrors(form, errorBox);

            const nameEl = qs('#bookName', form);
            const phoneEl = qs('#bookPhone', form);
            const dateEl = qs('#bookDate', form);
            const name = nameEl.value.trim();
            const phone = phoneEl.value.trim();
            const date = dateEl.value;
            const people = qs('#bookPeople', form).value;
            const pickup = qs('#bookPickup', form).value.trim();
            const notes = qs('#bookNotes', form).value.trim();
            const subject = qs('#bookSubject', form).value || 'Tour Enquiry';

            if (!name) {
                nameEl.setAttribute('aria-invalid', 'true');
                if (errorBox) errorBox.textContent = 'Please enter your full name.';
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
                if (errorBox) errorBox.textContent = 'Please choose today or a future travel date.';
                dateEl.focus();
                return;
            }

            const msg = buildEnquiryMessage({ subject, name, phone, date, people, pickup, notes });
            window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
            closeBookingModal();
        });
    }
}
