import React from 'react';
import assets from '../assets/assets';



const Footer = ({ theme, setTheme }) => {
  return (
    <div className= "bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40">
      {/* Footer top */}
      <div className="flex max-lg:flex-col justify-between lg:items-center">
        <div >
          <img src={theme === "dark" ? assets.logo_dark : assets.logo} className="w-32 sm:w-44" alt="" />
          <p className="max-w-md">From strategy to execution, we craft digital solutions that move your business forward.</p>
          <ul>
            <li><a href="#hero" className=" hover:text-primary">Home</a></li>
            <li><a href="#services" className=" hover:text-primary">Services</a></li>
            <li><a href="#our-work" className=" hover:text-primary">Our Work</a></li>
            <li><a href="#contact-us" className=" hover:text-primary">Contact Us</a></li>
          </ul>
        </div>
        <div className="flex space-x-4">
        </div>
      </div>
    </div>
  )
}

export default Footer