import React from 'react';
import BannerImage1 from './vector1.png'


const Banner = ({inProgressCount, resolvedCount}) => {
   return (

    <div>
         <div className='container flex flex-col gap-5 md:flex-row justify-between text-center'>
            <div className=''>
             <div className=' p-10  md:p-0 rounded-lg flex items-center justify-between' style={{ background: 'linear-gradient(135deg, #422AD5, #7F5BFF)'}}>

                <img src={BannerImage1} alt="" className='hidden md:block' />
                <div className='text-white'>
                    <h1 className='text-xl'>In-Progress</h1>
                <h1 className='text-3xl font-semibold'>{inProgressCount}</h1>
                </div>
                <img style={{ transform: "scaleX(-1)" }} src={BannerImage1} className='hidden md:block' alt="" />
             </div>
            </div>
         <div>
             <div className='p-10  md:p-0 rounded-lg flex items-center justify-between' style={{ background: 'linear-gradient(135deg, #32D74B, #059669)'}}>

                <img src={BannerImage1} className='hidden md:block' alt="" />
                <div className='text-white'>
                    <h1 className='text-xl'>Resolve</h1>
                <h1 className='text-3xl font-semibold'>{resolvedCount}</h1>
                </div>
                <img className='hidden md:block' style={{ transform: "scaleX(-1)" }} src={BannerImage1} alt="" />
             </div>
            </div>
         </div>
    </div>
        
    );
};



export default Banner;