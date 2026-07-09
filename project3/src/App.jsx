import React from 'react'
import Navbar from  './components/Navbar'
import Hero from './components/Hero'
import Main from'./components/Main'
import Swapped from './components/Swapped'
import Card from './components/Card'
import Footer from './components/Footer'
 
const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Main/>
      <Swapped/>
      <Card/>
      <Footer/>
    </div>
  )
}

export default App
