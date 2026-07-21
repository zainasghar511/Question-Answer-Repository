import React from 'react'

import { Routes, Route, Link } from 'react-router-dom'

import Navabar from './All stuff/Navabar'
import Motivate from './All stuff/Motivate'
import About from './All stuff/About'
import Videos from './All stuff/Videos'
import Books from './All stuff/Books'
import Why from './All stuff/Why'
import Speeches from './All stuff/Speeches'
import Blog from './All stuff/Blog'
import Chanle from './All stuff/Chanle'

const App = () => {
  return (
    <div>
 <Navabar/>
  
   <Routes>
    <Route path="/"  element={<Motivate/>}/>
    <Route path='/about' element={<About/>}/>
     <Route path='/videos' element={<Videos/>}/>
      <Route path='/books' element={<Books/>}/>
       <Route path='/why' element={<Why/>}/>
        <Route path='/speech' element={<Speeches/>}/>
         <Route path='/blog' element={<Blog/>}/>
         <Route path="/" element={<Chanle />} />
   </Routes>

    </div>
  )
}

export default App