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
    // OpenStreetMap embed centered on Ghatshila (22.587 N, 86.474 E) — reliable without API key errors
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=86.4440%2C22.5620%2C86.5040%2C22.6120&layer=mapnik&marker=22.5870%2C86.4740',
    googleMapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Ghatshila+Jharkhand',
    fallbackImage: 'assets/images/fallback-landscape.svg',
    developer: {
        name: 'Codecraft Digital',
        whatsapp: 'https://wa.me/919693081846',
        email: 'codecraftdigital.in@gmail.com'
    }
};
