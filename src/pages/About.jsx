import React from 'react'

const About = (props) => {
  return (
    <>
    <div className={`h-200 w-screen'${ props.theme ? " bg-amber-50 text-black border-b-black " : " bg-gray-700 text-white border-amber-50 "}`}>
      <div>
        <h1 className='flex justify-center items-center  rounded-2xl text-4xl font-bold h-30 w-60 ml-160 p-5'>About <span className='text-blue-400 '>Us</span> </h1>
      </div>
      <div className='flex'>
        <div className='flex flex-col border-3 rounded-2xl h-60 w-100 ml-60 mt-20 p-5 g-7'>
          <h1 className='text-3xl font-bold'>Mr.Nikhil Shende sir</h1>
          <h2 className='font-bold'>Android Developer</h2>
          <p>An Android developer is a software engineer who designs, builds, and maintains mobile applications for devices running the Android operating system.</p>
          <div className='flex'>
            <img src='https://cdn-icons-png.flaticon.com/128/5070/5070407.png' className='h-10 w-10 m-5'></img>
            <p className='h-10 w-10 m-5'>9956454545</p>
          </div>
          
        </div>
        <div className='flex flex-col border-3 rounded-2xl h-60 w-100 ml-40 mt-20 p-5'>
          <h1 className='text-3xl font-bold'>Mr.Dhananjay Shinde sir</h1>
          <h2 className='font-bold'>Mern Developer</h2>
          <p>A MERN stack developer is a engineer who specializes in building dynamic web applications using a unified, JavaScript-based technology stack</p>
           <div className='flex'>
            <img src='https://cdn-icons-png.flaticon.com/128/5070/5070407.png' className='h-10 w-10 m-5'></img>
            <p className='h-10 w-10 m-5'>9756454545</p>
          </div>
        </div>
      </div>
      <div className='flex'>
        <div className='flex flex-col border-3  rounded-2xl h-60 w-100 ml-60 mt-20 p-5'>
          <h1 className='text-3xl font-bold'>Mr.Anirudh Raut sir</h1>
          <h2 className='font-bold'>Full Stack Developer</h2>
          <p>A Full Stack Developer is a versatile software engineer who can build and maintain both the frontend (user-facing) and backend (server-side and database) components of a web application.</p>
           <div className='flex'>
            <img src='https://cdn-icons-png.flaticon.com/128/5070/5070407.png' className='h-10 w-10 m-5'></img>
            <p className='h-10 w-10 m-5'>9456454645</p>
          </div>
        </div>
        <div className='flex flex-col border-3  rounded-2xl h-60 w-100 ml-40 mt-20 p-5'>
          <h1 className='text-3xl font-bold'>Mr.Naman Bharskar sir</h1>
          <h2>Flutter Developer</h2>
          <p className='font-bold'>A Flutter developer is a software engineer who specializes in building cross-platform applications using Google’s open-source Flutter framework.</p>
           <div className='flex'>
            <img src='https://cdn-icons-png.flaticon.com/128/5070/5070407.png' className='h-10 w-10 m-5'></img>
            <p className='h-10 w-10 m-5'>9956457545</p>
          </div>
        </div>
      </div>
    </div>
      
        
      
    </>
  )
}

export default About
