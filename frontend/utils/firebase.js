// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cognix-f15f5.firebaseapp.com",
  projectId: "cognix-f15f5",
  storageBucket: "cognix-f15f5.firebasestorage.app",
  messagingSenderId: "338315580604",
  appId: "1:338315580604:web:ace89f4870fdd39f962cb9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()