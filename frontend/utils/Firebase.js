
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyCeLfvtf1pIZ7nic8_1cgv06Tz8JcrmEqc",
  authDomain: "lmstut-96bc8.firebaseapp.com",
  projectId: "lmstut-96bc8",
  storageBucket: "lmstut-96bc8.firebasestorage.app",
  messagingSenderId: "866501522451",
  appId: "1:866501522451:web:917eac75863e249b1a7be6",
  measurementId: "G-VBSSFWJV01"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const analytics = getAnalytics(app);


export { app, auth, provider, analytics };
