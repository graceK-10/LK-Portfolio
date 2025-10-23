import React from 'react'
import logo from '../assets/images/kuma_logo_remove_uuikcm.png'

const Footer = () => {
    return(
        <>
      <footer className="bg-[#717b61] py-10 text-center items-center flex justify-center px-4">
      <div className="flex flex-col items-center w-full md:w-1/2">
        <img
            src={logo}
            alt= "Kuma Logo"
            className='object-cover md:w-1/3 '
        />
        <div className="w-full h-full">
        <h3 className="text-xl font-semibold text-[#334d39] mb-4">
          Subscribe to Our Newsletter
        </h3>
        <p className="text-[#343434] mb-4">
          Stay updated on wellness, science, and community stories.
        </p>
        <form className="flex flex-col sm:flex-row justify-center gap-3 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg p-2 w-full sm:w-2/3"
          />
          <button className="bg-[#8ba88f] hover:bg-[#7b977f] text-white px-6 py-2 rounded-lg">
            Subscribe
          </button>
        </form>
        <p className="text-[#343434] text-sm mt-6">© 2025 Kuma Living. All rights reserved.</p>
        </div>
        </div>
      </footer>
      </>
    )
}

export default Footer