import React, { useRef } from 'react'

const HomePage = ({setRoomId}) => {

  const roomRef = useRef()


  function HandleRoomId(e){
    e.preventDefault();
    setRoomId(roomRef.current.value);
  }

  return (
    <div className='h-[calc(100vh*9/11)] bg-gradient-to-b from-gray-500 via-green-600 via-40% flex justify-center items-center flex-col gap-5'>
      <h1 className='text-2xl font-bold'>Enter Room Id:</h1>
      <form 
      onSubmit={HandleRoomId} 
      className='flex flex-col justify-center items-center gap-4'>

        <input 
          type="text" 
          className='border-2 border-black rounded-2xl p-2 px-4 ' 
          placeholder='Room ID....'
          ref={roomRef}
        />

        <button 
        type='submit' 
        className='bg-gradient-to-br via-[#5b7ed0]   to-green-400 p-2 px-4 rounded-xl border-[0.15rem]  border-white cursor-pointer'>Enter Into Room</button>
      </form>
    </div>
  )
}

export default HomePage