import React, { useEffect, useRef, useState } from 'react'
import { GrNext } from "react-icons/gr";
import { IoIosArrowBack } from "react-icons/io";
import Chanle from './Chanle';

const Motivate = () => {
  const [autoscroll, setautoscroll] = useState(0)
  const first = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      if (first.current) {
        const maxscrol = first.current.scrollWidth - first.current.clientWidth;
        const scrol = first.current.scrollLeft + 1;
        if (scrol >= maxscrol) {
          first.current.scrollLeft = 0;
          setautoscroll(0)
        } else {
          first.current.scrollLeft = scrol
          setautoscroll(scrol)
        }
      }
    }, 30); // 300ms ki jagah 30ms se smooth scrolling hoti hai

    // Correct cleanup inside useEffect
    return () => clearInterval(timer);
  }, [])

  const motivationalChannels = [
    {
      name: "Qasim Ali Shah",
      country: "Pakistan",
      language: "Urdu/English",
      channelLink: "https://www.youtube.com/@QasimAliShahOfficial",
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-xfVolUJKQ3kZdE5LbSbojhRw1KZ3V38NkO9VebUUdQ&s=10'
    },
    {
      name: "Javed Chaudhry",
      country: "Pakistan",
      language: "Urdu/English",
      channelLink: "https://www.youtube.com/@MindChangerOfficial",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRjgToPQRQpqLERDLXhNhLcgL7bqbFjq12IAnF7WIUbQ&s=10"
    },
    {
      name: "Sheikh Atif Ahmed",
      country: "Pakistan",
      language: "Urdu/English",
      channelLink: "https://www.youtube.com/@AtifAhmadOfficial",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsICuCE0Npt-Ip9S_zLjM6EQIL9AkJLb1oIaRus4hMIQ&s=10"
    },
    {
      name: "Kashif Mughal",
      country: "Pakistan",
      language: "English",
      channelLink: "https://www.youtube.com/@inspiringkashif",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd_86UyFgeORhlXWfstDQTCpdviXyeAvEn70WBPHHfYg&s=10"
    },
    {
      name: "Muniba Mazari",
      country: "Pakistan",
      language: "English",
      channelLink: "https://www.youtube.com/@MunibaMazariOfficial",
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz375I0LT_9LJ7BnX12_ja3kkM6wo8_kqimyi6KMd0FA&s=10'
    },
    {
      name: "Tony Robbins",
      country: "USA",
      language: "English",
      channelLink: "https://www.youtube.com/@TonyRobbins",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_bniP_z5uU5-bIDWUBTd9CO_wJyHsBxaJAh5zhCipcg&s"
    },
    {
      name: "Mel Robbins",
      country: "USA",
      language: "English",
      channelLink: "https://www.youtube.com/@MelRobbins",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Xp8bEg7pDR2a2N4eNTWb6Tnl_zUQ82MLG9QQYrMaVQ&s=10"
    },
    {
      name: "Les Brown",
      country: "USA",
      language: "English",
      channelLink: "https://www.youtube.com/@lesbrown_official",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9-eidaY7TJGlf2Q8QsLk6Ut-CnUz3gukctHkI8t1CNw&s=10"
    },
    {
      name: "Eric Thomas",
      country: "USA",
      language: "English",
      channelLink: "https://www.youtube.com/@etinspires",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWJs3B1uJEbmUGV0yqrLuQzic4mnvL2x9LEA0ZlD50sQ&s=10"
    },
    {
      name: "Jay Shetty",
      country: "UK/USA",
      language: "English",
      channelLink: "https://www.youtube.com/@JayShetty",
      img: "https://i.natgeofe.com/n/7d1a5a2f-6bfe-46fd-8efa-81b3bdbb2c4f/jay-shetty-monk.jpg"
    },
    {
      name: "Simon Sinek",
      country: "UK/USA",
      language: "English",
      channelLink: "https://www.youtube.com/@simonsinek",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJGrDPre7SNqnUD6RNZ0WqVqEfiidWEaMwBd1vcVCxmEdRiJa-ZfOEXzKgLrMXf5bnaDVJCOpbg0eiCK8Iu5lMXYZNj06dcg6OsXWVQNxF2w&s=10"
    },
  ];

  return (
    <div className='bg-zinc-800 min-h-screen w-screen relative text-white'>
      <div>
        <img className='h-120 w-full object-cover' src="main.jpg" alt="Main" />
        <div className='mt-15'>
          <h1 className='inset-0 w-150 text-4xl font-bold flex p-10 mt-10 absolute'>
            The Power of Daily Self-Education | Muniba Mazari Motivational Speech
          </h1>
          <p className='inset-0 absolute w-100 mt-55 ml-8'>
            Muniba Mazari is a Pakistani artist, motivational speaker, and UN Women Goodwill Ambassador
          </p>
          <a 
            className='absolute inset-0 mt-70 mr-20 ml-10 font-bold hover:scale-105 transition transform-200 hover:shadow-sm hover:shadow-red-600 bg-red-600 rounded w-40 h-7 flex justify-center items-center tracking-tighter py-2 px-4' 
            target='_blank' 
            rel='noreferrer'
            href="https://www.youtube.com/@MindsetMasteryStudio-1.3M"
          >
            Watch her videos
          </a>
        </div>
      </div>

      <div className='flex justify-center text-4xl font-bold p-4 '>
        <h1 className='shadow-2xs shadow-zinc-950'>Motivation Channels</h1>
      </div>

      <div ref={first} className='flex overflow-x-auto gap-10 py-2 mt-10 p w-full bg-zinc-900 scrollbar-hide'>
        {motivationalChannels.map((item, index) => {
          return (
            <div key={index}>
              <a href={item.channelLink} target='_blank' rel='noreferrer'>
                <div className='flex flex-col items-center w-24'>
                  <img className='w-25 h-25 aspect-square object-cover rounded-full' src={item.img} alt={item.name} />
                  <p className='text-center font-semibold text-base mt-2'>{item.name}</p>
                </div>
              </a>
            </div>
          )
        })}
      </div>
      <Chanle />
    </div>
  )
}

export default Motivate