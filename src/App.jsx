// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import HeroSection from './components/HeroSection'
import AboutUsSection from './components/AboutUsSection'
import EditorsPickSection from './components/EditorsPickSection'
import ChroniclesSection from './components/ChroniclesSection'
import LatestNewsSection from './components/LatestNewsSection'
import VoicesSection from './components/VoicesSection'
// import './App.css'

function App() {
  return (
    <>
      <div className = "style = height:900px">
      <HeroSection />
        <AboutUsSection/>   
        <EditorsPickSection/>
        <ChroniclesSection/>
        <LatestNewsSection/>
        <VoicesSection/>
      </div>    
      
    </>
  )
}

export default App
