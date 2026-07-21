import React, { useEffect, useRef, useState } from 'react'
import Motivate from './Motivate'
import { data } from 'react-router-dom'

const Chanle = () => {
const [Scroll, setScroll] = useState(0)
const value = useRef(null)
useEffect(() => {
  const time = setInterval(()=>{
    if(value.current){
        const maxScroll = value.current.scrollWidth - value.current.clientWidth
        const scroll = value.current.scrollLeft +1;
        if(scroll >= maxScroll){
 value.current.scrollLeft =0;
        
        setScroll(0)}
    }else{
        value.current.scrollLeft = scroll;
        setScroll(scroll)
    }
   return () => clearInterval(time)
},300)

 
}, [])
 const scroll = ()=>{
           setInterval(() => {
            setScroll()
           }, 1000);
    }


    const main = [{
        url :"https://youtu.be/yT-rPIBs230?si=jcNfnwG6rqJiehRi",
        text:"Study",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMEBwp4mWamQUf8ybDqJkd3NEmKpnYk0ixlE0RnFhxwZJlF0g7l3H26YM&s=10"
    },{
        url:"https://youtu.be/tbnzAVRZ9Xc?si=7T9A46uAsyYLurw_",
        text:"Business",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8g2imQyU67Xwi1rNsBtS37P9BnZ6N-hMdEHEfW4l-_w&s=10",
    },
    {
        url:"https://youtu.be/eAK14VoY7C0?si=htIEkxDPHI6PY7QT",
        text:"Depression",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMUJbKSsw8ObQhyLaAHTQPNVBXM4RAWHxa8gpup4DUCw&s=10",
    },{
        url:"https://youtu.be/TLKxdTmk-zc?si=WMo8lWsuEWCoMbt2",
      
         img:"https://media.istockphoto.com/id/1463345481/photo/success-inspirational-quote.webp?a=1&b=1&s=612x612&w=0&k=20&c=1ME9GPXOtnv6l1gcPfW0MZHGau9w1mKwD7koXLmiCKs=",

    },{
        url:"https://youtu.be/G5knFtrWaR4?si=iJ1aIGGLTWWQi16M",

        img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxU3gtdVGMWWUouDzZ--FXRZ5hUzhl2ZMf6SlNaNOMyA&s=10'

    },{
        url:"https://youtu.be/vCIu7Ja_TE0?si=O3V94fpSDdrr-xka",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp23YPqhMyyRT_L9xFBFXqdPd_yZfWGJxPRaNUoad8Vw&s=10",
    },
    {
        url:"https://youtu.be/wnHW6o8WMas?si=Lo5Hu3EqIppErZ9O",
        img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR1LOopv2XzynwI7MnwpDnlEvA50zI1S9bPRfL_6V-qg&s=10'
    }
]

  return (
    <div>
          <div className='flex justify-center text-4xl font-bold p-4 mt-10 '>
                <h1 className='shadow-2xs shadow-zinc-950' >Mind Change Speeches</h1>
            </div>
        <div className='flex gap-15 px-2 mt-10'>

{main.map((item, index) => {
    return (
      
        <div className='flex flex-col shrink-0 relative w-70 h-40 overflow-hidden rounded-lg' key={index}>
            <a href={item.url} className="w-full h-full block">
                <img onChange={scroll}  className='w-full h-full cursor-pointer object-cover' src={item.img} alt="" />
                
           
                <div className="absolute inset-0  from-black/70 to-transparent"></div>
                
         
                <p className='absolute bottom-30 left-2 text-2xl font-semibold text-white  z-10'>
                    {item.text}
                </p>
            </a>
        </div>
    )
})}
</div>
    </div>
  )
}

export default Chanle