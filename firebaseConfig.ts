import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import { Auth, getAuth, getReactNativePersistence } from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAzDoW1qfvCgCEuuydy7UcAhcgnEn1J6RA",
  authDomain: "denisse-incident.firebaseapp.com",
  projectId: "denisse-incident",
  storageBucket: "denisse-incident.firebasestorage.app",
  messagingSenderId: "631700955688",
  appId: "1:631700955688:web:b68ad74cf931104f318b1d",
  measurementId: "G-EQWG89MWZ8",
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth: Auth;
try {
  auth = initializeApp(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

const db: Firestore = getFirestore(app);

export { app, auth, db };

