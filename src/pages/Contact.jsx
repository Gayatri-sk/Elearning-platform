import React, { useState } from 'react'
import BorderGlow from '../components/BorderGlow'

const Contact = (props) => {
  let [count, setCount]=useState(0)
  return (
    <>
       <div className={`h-250 w-screen'${ props.theme ? " bg-amber-50 text-black border-b-black " : " bg-gray-700 text-white border-amber-50 "}`}>
          <div className='flex g-0'>
            <h1 className='ml-10 mt-10 text-4xl font-bold'>Contact Your <span className='text-blue-500'>Bright</span> Future </h1>
            <button className='bg-blue-700 rounded-2xl text-amber-50  h-10 w-30 ml-150 mt-10 mr-10'>Help</button>
            <button className='bg-blue-700 rounded-2xl text-amber-50  h-10 w-30 mt-10'>Feedback</button>
          </div>
          <div className='flex '>
            <BorderGlow className='flex flex-col border-2 border-blue-500 h-150 w-170 p-7 ml-10 mt-10 g-10 pl-7 text-amber-50' >
              <form action="" method="" className='flex flex-col border-2 border-blue-500 h-120 w-130 p-7 ml-10 mt-10 g-10 pl-7'>
                      <div>
                          <label for="name">NAME</label>
                          <input type="text" id="name" placeholder="Enter Name" className={`${ props.theme ? " bg-gray-900 text-amber-50 border-amber-50" : " bg-amber-100 text-black border-b-black "} mb-7 ml-10 rounded-2xl p-5`}></input>
                      </div>
                      <div>
                          <label for="email">EMAIL</label>
                          <input type="email" id="email" placeholder="Enter Email" className={`${ props.theme ? " bg-gray-900 text-amber-50 border-amber-50" : " bg-amber-100 text-black border-b-black "}  ml-10 mb-7 rounded-2xl p-5`}></input>
                      </div>
                      <div>
                          <label for="number">PHONE NO.</label>
                          <input type="tel" id="number" placeholder="Enter Phone No" className={`${ props.theme ? " bg-gray-900 text-amber-50 border-amber-50" : " bg-amber-100 text-black border-b-black "}  ml-10 mb-7 rounded-2xl p-5`}></input>
                      </div>
                      <div>
                          <label for="subject">SUBJECT</label>
                          <input type="text" id="subject" placeholder="Enter Subject" className={`${ props.theme ? " bg-gray-900 text-amber-50 border-amber-50" : " bg-amber-100 text-black border-b-black "}  ml-10 mb-7 rounded-2xl p-5`}></input>
                      </div>
                      
                      <div class="bt">
                          <button type="submit" class="ok"className='bg-blue-700 rounded-2xl text-amber-50  h-10 w-30 ml-0'>submit</button>
                      </div>
                </form> 
            </BorderGlow>
               <img src='https://storage.googleapis.com/cdn-website-bolddesk/2026/01/d287592c-contact-us-page.webp' className='h-80 w-90 ml-70 mt-20 rounded-2xl'></img>
           </div>
           <div className='flex justify-center items-center mt-30'>
              <img src="https://cdn-icons-png.flaticon.com/128/6422/6422200.png" alt="Whatsapp" className='h-10 w-10 rounded-r-2xl mr-10'></img>
              <img src="https://cdn-icons-png.flaticon.com/128/6422/6422213.png" alt="Instagram" className='h-10 w-10 rounded-r-2xl mr-10'></img>
              <img src="https://cdn-icons-png.flaticon.com/128/6422/6422199.png" alt="Facebook" className='h-10 w-10 rounded-r-2xl mr-10'></img>
              
           </div>
           <div className='flex ml-165 '>
              <h1 className='font-bold mt-7'>... Share Suggesions ...</h1>
           </div>
         </div>  
    </>
 
    
  )
}
export default Contact