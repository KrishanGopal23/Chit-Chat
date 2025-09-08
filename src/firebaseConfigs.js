import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAUn3QJKBJatP9ZmLhoCAKBrHcoAbeR7ZM",
  authDomain: "fir-project-7ee58.firebaseapp.com",
  projectId: "fir-project-7ee58",
  storageBucket: "fir-project-7ee58.firebasestorage.app",
  messagingSenderId: "29956621082",
  appId: "1:29956621082:web:67418666d4c1f332b4e2a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
