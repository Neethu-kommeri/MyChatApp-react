import React from 'react';
import Logo from '../../Assets/chatapplogo.png';
import Signout from '../../Assets/signout.png';
import "./Header.css";

import { signOut } from "firebase/auth";
import { auth } from "../Firebase"; // adjust if needed

const Header = () => {

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      console.log("User signed out");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header>
      <img src={Logo} alt="logo" className='logo'/>

      <img 
        src={Signout} 
        alt="signout" 
        className='logo' 
        onClick={handleSignOut}
        style={{ cursor: "pointer" }}
      />
    </header>
  );
};

export default Header;