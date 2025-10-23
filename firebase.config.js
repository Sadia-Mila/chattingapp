
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyDvuAcrtWBQpTn0-JE9seZtm8E5ghc90WM",
  authDomain: "chatting-app-1f889.firebaseapp.com",
  projectId: "chatting-app-1f889",
  storageBucket: "chatting-app-1f889.firebasestorage.app",
  messagingSenderId: "391147212137",
  appId: "1:391147212137:web:8dec3ae50902b2688481f8",
  measurementId: "G-W0XSSWNZVE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default firebaseConfig