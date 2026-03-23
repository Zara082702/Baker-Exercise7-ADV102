import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  getReactNativePersistence,
  initializeAuth
} from "firebase/auth";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyC-TQuw_b-9lUixFtTvfhlnfJHwRr56-q0",
  authDomain: "adv102-2ed4a.firebaseapp.com",
  projectId: "adv102-2ed4a",
  storageBucket: "adv102-2ed4a.firebasestorage.app",
  messagingSenderId: "176417193516",
  appId: "1:176417193516:web:3e79f122406f033b2e1b89",
  measurementId: "G-GKY632YZEM"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth;
if (getApps().length > 0) {
    try {
        auth = getAuth(app);
    } catch (e) {
        auth = initializeAuth(app, {
            persistence: Platform.OS === 'web' 
              ? browserLocalPersistence 
              : getReactNativePersistence(AsyncStorage),
        });
    }
} else {
    auth = initializeAuth(app, {
        persistence: Platform.OS === 'web' 
          ? browserLocalPersistence 
          : getReactNativePersistence(AsyncStorage),
    });
}

export { auth };

