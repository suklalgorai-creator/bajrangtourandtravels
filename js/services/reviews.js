import { FIREBASE_CONFIG, FIREBASE_REVIEWS_ENABLED } from '../config/firebase-config.js';

const FIREBASE_VERSION = '10.14.1';
let reviewsDbPromise;

async function getReviewsDb() {
    if (!FIREBASE_REVIEWS_ENABLED) return null;
    if (!reviewsDbPromise) {
        reviewsDbPromise = Promise.all([
            import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
            import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`)
        ]).then(([appModule, firestoreModule]) => {
            const app = appModule.initializeApp(FIREBASE_CONFIG);
            return firestoreModule.getFirestore(app);
        });
    }
    return reviewsDbPromise;
}

export function reviewsAreConfigured() {
    return FIREBASE_REVIEWS_ENABLED;
}

export async function submitCustomerReview({ name, rating, packageName, message }) {
    const db = await getReviewsDb();
    if (!db) throw new Error('Firebase reviews are not configured yet.');

    const firestore = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`);
    await firestore.addDoc(firestore.collection(db, 'reviews'), {
        name,
        rating: Number(rating),
        packageName,
        message,
        status: 'pending',
        createdAt: firestore.serverTimestamp()
    });
}

export async function fetchApprovedReviews() {
    const db = await getReviewsDb();
    if (!db) return [];

    const firestore = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`);
    const snapshot = await firestore.getDocs(
        firestore.query(firestore.collection(db, 'reviews'), firestore.where('status', '==', 'approved'))
    );

    return snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}
