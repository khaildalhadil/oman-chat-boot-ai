'use client'

import { streamReader } from "openai-edge-stream";
import { useEffect, useRef, useState } from "react";
import Message from "./Message/Message";
import Loadding from "./Loadding";
import FirstPage from "./FirstPage";
import { IoSend } from "react-icons/io5";


export default function Chat() {

  const [incomingMesssage, setIncomingMessage] = useState("");
  const [messageText, setMessageText] = useState("");
  const [newChatMessages, setNewChatMessages] = useState([]);
  const [allMessage, setAllMessage] = useState([]);
  const [isLoading, seIsLoading] = useState(false);
  const messageRef = useRef()

  async function handelSendMessage(e) {
    
    e.preventDefault();
    
    if (!messageText.length) return;

    setMessageText("")
    seIsLoading(true)


    setAllMessage(prev => {
      const newChatMessage = [...prev, {
      _id: crypto.randomUUID(),
      role: "user",
      content: messageText,
      }]

    return newChatMessage
    })

    setNewChatMessages(prev => {

      const newChatMessage = [...prev, {
        _id: crypto.randomUUID(),
        role: "user",
        content: messageText,
      }]

      return newChatMessage
    })
    try {
      const res = await fetch(`/api/chat`, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({ message: messageText })
      });

      if (!res.body) {
        console.log("no data 🚫🚫");
        return;
      }

      const reader = res.body.getReader();
      let messageFromAi = '';

      await streamReader(reader, async (message) => {
        setIncomingMessage(m => `${m}${message.content}`);
        messageFromAi += message.content;
      });

      addNowIncomingMessage(messageFromAi);

    } catch (err) {
      console.error("Fetch Error:", err);
    }

    seIsLoading(false);
    setIncomingMessage("");


    // const reader = responseData.getReader();
    // let messageFromAi = ''
    // await streamReader(reader, async (message) => {
    //   setIncomingMessage(m => `${m}${message.content}`)
    //   messageFromAi += message.content
    // })
    // addNowIncomingMessage(messageFromAi)
    
    // seIsLoading(false)
    // setIncomingMessage("")
  }

  function addNowIncomingMessage(messageAi) {

    setAllMessage(prev => {
      const newChatMessage = [...prev, {
      _id: crypto.randomUUID(),
      role: "ai",
      content: messageAi,
      }]

    return newChatMessage
    })
  }

  useEffect(()=> {
    if (messageRef.current) {
      messageRef.current.scrollTop = messageRef.current.scrollHeight;
    }
  }, [incomingMesssage, messageText])

  return (
    <div className="z-10 absolute flex flex-col justify-between h-screen bg-white" >

      {allMessage.length == 0 && <FirstPage />}
      <div ref={messageRef} className={` p-3 flex-1 justify-items-end overflow-y-scroll poem`}>
        {allMessage.map((message)=> <Message key={message._id} content={message} />)}
        {isLoading && <Loadding incomingMesssage={incomingMesssage} />}
        
      </div>

      <form onSubmit={handelSendMessage} className="flex flex-col w-screen  ">
        <div className="flex w-screen  border-t border-gray-300 pt-3">
          <textarea 
            value={messageText}
            disabled={isLoading}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={` ${isLoading ?"... يكتب" : "... أكتب الرسالة"} `}
            className={` w-full resize-none text-[#444] ${isLoading? 'cursor-not-allowed': 'cursor-text'} text-end pr-5 pt-2 outline-0 mt-3`} 
          />
          <button disabled={isLoading} className={` bg-[#2a2a2a] text-white rounded-xl mr-4 ${isLoading? 'cursor-not-allowed': 'cursor-pointer'} px-3 my-3 ${!messageText.length ? "cursor-not-allowed bg-[#727171]": ""}`}> <IoSend /> </button>
        </div>
        <p className="text-gray-400 p-2 text-center text-sm">Make by khalid abdullah alhadi 🥳</p>
      </form>

    </div>
  )
}
