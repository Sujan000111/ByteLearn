// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth'
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage'
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAx0yxRj-K6H5wIFZ6gLX7n7omrtFYBTPA",
  authDomain: "bytelearn-246e6.firebaseapp.com",
  projectId: "bytelearn-246e6",
  storageBucket: "bytelearn-246e6.firebasestorage.app",
  messagingSenderId: "370390539423",
  appId: "1:370390539423:web:df7bc418f6ec01c0db16aa",
  measurementId: "G-REZY2G9WKR"
};

// Initialize Firebase (analytics is web-only; omit to avoid RN issues)
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);