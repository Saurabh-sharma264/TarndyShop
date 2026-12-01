import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Component/Navbar'
import HomePage from './Component/Pages/HomePage'
import Footer from './Component/Footer'

export default function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}
