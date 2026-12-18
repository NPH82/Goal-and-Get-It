var firebaseApp = require("firebase-admin/app");
var firebaseAuth = require("firebase-admin/auth");

// Service account credentials are no longer kept in the repo.
// Set FIREBASE_SERVICE_ACCOUNT to the service account JSON, or set
// GOOGLE_APPLICATION_CREDENTIALS to the path of a key file outside the repo.
var credential;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  credential = firebaseApp.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT));
} else {
  credential = firebaseApp.applicationDefault();
}

var app = firebaseApp.initializeApp({
  credential: credential,
  databaseURL: "https://goal-helper-login.firebaseio.com"
});

module.exports = {
  app: app,
  auth: function() {
    return firebaseAuth.getAuth(app);
  }
};
