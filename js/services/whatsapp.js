import { SITE_CONFIG } from '../config/site-config.js';

export function buildWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message.trim());
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildEnquiryMessage({
    subject = 'General Tour Enquiry',
    name = '',
    phone = '',
    date = '',
    people = '',
    pickup = '',
    notes = ''
} = {}) {
    const lines = [
        `Hello ${SITE_CONFIG.brandName},`,
        `I would like to enquire about: *${subject}*`
    ];
    if (name) lines.push(`- Name: ${name}`);
    if (phone) lines.push(`- Mobile: ${phone}`);
    if (date) lines.push(`- Travel Date: ${date}`);
    if (people) lines.push(`- Travellers: ${people}`);
    if (pickup) lines.push(`- Pickup Location: ${pickup}`);
    if (notes) lines.push(`- Requirements: ${notes}`);
    lines.push('Please share availability and fare details. Thank you!');
    return lines.join('\n');
}

export function validateIndianPhone(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}
