// Import Firebase
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDocs,
  onSnapshot,
  deleteDoc
} from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDSbhcL_uemx5JVi4iexRrVxrd_qdyzK88",
    authDomain: "calendar-399c5.firebaseapp.com",
    projectId: "calendar-399c5",
    storageBucket: "calendar-399c5.firebasestorage.app",
    messagingSenderId: "1048511214394",
    appId: "1:1048511214394:web:e26f59f429612fa4635603"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db, collection, doc, addDoc, getDocs, onSnapshot, deleteDoc};