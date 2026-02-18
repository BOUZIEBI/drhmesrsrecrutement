import React, { useEffect, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn, Paperclip, List } from 'lucide-react';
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
import { Link } from '@inertiajs/react';


const Communiqueancien: React.FC= () => {

    return (
        <div className="bg-white mt-0 py-6">
            
            <div className=' px-4 md:px-8 '>

                <div className=' col-span-2'>
                    <p className=' text-xl text-black font-bold font-arial uppercase mb-2 '>Communiqués</p>
                    <hr className='style2 w-10 border-orange-500 rounded-2xl '/>
                    <hr className='style border-gray-900 mb-2 '/>
                </div>

                <div className=' w-100 '>
                   <div className=' grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8 '>
                        <div className=' communique-container '> 
                            <div className='titre-service-container mt-0 pt-2 mb-0 pb-3  ps-3 pe-3 hover:bg-gray-100 '>
                                <h3 className=' text-xl lg:text-2xl  font-bold text-blue-900 text-left' > Titre  </h3>
                                <div className=' mt-4 text-lg text-black mb-0'>
                                    <div className="line-clamp-3 text-wrap text-left " >  
                                        Description
                                    </div>         
                                </div>
                                <div className=' flex flex-row items-center justify-between '>
                                    <div className=" text-sm font-arial font-medium text-gray-600 mt-3 mb-2 "><span> Date de publication :</span><span> 12/20/2025 </span></div>
                                    <div className='flex flex-row  justify-end items-center '>
                                        <Link href={"#"} type="button" className=" text-decoration-underline hover:bg-orange-100 flex flex-row gap-1 justify-center items-center mt-0 text-blue-900 hover:text-blue-900 bg-white border-1 border-white focus:outline-none focus:ring-4 focus:ring-blue-100 font-medium rounded-full text-sm  px-4 md:px-5 py-2.5 me-2 mb-0"> <span> <Paperclip size={16} /> </span> {'Télécharger'} </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className=' communique-container'> 
                            <div className='titre-service-container mt-0 mb-0 pb-3  ps-3 pe-3 pt-2 hover:bg-gray-100 '>
                                
                                <h3 className=' text-xl lg:text-2xl  font-bold text-blue-900 text-left' > Titre  </h3>
                                <div className=' mt-4 text-lg text-black mb-0'>
                                    <div className="line-clamp-3 text-wrap text-left " >  
                                        Description
                                    </div>         
                                </div>
                                <div className=' flex flex-row items-center justify-between '>
                                    <div className=" text-sm font-arial font-medium text-gray-600 mt-3 mb-2 "><span> Date de publication :</span><span> 12/20/2025 </span></div>
                                    <div className='flex flex-row  justify-end items-center '>
                                        <Link href={"#"} type="button" className=" text-decoration-underline hover:bg-orange-100 flex flex-row gap-1 justify-center items-center mt-0 text-blue-900 hover:text-blue-900 bg-white border-1 border-white focus:outline-none focus:ring-4 focus:ring-blue-100 font-medium rounded-full text-sm  px-4 md:px-5 py-2.5 me-2 mb-0"> <span> <Paperclip size={16} /> </span> {'Télécharger'} </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className=' communique-container '> 
                            <div className='titre-service-container mt-0 pt-2 mb-0 pb-3  ps-3 pe-3 hover:bg-gray-100 '>
                                
                                <h3 className=' text-xl lg:text-2xl  font-bold text-blue-900 text-left' > Titre  </h3>
                                <div className=' mt-4 text-lg text-black mb-0'>
                                    <div className="line-clamp-3 text-wrap text-left " >  
                                        Description
                                    </div>         
                                </div>
                                <div className=' flex flex-row items-center justify-between '>
                                    <div className=" text-sm font-arial font-medium text-gray-600 mt-3 mb-2 "><span> Date de publication :</span><span> 12/20/2025 </span></div>
                                    <div className='flex flex-row  justify-end items-center '>
                                        <Link href={"#"} type="button" className=" text-decoration-underline hover:bg-orange-100 flex flex-row gap-1 justify-center items-center mt-0 text-blue-900 hover:text-blue-900 bg-white border-1 border-white focus:outline-none focus:ring-4 focus:ring-blue-100 font-medium rounded-full text-sm  px-4 md:px-5 py-2.5 me-2 mb-0"> <span> <Paperclip size={16} /> </span> {'Télécharger'} </Link>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                    <div className=' mb-4 mt-1'> 
                        <button type="button" className="text-white gap-2 mt-2 bg-[#E4761B] font-bold hover:bg-white hover:text-black border-2 border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-[#e5873a] rounded-none text-sm px-5 py-2 text-center inline-flex items-center me-2 mb-2">
                            <List size={16} /> Voir tous les communiqués
                        </button>
                    </div>

                </div>

            </div>
        
        </div>
    );

};

export default Communiqueancien;