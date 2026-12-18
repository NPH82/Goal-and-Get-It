var admin = require("firebase-admin");

// Service account credentials are no longer kept in the repo.
// Set FIREBASE_SERVICE_ACCOUNT to the service account JSON, or set
// GOOGLE_APPLICATION_CREDENTIALS to the path of a key file outside the repo.
var credential;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  credential = admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT));
} else {
  credential = admin.credential.applicationDefault();
}

admin.initializeApp({
  credential: credential,
  databaseURL: "https://goal-helper-login.firebaseio.com"
});

module.exports = admin;
