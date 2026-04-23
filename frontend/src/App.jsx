import React from 'react'
import Navbar from './components/Navbar/Navbar'
import LoginPopup from './components/LoginPopup/LoginPopup'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/footer/Footer'
import AppDownload from './components/AppDownload/AppDownload'
import { useState } from 'react'

const App = () => {


  const [showLogin,setShowLogin] = useState(false);
  return (
    <>
    {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
     <div className="App">
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/order' element={<PlaceOrder />} />
      </Routes>
    </div>
    <AppDownload />
    <Footer />
    </>
   
  )
}

export default App