import React, { useState,useRef } from 'react';
import "./Chat.css";
import Send from '../../Assets/sent.png';
import Message from "./Message"

import { db } from "../../Components/Firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  limit
} from "firebase/firestore";

import { useCollectionData } from "react-firebase-hooks/firestore";

const Chat = ({ user }) => {

  const [message, setMessage] = useState("");
  const dummy = useRef()

  // ✅ Firestore collection
  const messagesRef = collection(db, "messages");
  
  const q = query(
    messagesRef,
    orderBy("createdAt"),
    limit(25)
  );

 
  const [messages] = useCollectionData(q, { idField: "id" });

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || !user) return;

    const { uid, photoURL } = user;

    await addDoc(messagesRef, {
      text: message,
      createdAt: serverTimestamp(),
      uid,
      photoURL
    });

    setMessage("");
    dummy.current.scrollIntoView({behavior:"smooth"})
  };

  return (
    <>
      <div className='chat-window'>
        {messages && messages.map((msg) => (
          <Message key={msg.id}message={msg} user={user}/>
        ))}
        <span ref={dummy}></span>
      </div>

      <form onSubmit={sendMessage}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Type here'
        />

        <button>
          <img src={Send} alt='send' />
        </button>
      </form>
    </>
  );
};

export default Chat;