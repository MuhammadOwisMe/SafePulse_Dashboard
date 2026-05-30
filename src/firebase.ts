// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAfsOuaUBOZvtK7WqW6Ce6lGnJHwjDyVZo",
    authDomain: "safepulsedb-52c0d.firebaseapp.com",
    projectId: "safepulsedb-52c0d",
    storageBucket: "safepulsedb-52c0d.firebasestorage.app",
    messagingSenderId: "85931283455",
    appId: "1:85931283455:web:da2fb2750a0fe81af88dca",
    measurementId: "G-TX4ZE57SL5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);