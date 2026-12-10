# Firebase customer reviews

1. Create or open a Firebase project.
2. Add a Web app and copy its Firebase config into `js/config/firebase-config.js`.
3. Create a Firestore Database in production mode.
4. Enable Authentication → Sign-in method → Email/Password.
5. Create an admin user under Authentication → Users and copy its UID.
6. In Firestore, create an `admins` collection with a document ID exactly equal to that UID. Add a simple field such as `role: "moderator"`.
7. Deploy `firebase/firestore.rules` from this project, or paste its contents into Firestore Rules.
8. Open `/admin.html`, sign in with the Firebase admin account, and approve or reject pending reviews.
9. Submit a test review from the website. It appears as `status: "pending"` and is public only after approval.

The public browser client can create pending reviews and read approved reviews only. It cannot edit or delete reviews. Enable Firebase App Check before production launch for stronger abuse protection.
