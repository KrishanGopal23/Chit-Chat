import React, { useEffect } from 'react'
import { auth, provider } from './firebaseConfigs'
import { signInWithPopup , setPersistence, browserLocalPersistence, onAuthStateChanged} from 'firebase/auth'

const LoginPage = ({setIsLogin,setUser}) => {

  async function handleLogin(){
    await setPersistence(auth, browserLocalPersistence)
    const result = await signInWithPopup(auth,provider)
    console.log(result.user.displayName)
    setUser(result.user)

    setIsLogin(true)
    

  }
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user)
        setIsLogin(true)
      } else {
        setIsLogin(false)
      }
    })
    return () => unsubscribe()
  }, [])
  
  return (
    <div className='h-[calc(100vh*9/11)] bg-gradient-to-b from-gray-500 via-green-600 via-40% flex justify-center items-center flex-col'>
      <button className='bg-gradient-to-l from-blue-500 via-white to-red-500 p-3 px-6 rounded-2xl cursor-pointer' onClick={handleLogin} >Sign-in with Google</button>
    </div>
  )
}

export default LoginPage