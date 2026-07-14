import React from 'react'
import {Link} from 'react-router-dom'


const Navabar = () => {
  return (
    <div className='bg-zinc-800 p-8 text-white flex justify-between '>
       <div className='flex '>
     <Link to='/'>   <h2 className='text-2xl hover:border-b-2 hover:border-red-500
 hover:scale-105 transition transform-200'  >Motivate</h2></Link>
    <img className='h-8 w-8 object-cover ' src="reward (1).png" alt="motivate" />
       </div>
       <div className='flex '>
<Link className='sm:ml-4 ml-2 hover:border-b-2 hover:border-red-500 hover:text-red-300
 hover:scale-105 transition transform-200 tracking-tighter sm:tracking-normal' to='/about' >About</Link>
<Link className='sm:ml-4 ml-2 hover:border-b-2 hover:border-red-500 hover:text-red-300
 hover:scale-105 transition transform-200 tracking-tighter sm:tracking-normal' to='/blog' >Blog</Link>
<Link className='sm:ml-4 ml-2 hover:border-b-2 hover:border-red-500 hover:text-red-300
 hover:scale-105 transition transform-200 tracking-tighter sm:tracking-normal' to='/speech'>Speeches</Link>
<Link className='sm:ml-4 ml-2 hover:border-b-2 hover:border-red-500 hover:text-red-300
 hover:scale-105 transition transform-200 tracking-tighter sm:tracking-normal' to='/videos'>Videos</Link>
<Link className='sm:ml-4 ml-2 hover:border-b-2 hover:border-red-500 hover:text-red-300
 hover:scale-105 transition transform-200 tracking-tighter sm:tracking-normal' to='books'>Books</Link>
       </div>
       <div>
        <Link className='sm:ml-4 ml-2 hover:border-b-2 hover:border-red-500
 hover:scale-105 transition transform-200' to='/why'>Why make</Link>
       </div>
    </div>
  )
}

export default Navabar