import React from 'react';
import Title from './Title';
import assets from '../assets/assets';


const OurWork = () => {
    const workData = [
        {
            title: "Mobile app marketing",
            desc:"We turn bold ideas into powerful digital solutions that connect...",
            image: assets.work_mobile_app,
        },
        {
            title: "Dashboard management",
            desc:"We turn bold ideas into powerful digital solutions that connect...",
            image: assets.work_dashboard_management,
        },
        {
            title: "Fitness app promotion",
            desc:"We turn bold ideas into powerful digital solutions that connect...",
            image: assets.work_fitness_app,
        }

    ];

  return (
    <div id='our-work' className='px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 flex flex-col items-center gap-7 text-gray-700 dark:text-white' >
        <Title title = "Our latest work" desc= "Browse our portfolio of innovative digital projects that showcase creativity, performance, and results." />
    </div>
  )
}

export default OurWork