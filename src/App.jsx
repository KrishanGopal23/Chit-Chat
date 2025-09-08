import LoginPage from "./LoginPage"
import React, { useState } from 'react'
import Wrapper from "./Wrapper"
import ChatPage from "./ChatPage"
import HomePage from "./HomePage"
import { auth } from "./firebaseConfigs"


function App() {


  const [isLogin, setIsLogin] = useState(false)
  const [roomId, setRoomId] = useState("")
  const [user, setUser] = useState({})

  



  console.log(isLogin)
  console.log(roomId)

  
  return (
    <Wrapper isLogin = {isLogin} setIsLogin= {setIsLogin} setRoomId={setRoomId} user = {user}>
      {
        roomId ?
        <ChatPage roomId = {roomId} user = {user}/>:
        isLogin ?
        <HomePage  setRoomId={setRoomId}/>:
        <LoginPage setIsLogin= {setIsLogin} setUser = {setUser}/>
      }
    </Wrapper>
  )
}

export default App