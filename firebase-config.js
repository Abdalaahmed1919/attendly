// Firebase core
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

// Config
const firebaseConfig = {
  apiKey: "AIzaSyAM_Uw3aUXrdp3JNVJ_89qA6bqAToiV9gc",
  authDomain: "hadarnyapp.firebaseapp.com",
  projectId: "hadarnyapp",
  storageBucket: "hadarnyapp.firebasestorage.app",
  messagingSenderId: "228409785499",
  appId: "1:228409785499:web:8686f2668047caf60c5a3e",
  measurementId: "G-94W4BKE80L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app); // 👈 لازم عشان نستخدم Firestore في app.js