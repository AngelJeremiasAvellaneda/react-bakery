// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyClVd5abkHxonU9sW_RZIN8byJJY-LHsYY",
  authDomain: "appwebdelicia-9872d.firebaseapp.com",
  projectId: "appwebdelicia-9872d",
  storageBucket: "appwebdelicia-9872d.appspot.com",
  messagingSenderId: "559985090116",
  appId: "1:559985090116:web:fd4a6853856a76f84da611"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app); 
