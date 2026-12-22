import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './home'
import ServicesSection from "./components/ServicesSection";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IntroLoader from './IntroLoader';
import CustomCursor from './CustomCursor';
function App() {

  return (
    <BrowserRouter>
      <IntroLoader />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/test' element={<ServicesSection />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  )
}

export default App
