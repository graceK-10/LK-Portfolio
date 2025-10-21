import React from 'react'
import HeroSection from '../components/HeroSection'
import AboutUsSection from '../components/AboutUsSection'
import EditorsPickSection from '../components/EditorsPickSection'
import ChroniclesSection from '../components/ChroniclesSection'
import LatestNewsSection from '../components/LatestNewsSection'
import VoicesSection from '../components/VoicesSection'
import Footer from '../components/Footer'

const HomePage = () => {
    return(

        <div className = "style = height:900px">
            <HeroSection />
            <AboutUsSection/>   
            <EditorsPickSection/>
            <ChroniclesSection/>
            <LatestNewsSection/>
            <VoicesSection/>
            <Footer/>
        </div>    
    )
}

export default HomePage