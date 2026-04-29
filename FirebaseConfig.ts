// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcmF4VFOJW_AkXEERQoVnsYHcwVohDQvc",
  authDomain: "fir-e604d.firebaseapp.com",
  projectId: "fir-e604d",
  storageBucket: "fir-e604d.firebasestorage.app",
  messagingSenderId: "594140088335",
  appId: "1:594140088335:web:a3ab31f3cc8869a946bb7a",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
