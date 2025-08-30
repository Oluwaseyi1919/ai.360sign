import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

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
const provider = new GoogleAuthProvider();

document.getElementById("signupBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
});

document.getElementById("googleSignup").addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
});
