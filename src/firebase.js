// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAPOl0RvlXG459lJwkuv3RKW9-rvI9KJGs",
  authDomain: "netflix-clone-fee68.firebaseapp.com",
  projectId: "netflix-clone-fee68",
  storageBucket: "netflix-clone-fee68.firebasestorage.app",
  messagingSenderId: "997509486520",
  appId: "1:997509486520:web:b99f0309e5a03b34d9214d",
  measurementId: "G-QCGXQWW68J",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// initialize firebase using auth package
const auth = getAuth(app);
// firestore package  for the database
const db = getFirestore(app);

// User Sign Up
const signup = async (name, email, password) => {
  try {
    // this help to initialize the user using password int the db
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = response.user; // user detials store in user property

    // adddoc help to create collection in the fire database
    await addDoc(
      collection(db, "user", {
        // initialize how to store data in DB
        uid: user.uid,
        name,
        authProvider: "local",
        email,
      })
    );
  } catch (err) {
    console.log(err);
    toast.error(err.code.split("/")[1].split("-").join(" "));
  }
};

// User Login
const login = async (email, password) => {
  try {
    // this help to authenticate the user
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    console.log(err);
    toast.error(err.code.split("/")[1].split("-").join(" "));
  }
};

// User Logout
const logout = () => {
  signOut(auth);
};

export { auth, db, login, signup, logout };
