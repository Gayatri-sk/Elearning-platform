import { Link } from 'react-router-dom'
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
const Navbar = (props) => {
  return (
    <>
    <div className={`h-15 w-screen flex justify-center items-center border-4 rounded-2xl gap-4 ${ props.theme ? " bg-amber-50 text-black border-b-black " : " bg-gray-700 text-white border-amber-50 " }`}>
      <Link to='/' className='hover:text-rose-700 flex border-2 border-b-green-400 p-1 rounded-2xl'>Home</Link>
      <Link to='/about' className='hover:text-rose-700 flex border-2 border-b-green-400 p-1 rounded-2xl'>About</Link>
      <Link to='/contact' className='hover:text-rose-700 flex border-2 border-b-green-400 p-1 rounded-2xl'>Contact</Link> 
      <Link to='/courses' className='hover:text-rose-700 flex border-2 border-b-green-400 p-1 rounded-2xl'>Courses</Link> 
      <button className='hover:text-rose-700 flex border-2 border-b-green-400 p-1 rounded-2xl' onClick={() => { props.seTheme(!props.theme) }}> { props.theme ? <CiDark /> : <CiLight /> } </button>
    </div>
    </>
    
  )
}

export default Navbar
