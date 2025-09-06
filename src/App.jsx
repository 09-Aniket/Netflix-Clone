import Home from "./Pages/Home/Home.jsx";
import Login from "./Pages/Login/Login.jsx";
import { Routes, Route, useNavigate } from "react-router-dom";
import Player from "./Pages/Player/Player.jsx";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "./firebase.js";

import React from "react";
import { ToastContainer, toast } from "react-toastify";

export default function App() {
  const navigate = useNavigate();

  // this help to change the auth method
  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("Logged IN");
        navigate("/");
      } else {
        console.log("Logged out");
        navigate("/login");
      }
    });
  }, []);

  return (
    <>
      <ToastContainer theme="dark"/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:id" element={<Player />} />
      </Routes>
    </>
  );
}
