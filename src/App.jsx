import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";

import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import Header from './components/Header';
import Shop from './pages/Shop';
import Form1 from './pages/Form1';
import Form2 from './pages/Form2';
import Icons from './pages/Icons';
import HomeWork from './pages/HomeWork';
import { Tooltip } from 'react-tooltip'

import { ToastContainer } from 'react-toastify';
import 'react-tooltip/dist/react-tooltip.css';
function App() {
  

  return (
    <BrowserRouter>
      {/* header */}
      <ToastContainer  theme='colored'/>
 <Tooltip id="my-tooltip" />
       <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/form1" element={<Form1 />} />
        <Route path="/form2" element={<Form2 />} />
        <Route path="/icons" element={<Icons />} />
        <Route path="/homeWork" element={<HomeWork />} />

        <Route path="*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
