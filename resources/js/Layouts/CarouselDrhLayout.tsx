import React, { useEffect, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn } from 'lucide-react';
import { ChevronDown } from 'lucide-react';

interface SubMenuItem {
  label: string;
  href: string;
  description?: string;
}

interface MenuItem {
  label: string;
  href?: string;
  subItems?: SubMenuItem[];
}
import Carousel from './CarouselLayout';
import useStore from '@/store';
import Marquee from './MarqueeLayout';


const CarouselDrh: React.FC= () => {

    return (
        <div className="bg-white mt-0 py-6">
            
            <div className=' grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-8 '>

                <div className=' col-span-2'>
                    <p className=' text-xl text-gray-700 font-extrabold font-arial mb-2 '>INFOS</p>
                    <hr className='style2 w-10 border-orange-500 rounded-2xl '/>
                    <hr className='style border-gray-900 mb-2 '/>
                    
                    <Carousel/>
                </div>

                <div className=' w-100 '>
                    <div className=' shadow-xl bg-gray-100 flex flex-row items-center justify-center border-t-4 border-b-4 border-[#517fb1] rounded-tl-xl rounded-br-xl '>
                        
                        <div className=' md:w-[18rem] w-100 py-4 '>
                            <figure>
                                <img className="h-[14rem] md:h-[14rem] me-0 md:me-0 W-100  md:w-[18rem]  fill-current " src="photo_ministre.png" alt="Photo du ministre"/>
                                <figcaption className=' text-center text-[16px] font-arial font-medium text-gray-800  mt-2 mb-2 '>Prof. Adama DIAWARA </figcaption>
                            </figure>
                            <div className=' uppercase font-bold text-lg text-center p-2  bg-[#abcbed] '>
                                Ministre de l'enseignement superieur et de la recherche scientifique
                            </div>
                        </div>
                        
                    </div>
                </div>

            </div>
        
        </div>
    );

};

export default CarouselDrh;