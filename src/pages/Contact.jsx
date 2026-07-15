import React, { useState } from 'react'

const Contact = () => {
  let [count, setCount]=useState(0)
  return (
  <div className='h-120 w-screen bg-emerald-400 text-pink-950 flex justify-center items-center gap-8'>
    <button className='flex justify-center items-center border-3 border-pink-950 p-2 rounded-3xl' onClick={() => { setCount(count ++ ) }}> Count  </button>
    <h1>{count}</h1>
  </div>
    
  )
}

export default Contact