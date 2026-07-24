import React from 'react'
import BorderGlow from './BorderGlow';
import { useNavigate } from 'react-router-dom'
import Courses from '../pages/Courses';
import CourseDetail from './CourseDetail';

const Card = (props) => {
  const navigate = useNavigate();
  return (
<>
  <BorderGlow
    edgeSensitivity={30}
    glowColor="40 80 80"
    backgroundColor="#120F17"
    borderRadius={28}
    glowRadius={100}
    glowIntensity={100}
    coneSpread={25}
    animated={false}
    colors={['#c084fc', '#f472b6', '#38bdf8']}
  >
    <div onClick = {() => navigate(`/courses/${props.id}`)} className='text-amber-50 font-bold p-10 h-70 w-250'>
          <img src={props.image} className={"rounded-2xl h-15 w-20"} />
          <p> Tittle : {props.tittle}</p> 
          <p>category : {props.category}</p>
          <p>level : {props.level} </p>
          <p>duration : {props.duration}</p>
          <p>price : {props.price}</p>
          <p>description : {props.description}</p>
          <p>instructor : {props.instructor}</p> 
    </div>
  </BorderGlow>
  
</>
    
  )
}

export default Card
