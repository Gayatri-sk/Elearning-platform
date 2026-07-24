import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from '../components/Card'

  

const Courses = (props) => {
    let [courses,setCourses] = useState([])

    const getData = async () => {
        const response = await axios.get("https://courses-api-worker.aniruddharautofficial.workers.dev/api/courses");
        setCourses(response.data.data)
      }

      useEffect(() => {
        getData()
      },[])

  return (
    <>
     <div className={`h-390 w-screen grid grid-rows-4 flex gap-4 items-center justify-center ${props.theme ? " bg-amber-50 text-black border-b-black " : " bg-gray-700 text-white border-amber-50 " }`} >
        <h1 className='text-3xl font-bold flex justify-center'> Our<span className='text-blue-500'> Courses</span> </h1>
      {courses.map((courses) => (<Card
                    id= {courses.id}
                    tittle = {courses.title}
                    image = {courses.image}
                    category = {courses.category}
                    level = {courses.level}
                    duration = {courses.duration}
                    price = {courses.price}
                    description = {courses.description}
                    instructor = {courses.instructor} />))}
    </div>
    </>
   
  )
}
export default Courses

