import React, { useEffect, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn, List } from 'lucide-react';
import { ChevronDown , Paperclip , CornerDownRight} from 'lucide-react';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import { CgChevronDoubleRight } from "react-icons/cg";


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


const Actualites: React.FC= () => {

    return (
        <div className="bg-white mt-0 py-6">
            
            <div className=' grid grid-cols-1 md:grid-cols-3 md:gap-8 px-4 md:px-8 '>

                <div className=' col-span-2'>
                    <p className=' text-xl text-gray-700 font-extrabold font-arial mb-2 uppercase '>Actualités</p>
                    <hr className='style2 w-10 border-orange-500 rounded-2xl '/>
                    <hr className='style border-gray-900 mb-2 '/>
                    <div className=''>
                        <div className=' border-b-2 border-dashed border-b-blue-900 '>

                            <div className='titre-service-container mt-2 mb-0 pb-3  ps-3 pe-3 hover:bg-gray-100 '>
                                <div className=" text-sm font-arial font-semibold text-gray-600 mt-3 mb-2 "><span> Date de publication :</span><span> 12/20/2025 </span></div>
                                <h3 className=' text-xl lg:text-2xl  font-bold text-blue-900 text-left' > Titre  </h3>
                                <div className=' mt-4 text-lg text-black mb-0'>
                                    <div className="line-clamp-3 text-wrap text-left " >  
                                        Description
                                    </div>         
                                </div>
                                <div className='flex flex-row  justify-end items-center '>
                                    <Link href={"#"} type="button" className=" text-decoration-underline hover:bg-orange-100 flex flex-row gap-1 justify-center items-center mt-0 text-blue-900 hover:text-blue-900 bg-white border-1 border-white focus:outline-none focus:ring-4 focus:ring-blue-100 font-medium rounded-full text-sm  px-4 md:px-5 py-2.5 me-2 mb-0"> <span> <Paperclip size={16} /> </span> {'Télécharger'} </Link>
                                </div>
                            </div>

                        </div>

                        <div className=' border-b-2 border-dashed border-b-blue-900 '>

                            <div className='titre-service-container mt-2 mb-0 pb-3  ps-3 pe-3 hover:bg-gray-100 '>
                                <div className=" text-sm font-arial font-semibold text-gray-600 mt-3 mb-2 "><span> Date de publication :</span><span> 12/20/2025 </span></div>
                                <h3 className=' text-xl lg:text-2xl  font-bold text-blue-900 text-left' > Titre  </h3>
                                <div className=' mt-4 text-lg text-black mb-0'>
                                    <div className="line-clamp-3 text-wrap text-left " >  
                                        Description
                                    </div>         
                                </div>
                                <div className='flex flex-row  justify-end items-center '>
                                    <Link href={"#"} type="button" className=" text-decoration-underline hover:bg-orange-100 flex flex-row gap-1 justify-center items-center mt-0 text-blue-900 hover:text-blue-900 bg-white border-1 border-white focus:outline-none focus:ring-4 focus:ring-blue-100 font-medium rounded-full text-sm  px-4 md:px-5 py-2 me-2 mb-0"> <span> <Paperclip size={16} /> </span> {'Télécharger'} </Link>
                                </div>
                            </div>

                        </div>

                        <div className=' '> 
                            <button type="button" className="text-white gap-2 mt-2 bg-[#E4761B] font-bold hover:bg-white hover:text-black border-2 border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-[#e5873a] rounded-none text-sm px-5 py-2 text-center inline-flex items-center me-2 mb-2">
                            <List size={16} /> Lire toute l'actualité de DRH-MESRS
                            </button>
                        </div>

                    </div>
                </div>

                <div className=' w-100 '>

                    <div>
                        <p className=' text-lg text-gray-700 font-extrabold font-arial mb-2 uppercase '>Recrutement des enseignants</p>
                        <hr className='style2 w-10 border-orange-500 rounded-2xl '/>
                        <hr className='style border-gray-900 mb-2 '/>
                    </div>

                    <div className=' shadow-custom shadow-xl bg-white mt-2 mb-6 '>
                        
                        <div className=' py-2 px-2 bg-green-700 text-white '>
                          <h2 className=' text-center text-lg font-arial font-extrabold '>Recrutement des enseignants</h2>
                          <p className=' text-center text-sm font-medium font-sans '>Il est ouvert au titre de l'année 2025 , le recrutement des enseignants du superieur (Assistants) SESSION COMPLEMENTAIRE 2025 </p>
                        </div>
                        <div className=' py-4 '>
                            <p className=' text-sm text-gray-600 font-arial font-extrabold px-8 mb-1 '> <div className=' inline-flex '> <span> <CgChevronDoubleRight color='red' size={20}/> </span> <div className=' flex flex-col items-start justify-start'>  <div> Délivrance des certificats de non bégaiement au centre médical de l'UFHB de Cocody.  </div> <div className=' text-red-600 font-medium '>30 Octobre au 11 Décembre 2025</div> </div>   </div> </p>
                            <p className=' text-sm text-gray-600 font-arial font-extrabold px-8 mb-1 inline-flex flex-row items-center justify-start '><span> <CgChevronDoubleRight color='red' size={20}/></span> Voir le communiqué </p>
                            <p className=' text-sm text-gray-600 font-arial font-extrabold px-8 mb-1 inline-flex flex-row items-center justify-start '> <span> <CgChevronDoubleRight color='red' size={20}/> </span>Inscription </p>
                            <p className=' text-sm text-gray-600 font-arial font-extrabold px-8 inline-flex flex-row items-center justify-start '> <span> <CgChevronDoubleRight color='red' size={20}/> </span>Connexion espace candidat </p>
                        </div>
                        
                    </div>

                    <div className=''>
                        <p className=' text-lg text-gray-700 font-extrabold font-arial mb-2 uppercase '>Espace Agent MESRS</p>
                        <hr className='style2 w-10 border-orange-500 rounded-2xl '/>
                        <hr className='style border-gray-900 mb-2 '/>
                    </div>

                    <div className=' shadow-custom shadow-xl bg-white mt-2 mb-6 '>
                        
                        <div className=' py-4 bg-[#517fb1] '>
                            <div className=' '> 
                                <button type="button" className="text-white uppercase gap-2 mt-2 ms-4 bg-[#E4761B] font-bold hover:bg-white hover:text-black border-2 border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-[#e5873a] rounded-none text-lg px-2 py-2 text-center inline-flex items-center me-2 mb-2">
                                    Me connecter à mon espace
                                </button>
                            </div>
                        </div>
                        
                    </div>

                    <div>
                        <p className=' text-lg text-gray-700 font-extrabold font-arial mb-2 uppercase '> NEWSLETTER </p>
                        <hr className='style2 w-10 border-orange-500 rounded-2xl '/>
                        <hr className='style border-gray-900 mb-2 '/>
                    </div>
                    <div className=' shadow-custom shadow-xl bg-white mt-2 '>
                        
                        <div className=' py-4 bg-[#517fb1] '>
                            <div>
                                <p className=' text-white text-lg font-bold px-2 '>Abonnez-vous à notre newsletter pour recevoir toutes les informations de DRH-MESRS ! </p>
                            </div>
                            <div className=' px-4 '>
                                
                                <div className="mt-4">
                                    
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={""}
                                        className="mt-1 block w-full outline-none border-none focus:outline-none focus:border-none focus:ring-2 focus:ring-orange-400 "
                                        placeholder='Entrer nom & prénoms'
                                        autoComplete='off'
                                        //onChange={(e) => setData('password', e.target.value)}
                                    />

                                    <InputError message={""} className="mt-2" />
                                </div>

                                <div className="mt-4">
                                    
                                    <TextInput
                                        id="password"
                                        type="email"
                                        name="confirmation_email"
                                        value={""}
                                        className="mt-1 block w-full outline-none border-none focus:outline-none focus:border-none focus:ring-2 focus:ring-orange-400 "
                                        placeholder='Entrer votre E-mail'
                                        autoComplete='off'
                                        //onChange={(e) => setData('password', e.target.value)}
                                    />

                                    <InputError message={""} className="mt-2" />
                                </div>

                                <div className=' mt-1 '> 
                                    <button type="button" className="text-white uppercase gap-2 mt-2 bg-[#E4761B] font-bold hover:bg-white hover:text-black border-2 border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-[#e5873a] rounded-none text-sm px-5 py-2 text-center inline-flex items-center me-2 mb-2">
                                     Je m'abonne
                                    </button>
                                </div>

                            </div>
                        </div>
                        
                    </div>

                </div>

            </div>
        
        </div>
    );

};

export default Actualites;