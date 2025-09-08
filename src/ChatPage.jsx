import React, { useEffect, useState, useRef } from 'react'
import { db } from './firebaseConfigs'
import { addDoc, collection, query, onSnapshot, orderBy, serverTimestamp } from 'firebase/firestore'

const ChatPage = ({ roomId, user }) => {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])

  const colRef = collection(db,"col","doc", roomId)
  const messagesEndRef = useRef(null)

  async function handleAdd(e) {
    e.preventDefault()
    if (!message.trim()) return

    await addDoc(colRef, {
      message,
      userName: user.displayName,
      userEmail: user.email,
      photo: user.photoURL,
      createdAt: serverTimestamp()
    })

    setMessage("")
  }

  useEffect(() => {
    const q = query(colRef, orderBy("createdAt", "asc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setMessages(userList)
    })
    return () => unsubscribe()
  }, [roomId])

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  return (
    <div className="h-[calc(100vh*9/11)] bg-gradient-to-b from-gray-500 via-green-600 via-40% flex justify-center items-center flex-col ">
      <div className="flex flex-col border-4 bg-gradient-to-b from-gray-500 via-green-600 via-40%rounded-b-2xl w-full h-[100%] sm:w-[90%] md:w-[70%] lg:w-[60%] rounded-b-2xl">
        
        {/* Header */}
        <h1 className="bg-gray-400 text-lg sm:text-xl md:text-2xl text-white p-[0.15rem] text-center">
          Room Id: {roomId}
        </h1>

        {/* Chat messages */}
        <ul className="flex flex-col flex-1 overflow-auto p-2">
          {messages.map((msg) => (
            <li
              key={msg.id}
              className={
                user.email === msg.userEmail
                  ? "m-[0.15rem] max-w-[80%] bg-white rounded-t-3xl rounded-bl-3xl shadow px-4 text-sm ml-auto"
                  : "m-[0.15rem] max-w-[80%] bg-white rounded-t-3xl rounded-br-3xl shadow px-4 text-sm mr-auto"
              }
            >
              <div className="flex justify-start gap-2 sm:gap-4 items-center text-[0.60rem] font-bold relative">
                <img src={msg.photo} alt="avatar" className="h-6 w-6 rounded-full mt-1" />
                <p className="truncate">{msg.userName}</p>
                
              </div>
              <p className="break-words text-[1rem]">{msg.message}</p>
              <div className="right-2 text-right text-[0.50rem]">
                  {msg.createdAt ? msg.createdAt.toDate().toLocaleTimeString() : "No time"}
                </div>
            </li>
          ))}
          <div ref={messagesEndRef} />
        </ul>

        {/* Chat input */}
        <form onSubmit={handleAdd} className=" rounded-b-2xl flex h-[calc(100vh*1/16)]">
          <input
            type="text"
            className="flex-1 border rounded-l-2xl bg-amber-50 text-base sm:text-lg px-2 sm:px-4"
            placeholder="Chat..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="submit"
            className="bg-gradient-to-br via-[#034fff]   to-green-400 border-2 border-black w-[20%] sm:w-[15%] rounded-r-2xl text-base sm:text-xl text-white"
          >
            Send
          </button>
        </form>

      </div>
    </div>
  )
}

export default ChatPage
