import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAcPdgm59ozSNd3eyEWTOeRd56yegQA7uw",
  authDomain: "ai-360-288aa.firebaseapp.com",
  projectId: "ai-360-288aa",
  storageBucket: "ai-360-288aa.firebasestorage.app",
  messagingSenderId: "980932618415",
  appId: "1:980932618415:web:0fd433b5b688c0941b0c5a",
  measurementId: "G-FS4HEK9SRE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
});
