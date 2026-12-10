import { FIREBASE_CONFIG, FIREBASE_REVIEWS_ENABLED } from '../config/firebase-config.js';

const FIREBASE_VERSION = '10.14.1';
const qs = (selector) => document.querySelector(selector);
const loginPanel = qs('#loginPanel');
const dashboardPanel = qs('#dashboardPanel');
const loginForm = qs('#adminLoginForm');
const loginStatus = qs('#loginStatus');
const dashboardStatus = qs('#dashboardStatus');
const reviewList = qs('#reviewAdminList');
const reviewCount = qs('#reviewCount');
const signOutButton = qs('#signOutButton');
const refreshButton = qs('#refreshReviewsButton');

let auth;
let db;
let authApi;
let firestoreApi;

function setStatus(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.style.color = isError ? '#9b3f32' : '';
}

function formatDate(timestamp) {
    if (!timestamp?.seconds) return 'Just now';
    return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
        .format(new Date(timestamp.seconds * 1000));
}

function firebaseErrorMessage(error) {
    const messages = {
        'auth/invalid-credential': 'Email or password is incorrect.',
        'auth/invalid-email': 'Please enter a valid admin email.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'permission-denied': 'This account is not in the Firebase admin allowlist.'
    };
    return messages[error?.code] || 'Unable to connect. Check Firebase configuration and rules.';
}

async function loadFirebase() {
    if (!FIREBASE_REVIEWS_ENABLED) throw new Error('Firebase reviews are not configured.');
    const [appModule, authModule, firestoreModule] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-auth.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`)
    ]);
    const app = appModule.initializeApp(FIREBASE_CONFIG);
    authApi = authModule;
    firestoreApi = firestoreModule;
    auth = authModule.getAuth(app);
    db = firestoreModule.getFirestore(app);
}

function showDashboard(isVisible) {
    loginPanel.hidden = isVisible;
    dashboardPanel.hidden = !isVisible;
}

function createReviewCard(review) {
    const card = document.createElement('article');
    card.className = 'review-admin-card';

    const meta = document.createElement('div');
    meta.className = 'review-admin-meta';
    const submitted = document.createElement('span');
    submitted.textContent = `${review.packageName || 'General experience'} • ${formatDate(review.createdAt)}`;
    const status = document.createElement('span');
    status.className = `review-status ${review.status || 'pending'}`;
    status.textContent = review.status || 'pending';
    meta.append(submitted, status);

    const heading = document.createElement('h2');
    heading.textContent = `${review.name || 'Anonymous'} • ${'★'.repeat(Number(review.rating) || 0)}`;
    const quote = document.createElement('blockquote');
    quote.textContent = review.message || '';
    card.append(meta, heading, quote);

    if (review.status === 'pending') {
        const actions = document.createElement('div');
        actions.className = 'review-admin-actions';
        [['approved', 'Approve', ''], ['rejected', 'Reject', 'admin-button-reject']].forEach(([nextStatus, label, className]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `admin-button ${className}`.trim();
            button.dataset.reviewId = review.id;
            button.dataset.nextStatus = nextStatus;
            button.textContent = label;
            actions.append(button);
        });
        card.append(actions);
    }
    return card;
}

async function loadReviews() {
    setStatus(dashboardStatus, 'Loading reviews…');
    reviewList.replaceChildren();
    try {
        const snapshot = await firestoreApi.getDocs(firestoreApi.collection(db, 'reviews'));
        const reviews = snapshot.docs
            .map((reviewDoc) => ({ id: reviewDoc.id, ...reviewDoc.data() }))
            .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        reviewCount.textContent = `${reviews.filter((review) => review.status === 'pending').length} pending • ${reviews.length} total`;
        if (!reviews.length) {
            const empty = document.createElement('p');
            empty.className = 'empty-state';
            empty.textContent = 'No customer reviews yet.';
            reviewList.append(empty);
        } else {
            reviews.forEach((review) => reviewList.append(createReviewCard(review)));
        }
        setStatus(dashboardStatus, '');
    } catch (error) {
        console.error('Unable to load review inbox.', error);
        setStatus(dashboardStatus, firebaseErrorMessage(error), true);
    }
}

async function updateReviewStatus(reviewId, status) {
    const buttons = reviewList.querySelectorAll(`[data-review-id="${CSS.escape(reviewId)}"]`);
    buttons.forEach((button) => { button.disabled = true; });
    try {
        await firestoreApi.updateDoc(firestoreApi.doc(db, 'reviews', reviewId), { status });
        await loadReviews();
    } catch (error) {
        console.error('Unable to update review status.', error);
        setStatus(dashboardStatus, firebaseErrorMessage(error), true);
        buttons.forEach((button) => { button.disabled = false; });
    }
}

async function init() {
    try {
        await loadFirebase();
    } catch (error) {
        setStatus(loginStatus, error.message, true);
        loginForm.querySelector('button').disabled = true;
        return;
    }

    authApi.onAuthStateChanged(auth, async (user) => {
        showDashboard(Boolean(user));
        if (user) await loadReviews();
    });

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!loginForm.checkValidity()) {
            loginForm.reportValidity();
            return;
        }
        const button = loginForm.querySelector('button');
        button.disabled = true;
        setStatus(loginStatus, 'Signing in…');
        try {
            await authApi.signInWithEmailAndPassword(auth, qs('#adminEmail').value.trim(), qs('#adminPassword').value);
            loginForm.reset();
            setStatus(loginStatus, '');
        } catch (error) {
            setStatus(loginStatus, firebaseErrorMessage(error), true);
        } finally {
            button.disabled = false;
        }
    });

    signOutButton.addEventListener('click', () => authApi.signOut(auth));
    refreshButton.addEventListener('click', loadReviews);
    reviewList.addEventListener('click', (event) => {
        const button = event.target.closest('[data-review-id]');
        if (button) updateReviewStatus(button.dataset.reviewId, button.dataset.nextStatus);
    });
}

init();
