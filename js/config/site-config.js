/**
 * Central configuration for Bajrang Tour And Travels.
 * Update phone numbers, email, map URL, and social links in one place.
 */
export const SITE_CONFIG = {
    brandName: 'Bajrang Tour And Travels',
    shortName: 'Bajrang Tours',
    location: 'Ghatshila, Jharkhand, India',
    whatsappNumber: '919304963169', // Country code + 10-digit primary WhatsApp number
    phones: [
        { display: '+91 9304963169', href: 'tel:+919304963169', label: 'Primary / WhatsApp' },
        { display: '+91 9199042017', href: 'tel:+919199042017', label: 'Alternate Contact' }
    ],
    email: 'contact@bajrangtourandtravels.in',
    // Standard Google Maps query embed for Ghatshila, Jharkhand (replace with exact Business Profile embed when ready)
    mapEmbedUrl: 'https://maps.google.com/maps?q=Ghatshila%2C+Jharkhand&t=&z=13&ie=UTF8&iwloc=&output=embed',
    googleMapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Ghatshila+Jharkhand',
    // Owner to replace empty string with verified Google Business Profile & Instagram URLs
    instagramUrl: '',
    googleReviewsUrl: '',
    fallbackImage: 'assets/images/fallback-landscape.svg',
    developer: {
        name: 'Codecraft Digital',
        instagram: 'https://instagram.com/codecraftdigital.01',
        whatsapp: 'https://wa.me/919693081846',
        email: 'codecraftdigital.in@gmail.com'
    }
};
