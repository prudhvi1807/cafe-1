import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyDM7gWPWq7wYW6moHHKb9HzAgVNuUHjkJo",
    authDomain: "thrivexsaas.firebaseapp.com",
    projectId: "thrivexsaas",
    storageBucket: "thrivexsaas.firebasestorage.app",
    messagingSenderId: "1042119254255",
    appId: "1:1042119254255:web:801bada6170e6bfc41fb1a",
    measurementId: "G-ZKEG2GJRN4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
