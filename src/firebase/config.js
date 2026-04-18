import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


// Paste your specific config object below
const firebaseConfig = {
   apiKey: "AIzaSyDKzyQ7NwsusBzgOKW-Hw6Yi4Qek_L5HLY",
  authDomain: "helphub-99f9f.firebaseapp.com",
  projectId: "helphub-99f9f",
  storageBucket: "helphub-99f9f.firebasestorage.app",
  messagingSenderId: "396703412993",
  appId: "1:396703412993:web:6f2afcd665bc6b48a6e100",
  measurementId: "G-2ZE289QY0D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Export the services so you can use them in your pages
export const db = getFirestore(app);
export const auth = getAuth(app);