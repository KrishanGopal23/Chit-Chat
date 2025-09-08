import React from 'react'
import { auth } from './firebaseConfigs'
import { signOut } from 'firebase/auth'

const Wrapper = ({children ,isLogin, setIsLogin, setRoomId, user}) => {

  async function handleLogout(){
    await signOut(auth)
    setIsLogin(false)
    setRoomId("")
    
  }
  
  return (
    <div >
      <nav className='flex justify-center items-center bg-gradient-to-tr from-blue-700 via-red-300 to-gray-300 h-[calc(100vh*1/11)] '>

        {
          isLogin ?
          <div className='flex gap-2'>
            <img src={user.photoURL} alt="" className='h-10 bg-inherit rounded-full m-1'/>
            <h1>{user.displayName}</h1>
          </div>:
          <>
          </>
          
        }

        

        <h1 className='bg-gradient-to-tr h-[calc(100vh*1/11)] w-full p-8 flex justify-center items-center text-3xl font-extrabold  text-[#000000] text-shadow-white text-shadow-lg'>Chit-Chat</h1>

        {
          isLogin ?
          <div className=''>
            <button 
            className=' p-[0.35rem] mr-3 rounded-full bg-red-600 cursor-pointer ' 
            onClick={handleLogout}>Logout
          </button>
          </div>:
          <>
          </>
          
        }
      </nav>

      {children}
    </div>
  )
}

export default Wrapper