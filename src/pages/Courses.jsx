import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from '../components/Card'

  

const Courses = () => {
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
  
     <div className='h-300 w-screen bg-gray-900 grid grid-rows-4 flex gap-2 items-center justify-center '>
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
