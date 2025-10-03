// IMPORTANT: Replace with your Firebase project's configuration
// You can find this in your Firebase project settings.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDYNzA6_wNhsCFHU-D9yBjdtmU-DEyY-gE",
  authDomain: "ai-salesforce-architect.firebaseapp.com",
  projectId: "ai-salesforce-architect",
  storageBucket: "ai-salesforce-architect.firebasestorage.app",
  messagingSenderId: "996377154141",
  appId: "1:996377154141:web:f7e819e0c1c00c23dc33b4",
  measurementId: "G-CGMXK6XM58"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const googleProvider = new GoogleAuthProvider();
