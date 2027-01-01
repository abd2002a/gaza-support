import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAhU1_0bZUAEYFuEs3s7oKK1pcExfCZESU",
  authDomain: "gaza-support-9e912.firebaseapp.com",
  projectId: "gaza-support-9e912",
  storageBucket: "gaza-support-9e912.firebasestorage.app",
  messagingSenderId: "1094045443186",
  appId: "1:1094045443186:web:e104089c215b481c030eeb"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
