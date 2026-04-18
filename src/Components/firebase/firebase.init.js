// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCU1DOPRGU_mNzI20NVf7xkvhdNgIqDfKA",
  authDomain: "coffe-store-35824.firebaseapp.com",
  projectId: "coffe-store-35824",
  storageBucket: "coffe-store-35824.firebasestorage.app",
  messagingSenderId: "338050517054",
  appId: "1:338050517054:web:97c1ffe45de556ca15296f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); 