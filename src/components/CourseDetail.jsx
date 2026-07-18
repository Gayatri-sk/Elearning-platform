import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
const CourseDetail = () => {
    const { id } = useParams()
const [course, setCourse] = useState(null)
const getData = async () => {
const response = await axios.get("https://courses-api-worker.aniruddharautofficial.workers.dev/api/courses")
const allCourses = response.data.data
const found = allCourses.find((c) => c.id == id)
setCourse(found)
}
useEffect(() => {
getData()
}, [id])
if (!course) return <div>Coming Soon</div>
return (
<div className='h-150 w-screen bg-gray-800 text-amber-50 font-extrabold border-8 border-amber-50 flex flex-col gap-7 p-15'>
<h1>Tittle: {course.title}</h1>
<img src={course.image} alt={course.title} className='h-40 w-120 rounded-2xl'/>
<p>Category: {course.category}</p>
<p>Level: {course.level}</p>
<p>Duration: {course.duration}</p>
<p>Price: {course.price}</p>
<p>Instructor: {course.instructor}</p>
<p>Description: {course.description}</p>
</div>
)
}
export default CourseDetail
