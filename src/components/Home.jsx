import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { RiArrowRightFill } from '@remixicon/react'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from 'react';
const Home = () => {
   useEffect(() => {
    toast.success("Welcome to the Weather App! 🌤️");
  }, []);
  return (
    <>
      <Navbar homi/>
      <ToastContainer />
      <img src='https://imgs.search.brave.com/KqKnxCB_dl_NWObJLTXdXhjQEjB2eniClGNth3k2--s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ4/MTY4Nzc4NC92ZWN0/b3IvM2Qtd2VhdGhl/ci1mb3JlY2FzdC1h/cHAtdGVtcGxhdGUt/c2V0LXBsYXN0aWNp/bmUtY2FydG9vbi1z/dHlsZS12ZWN0b3Iu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PXljeVduZU5LX0g3/YlQ5NlVLNVFKRHMz/a21nMk9TY0ptWGI4/QkpNeFhQV289'className='w-full object-cover '></img>
      <button className='mt-20 ml-130 border h-15 w-45 bg-sky-500 rounded-2xl ' onClick={()=>{
        window.location.href = '/forecast'
      }}>Check Whether <RiArrowRightFill /></button>
      <Footer />
    </>
  )
}

export default Home
