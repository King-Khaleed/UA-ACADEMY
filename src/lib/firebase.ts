import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, createUserWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "ua-academy-2pcty",
  "appId": "1:400620915731:web:4cef379ab8c04eca4303e6",
  "storageBucket": "ua-academy-2pcty.firebasestorage.app",
  "apiKey": "AIzaSyAX6rP3eFlCgxc4GDYUZHGn2o55vHuqdaQ",
  "authDomain": "ua-academy-2pcty.firebaseapp.com",
  "messagingSenderId": "400620915731"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

// To simplify imports, we are exporting the auth methods we use
export { db, storage, auth, signInWithEmailAndPassword, onAuthStateChanged, createUserWithEmailAndPassword };
