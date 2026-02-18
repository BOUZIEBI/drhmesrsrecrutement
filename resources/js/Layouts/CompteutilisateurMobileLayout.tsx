import Dropdown from '@/Components/Dropdown';
import { Link, router, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import { GrLogout } from "react-icons/gr";
import useStore from '@/store';
import { ChevronDown } from 'lucide-react';
import { FaLock, FaRegAddressCard, FaRegUser, FaUserCircle } from "react-icons/fa";
import { FaUser } from 'react-icons/fa6';
import { BiCaretDown } from 'react-icons/bi';


export default function CompteutilisateurMobile() {

    const user = usePage().props.auth.user;

    const { url } = usePage();

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
            <nav className=" bg-white ">
                <div className="mx-auto max-w-7xl pe-2">
                    <div className="flex h-10 justify-between ">
                      
                        <div className=" flex sm:items-center">
                           
                            <div className="relative ms-1">
                                <Dropdown >
                                    <Dropdown.Trigger >
                                        <div className="inline-flex rounded-md button-dropdown">
                                           
                                            <div className=" cursor-pointer pe-2 md:ps-4 flex flex-row items-center justify-start gap-1 ">
                                                <div className=' bg-white rounded-full flex flex-row items-center justify-center '> 
                                                    <FaUserCircle size={40} className=' text-2xl text-slate-200 bg-white font-[800] '/> 
                                                </div>
                                                
                                                <BiCaretDown size={15}/> 
                                            </div>
                                        </div>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content width='48' >
                                        {
                                            user && 
                                            <Dropdown.Link
                                                href={"/profil"}
                                                as="button"
                                            >
                                                <div className='button-dropdown py-2 text-sm text-gray-900 font-[500] flex flex-row items-center justify-start'>
                                                <FaRegUser className=' text-gray-700 text-xl me-2'/> Controlleur 
                                                </div>
                                            </Dropdown.Link>
                                        }
                                        
                                        {
                                            user && 
                                            <Dropdown.Link
                                                href={"/recrutementsuperieur/espace-candidat/profil"}
                                                method="get"
                                                as="button"
                                            >
                                                <div className='button-dropdown py-2 text-sm text-gray-900 font-[500] flex flex-row items-center justify-start'>
                                                <FaRegAddressCard className='text-gray-700 text-xl me-2'/> Mon profil
                                                </div>
                                            </Dropdown.Link>
                                        }
                                        {
                                            user && 
                                            <Dropdown.Link
                                                href={"/sedeconnecter"}
                                                method="get"
                                                as="button"
                                                className=' '
                                            >
                                                <div className='button-dropdown py-2 text-sm text-gray-900 font-[500] flex flex-row items-center justify-start '>
                                                    <GrLogout className=' text-gray-700 text-xl me-2' /> Se déconnecter
                                                </div>
                                            </Dropdown.Link>
                                        }
                                        {
                                            !user && 
                                            <Dropdown.Link
                                                href={"/recrutementsuperieur/connexion"}
                                                method="get"
                                                as="button"
                                                className=' '
                                            >
                                                <div className='button-dropdown py-2 text-[16px] text-gray-900 font-[500] flex flex-row items-center justify-start '>
                                                    <FaLock className=' text-gray-700 text-xl me-2' /> Connexion
                                                </div>
                                            </Dropdown.Link>
                                        }

                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                    </div>
                </div>

            </nav>
    );
}
