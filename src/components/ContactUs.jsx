import React from 'react';
import Title from './Title';
import assets from '../assets/assets';
import { motion } from "motion/react";

const ContactUs = () => {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id='contact-us' 
      className='relative px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 flex flex-col items-center gap-7 text-gray-700 dark:text-white'
    >
        <Title title = "Reach out to us" desc = "Ready to grow your brand? Let’s connect and build something exceptional together."/>
        <motion.form 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full' action="">
           <div>
                <p className='mb-2 text-sm font-medium'>Your name</p>
                <div className='flex border border-gray-300 dark:border-gray-600 rounded-lg pl-3'>
                  <img src={assets.person_icon} alt="" />
                  <input type="text" placeholder='Enter your name' className='w-full text-sm outline-none p-3' required/>
                </div>
           </div>
            <div>
                <p className='mb-2 text-sm font-medium'>Your email</p>
                <div className='flex border border-gray-300 dark:border-gray-600 rounded-lg pl-3'>
                  <img src={assets.email_icon} alt="" />
                  <input type="email" placeholder='Enter your email' className='w-full text-sm outline-none p-3' required/>
                </div>
            </div>
            <div className='sm:col-span-2'>
                <p className='mb-2 text-sm font-medium'>Your message</p>
                <textarea rows={8} placeholder='Enter your message' className='w-full text-sm outline-none p-3 border border-gray-300 dark:border-gray-600 rounded-lg' required />
            </div>
            <button type="submit" className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'>
              Submit <img src={assets.arrow_icon} alt="" />
            </button>
        </motion.form>
    </motion.div>
  )
}

export default ContactUs