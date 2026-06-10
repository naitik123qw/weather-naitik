import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { useEffect } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const About = () => {
  useEffect(() => {
    toast.success("welcome to About page!")
  }, [])
  
  return (
    <>
      <Navbar abo/>
      <ToastContainer />
      <div className='flex flex-col items-center'>
        <h2 className='font-bold'>Weather App Description</h2>
        <p>A Weather App is a web or mobile application that provides real-time weather information and forecasts for different locations. Users can search for a city to view current weather conditions such as temperature, humidity, wind speed, atmospheric pressure, and weather conditions (sunny, cloudy, rainy, etc.).</p>
        <h2 className='font-bold'>Features</h2>
        <ul>
          <li>🌡️ Current temperature display</li>
          <li>☁️ Weather condition (Clear, Cloudy, Rainy, etc.)</li>
          <li>💧 Humidity information</li>
          <li>🌬️ Wind speed and direction</li>
          <li>📊 Hourly and daily weather forecasts</li>
          <li>📍 Location-based weather detection</li>
          <li>🔍 Search weather by city name</li>
          <li>🌅 Sunrise and sunset timings</li>
          <li>🌙 Day and night weather indicators</li>
        </ul>
        <h2 className='font-bold'>Technologies Used</h2>
        <ul>
          <li>Frontend: React.js, Tailwind CSS</li>
          <li>API: Open-Meteo API, OpenWeatherMap API</li>
          <li>HTTP Requests: Axios</li>
          <li>Icons: React Icons</li>
          <li>Deployment: Netlify or Vercel</li>
        </ul>
        <h2 className='font-bold'>Short description</h2>
        <p>A Weather App helps users stay informed about current and upcoming weather conditions. It provides accurate forecasts, temperature updates, and other weather-related details through an easy-to-use and responsive interface.</p>
      </div>
      <Footer />
    </>
  )
}

export default About
