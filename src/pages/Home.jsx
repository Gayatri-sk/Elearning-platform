import React from 'react'
import BorderGlow from '../components/BorderGlow'
import DecayCard from '../components/DecayCard'
const Home = (props) => {
  
  return (
    <>
      <div className={`h-200 w-screen'${ props.theme ? " bg-amber-50 text-black border-b-black " : " bg-gray-700 text-white border-amber-50 "}`}>
            <div className='flex g-10 p-7 '>
              <img className='h-15 w-15 mr-10 mt-6 ' src='https://cdn-icons-png.flaticon.com/128/16847/16847622.png'></img>
              <h1 className='text-7xl font-bold'><span className='text-blue-600'>Mountreach</span> E-learning </h1>
              <button className='bg-blue-700 rounded-2xl text-amber-50 ml-90 h-10 w-30 mt-8' >Get Started</button> 
            </div>
            <div className='flex g-10 p-7'>
              <p className={`h-70 w-150 mr-64 mt-20 p-15 font-bold border-2 ${props.theme ? "border-b-black" : "border-amber-50"} `}>Mountreach is an Indian educational and technical training provider offering professional courses, industrial training, and an exam preparation app called Mountreach Academy. It bridges academic learning and industry demands through practical tech programs and internships.</p>
              <DecayCard>
                <img className='h-50 w-50 rounded-2xl' src='https://cdn.elearningindustry.com/wp-content/uploads/2022/01/shutterstock_1060195475.jpg'></img>
              </DecayCard>
            </div>  
        </div>
      
      
      
    
    </>
    
  )
}
export default Home