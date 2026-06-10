import React from 'react'
import Navbar from './components/Navbar'
import {Routes,Route} from 'react-router-dom';
import Contact from './components/Contact';
import About from './components/About';
import Forecast from './components/Forecast'
import Notfound from './components/Notfound'
import Home from './components/Home';
const App = () => {
  return (
    <>
      <Routes>
        <Route path='*' element={<Notfound />}/>
        <Route path="/" element={<Home />} />
        <Route path="/forecast" element={<Forecast />} />
        <Route path="/About" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
