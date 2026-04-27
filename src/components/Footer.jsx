import React from 'react';
import assets from '../assets/assets';
import { motion } from "motion/react";

const Footer = ({ theme}) => {
  return (
    <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8}}
    viewport={{ once: true }}
    className= "bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40">
      {/* Footer top */}
      <div className="flex max-lg:flex-col justify-between lg:items-center gap-10">
        <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
          <img src={theme === "dark" ? assets.logo_dark : assets.logo} className="w-32 sm:w-44" alt="Company logo" />
          <p className="max-w-md">From strategy to execution, we craft digital solutions that move your business forward.</p>
          <ul className="flex gap-8">
            <li><a href="#hero" className=" hover:text-primary">Home</a></li>
            <li><a href="#services" className=" hover:text-primary">Services</a></li>
            <li><a href="#our-work" className=" hover:text-primary">Our Work</a></li>
            <li><a href="#contact-us" className=" hover:text-primary">Contact Us</a></li>
          </ul>
        </motion.div>
        <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-gray-600 dark:text-gray-400">
          <h3 className="font-semibold">Subscribe to our newsletter</h3>
          <p className="text-sm mt-2 mb-6">The latest news, articles, and resources, sent to your inbox weekly.</p>
          <div className="flex gap-2 text-sm">
            <input type="email" placeholder="Enter your email" className=" w-full p-3 text-sm dark:text-gray-200 border border-gray-300 dark:border-gray-500 bg-transparent outline-none  " />
            <button className="bg-primary text-white rounded px-6">Subscribe</button>
          </div>
        </motion.div>
      </div>
      <hr className="my-6 border-gray-300 dark:border-gray-600" />
      {/* Footer bottom */}
      <motion.div 
      initial={{ opacity: 0}}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="flex sm:justify-between items-center flex-wrap gap-4 pb-6 text-sm text-gray-500">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Copyright 2025 © agency.ai - All Right Reserved.
        </p>
        <div className="flex items-center justify-between gap-4">
            <img src={assets.facebook_icon} alt="Social Media Icon" />
            <img src={assets.twitter_icon} alt="Social Media Icon" />
            <img src={assets.instagram_icon} alt="Social Media Icon" />
            <img src={assets.linkedin_icon} alt="Social Media Icon" />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Footer