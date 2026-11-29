// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBZf_wYBRbZL_1k0gobSGxaRXf5EnesR00",
  authDomain: "perllilo.firebaseapp.com",
  projectId: "perllilo",
  storageBucket: "perllilo.firebasestorage.app",
  messagingSenderId: "478807567023",
  appId: "1:478807567023:web:9fa3c1b79c6ef9260e825a",
  measurementId: "G-18V27Z8LKN"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Initialiser Google Analytics (uniquement côté client / navigateur)
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

// Exporter les instances pour vos autres fichiers
export { app, analytics };
