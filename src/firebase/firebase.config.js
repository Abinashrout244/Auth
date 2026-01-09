// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCY9AaC_73dMf4fpOWGGf8EilQcrcNyzlU",
  authDomain: "userauth-c1812.firebaseapp.com",
  projectId: "userauth-c1812",
  storageBucket: "userauth-c1812.firebasestorage.app",
  messagingSenderId: "640251785148",
  appId: "1:640251785148:web:a7aa4ec288d724648e45b9",
  measurementId: "G-PXY495LK9F",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
