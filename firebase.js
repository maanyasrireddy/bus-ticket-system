import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQ5nlyw3QwPfZnB-Uk-kSpMkmkD57PQHI",
  authDomain: "busticketbooking-476e8.firebaseapp.com",
  projectId: "busticketbooking-476e8",
  storageBucket: "busticketbooking-476e8.firebasestorage.app",
  messagingSenderId: "286542746376",
  appId: "1:286542746376:web:6f28aeb989e80d1b3352bd"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);