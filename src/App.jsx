import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './home'
import ServicesSection from "./components/ServicesSection";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IntroLoader from './IntroLoader';
function App() {

  return (
    <BrowserRouter>
      <IntroLoader />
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
