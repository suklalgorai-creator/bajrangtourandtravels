/**
 * Firebase Web SDK configuration.
 *
 * Paste the Firebase web-app config from:
 * Firebase Console -> Project settings -> Your apps -> Web app.
 * These browser config values are safe to ship, but Firestore Rules must still
 * protect the database. Never put service-account credentials in this file.
 */
export const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDugx8LdT3AZzL1zbg51wS4H3Pfu05eqpg',
    authDomain: 'bajrangtourandtravels-c770c.firebaseapp.com',
    projectId: 'bajrangtourandtravels-c770c',
    storageBucket: 'bajrangtourandtravels-c770c.firebasestorage.app',
    messagingSenderId: '214923133972',
    appId: '1:214923133972:web:6351c89e077e7285ff1301',
    measurementId: 'G-B7Y3N68JN8'
};

export const FIREBASE_REVIEWS_ENABLED = Object.values(FIREBASE_CONFIG).every(Boolean);
