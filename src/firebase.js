import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, push, onValue, remove, update, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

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
const db = getDatabase(app);
const auth = getAuth(app);

export { db, auth, ref, set, push, onValue, remove, update, get, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut };
