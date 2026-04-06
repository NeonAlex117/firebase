// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDPkGROrwpUqKeBt6-t03JsTPqZzWW2pGc",
  authDomain: "basefirebase-679a1.firebaseapp.com",
  projectId: "basefirebase-679a1",
  storageBucket: "basefirebase-679a1.firebasestorage.app",
  messagingSenderId: "473772690889",
  appId: "1:473772690889:web:7a25b6daf018de7acb6c18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};