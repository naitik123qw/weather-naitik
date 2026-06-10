import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from 'react';
const Contact = () => {
  useEffect(() => {
    toast.success("Welcome to Contact Page!")
  }, [])
  
  return (
    <>
      <Navbar  cont/>
      <ToastContainer />
      <p className='flex flex-col text-2xl items-center justify-center border w-70 ml-100'>
        Contact Us

📍 Address:
123 Business Street, New Delhi, India

📧 Email:
support@example.com

📞 Phone:
+91 XXXXXXXXXX

🕒 Working Hours:
Monday - Friday: 9:00 AM - 6:00 PM

🌐 Website:
<a href='https://naitik-yadav.netlify.app/' className='text-blue-500'>My Portfolio</a>

📱 Social Media:
Instagram: <a href='https://www.instagram.com/naitik_yadav670/' className='text-blue-500'>Instagram page</a>
github: <a href='https://github.com/naitik123qw' className='text-blue-500'>Github Profile</a>
LinkedIn: <a href='https://www.linkedin.com/in/naitik-yadav-494396298/' className='text-blue-500'>LinkedIn Page</a>
      </p>
      <Footer />
    </>
  )
}

export default Contact
