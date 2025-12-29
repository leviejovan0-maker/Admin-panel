// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDvza5YUV7e_xaMuY7c8LB5UavC0ikeNvY",
  authDomain: "admil-panel.firebaseapp.com",
  databaseURL: "https://admil-panel-default-rtdb.firebaseio.com",
  projectId: "admil-panel",
  storageBucket: "admil-panel.firebasestorage.app",
  messagingSenderId: "822204913708",
  appId: "1:822204913708:web:185f02e516b983883a5989",
  measurementId: "G-XW8E67W4BF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };