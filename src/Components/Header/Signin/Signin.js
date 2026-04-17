import React from "react";
import Google from '../../../Assets/google.png';
import './Signin.css';

import { auth } from "../../Firebase"; // adjust path if needed
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const Signin = () => {

  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();

    try {
      await signInWithPopup(auth, provider);
      console.log("Signed in successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <p>Sign in to start Chat...!!!</p>

      <button className="sign-in-button" onClick={handleSignIn}>
        <img src={Google} alt="google" />
        <span>Sign in with Google</span>
      </button>
    </div>
  );
};

export default Signin;