import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAaTjxNmhTfxPNIQMRJzKcKu3HRf99kpIc",
  authDomain: "nz-camera-h4ck.firebaseapp.com",
  databaseURL: "https://nz-camera-h4ck-default-rtdb.firebaseio.com",
  projectId: "nz-camera-h4ck",
  storageBucket: "nz-camera-h4ck.firebasestorage.app",
  messagingSenderId: "565355170065",
  appId: "1:565355170065:web:022b692396da37325a24b0",
  measurementId: "G-D4EFKLT1DM"
};

const app = initializeApp(firebaseConfig);
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (e) {}

const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db, analytics };
