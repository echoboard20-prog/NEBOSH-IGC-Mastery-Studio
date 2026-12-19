import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBrNBbNkfx4AQcz1pFvaQ0kJg0M0U5uhy4",
  authDomain: "nebosh-igc-mastery-studio.firebaseapp.com",
  projectId: "nebosh-igc-mastery-studio",
  storageBucket: "nebosh-igc-mastery-studio.firebasestorage.app",
  messagingSenderId: "134974339955",
  appId: "1:134974339955:web:ab9bc832dfee50bfa1e306",
  measurementId: "G-FEMWFK36KR"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export const analyticsPromise = typeof window !== "undefined"
  ? isSupported().then((yes) => (yes ? getAnalytics(app) : null))
  : Promise.resolve(null);
