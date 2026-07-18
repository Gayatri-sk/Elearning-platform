import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Routes,Route, useParams } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Courses from './pages/Courses'
import CourseDetail from './components/CourseDetail'
const App = () => {
  let [theme, seTheme]=useState(true)
  return (
    <>
    <Navbar theme={theme} seTheme={seTheme} />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/about' element={<About />}></Route>
      <Route path='/contact' element={<Contact />}></Route>
      <Route path='/courses' element={<Courses />}></Route>
      <Route path='/courses/:id' element={<CourseDetail />}></Route>
    </Routes>
    <Footer theme={theme} seTheme={seTheme} />
    </>
  )
}

export default App