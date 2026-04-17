import React, { useEffect, useState } from 'react';
import './App.css';
import Header from './Components/Header/Header';
import Signin from './Components/Header/Signin/Signin';
import { auth } from"./Components/Firebase";
import { onAuthStateChanged } from "firebase/auth";
import Chat from './Components/Chat/Chat';

function App() {
    const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);
  return (
    <div className='app'>  
      <Header/>
      <section>
        {user ? <Chat user ={user}/> : <Signin />}
       
      </section>
    </div>
  );
}

export default App;