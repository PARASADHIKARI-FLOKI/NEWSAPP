import React from 'react'
import Navbar from './components/Navbar'
import  {Routes, Route } from 'react-router-dom'
import News from './components/News'


const App = () => {
  return (
    <div>
      <Navbar />
      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes> */}
      <News />
    </div>
  )
}

export default App