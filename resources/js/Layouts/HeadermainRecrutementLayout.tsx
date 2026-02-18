import React, { useEffect, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn, Database } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { FaPen } from "react-icons/fa6";
import { FaLock } from "react-icons/fa6";
import { FaRegAddressCard } from "react-icons/fa6";
import HeadermainMobile from './HeadermainMobileLayout';
import { Link, router, usePage } from '@inertiajs/react';
import useStore from '@/store';
import Compteutilisateur from './CompteutilisateurLayout';
import CompteutilisateurMobile from './CompteutilisateurMobileLayout';

interface SubMenuItem {
  label: string;
  href: string;
  description?: string;
}

interface MenuItem {
  label: string;
  href?: string;
  subItems?: SubMenuItem[];
  target?:string
}

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onContestSelect?: (contestId: number) => void;
  utilisateurConnecte:User;
  periode_inscription_concours:boolean
}

interface Role{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    menuitems:Menuitem[]
}

interface Menuitem{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    groupeitem:Groupeitem
}

interface Groupeitem{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}


interface Photocandidat_data{
  id:number,
  filename:string,
  extension:string,
  code:string,
  url:string,
  path:string,
  thumb_url:string,
  thumb_path:string,
  taille:number,
  cree_par:string,
  cree_le:string,
  modifie_par:string,
  modifie_le:string, 
  mode:number
}

interface User{
    id: number;
    nom: string;
    prenoms: string;
    email: string;
    telephone: string;
    sexe: string;
    code: string;
    lieuresidence: string;
    datenaissance: string;
    lieunaissance: string;
    numeropiece: string;
    datenominationemploiactuel: string;
    matricule: string;
    ministereinstitutiondorigine: string;
    diplome: string;
    dateobtentiondiplome: string;
    themesoutenance: string;
    ecoledelivrediplome: string;
    nombrepublication: number;
    affirmationpostulation: string;
    affirmationcandidaturevalidee: string;
    affirmationhandicap: string;
    numeroinscriptionsessionprecedente: string;
    codestatut: string;
    statut: number;
    paysresidence: Pays;
    paysobtentiondiplome: Pays;
    mode: number
    etapeinscription: string;
    code_activation: string;
    expires_at: string;
    cree_le: string;
    modifie_le: string;
    cree_par: string;
    modifie_par: string;
    typeconcours:Typeconcours;
    inscription:Inscription;
    role:Role,
    photocandidat:Photocandidat_data
}

interface Inscription{
    id:number,
    telephone_paiement:string,
    code:string,
    codecandidat:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    payspaiement:Pays,
    moyenpaiement:Moyenpaiement,
    montantpaye:number,
    is_active:number,
}

interface Moyenpaiement{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}

interface Typeconcours{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
  domainereesaos:Domainereesao[]
}

interface Domainereesao{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
  disciplines:Discipline[]
}

interface Discipline{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
  specialites:Specialite[]
}

interface Specialite{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Pays{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

const HeadermainRecrutement: React.FC<HeaderProps> = ({ utilisateurConnecte , currentPage , periode_inscription_concours , setCurrentPage, onContestSelect }) => {

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);

  const user = usePage().props.auth.user;

  useEffect(()=>{
    if (user) {
      setIsAuthModalOpen(false)
    }
  },[user])

  const handleNavClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  // Handle navigation to cart
  React.useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#cart') {
        setCurrentPage('cart');
        window.location.hash = '';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check on mount

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setCurrentPage]);

  const menuItems: MenuItem[] = [
    { label: 'Mon espace', href: '/' },
    {
      label: 'Inscription', href: '/inscription' 
    },
    { label: 'Connexion', href: '/connexion' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setExpandedMobileMenu(null);
  };

  const toggleMobileSubMenu = (label: string) => {
    setExpandedMobileMenu(expandedMobileMenu === label ? null : label);
  };

  return (
    <header className="bg-white top-0 z-50 sticky ">

        <div className=' '>
            <div className="px-0 py-0 sm:px-2 shadow-lg lg:px-0  ">

                <div className=' hidden lg:block '>
                    
                  <div className="flex flex-row justify-between md:justify-between items-center ">

                      <div className="flex flex-row gap-4 items-center justify-start py-0  ">

                          <div className=' -mt-5 -mb-4 left-[5%] '>
                            <div className="flex-shrink-0 relative ">
                                <Link href={"/"} replace={true} className=' ' >
                                    <img className="h-[3rem] md:h-[7rem] me-0 md:me-0  md:w-[12rem]  fill-current " src="/logomesrs.png" alt="Logo mesrs"/> 
                                </Link>
                            </div>
                          </div>
                          
                          <div className="flex items-center flex-row gap-4 ms-[4rem] -mt-1 ">
                              {
                                ( utilisateurConnecte && utilisateurConnecte.role.code=="CANDIDAT" ) && 
                                <a href='/recrutementsuperieur/espace-candidat/accueil' title='Mon espace' className=" text-[16px] me-2 inline-flex items-center flex-row gap-2 ">
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              
                              {
                                 ( utilisateurConnecte && utilisateurConnecte.role.code=="CONTROLEUR" )  && 
                                <a href='/recrutementsuperieur/espace-controleur/accueil' title='Mon espace' className=" text-[16px] me-2 inline-flex items-center flex-row gap-2 ">
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              {
                                 ( utilisateurConnecte && utilisateurConnecte.role.code=="ADMINISTRATEUR" )  && 
                                <a href='/recrutementsuperieur/espace-administrateur/accueil' title='Mon espace' className=" text-[16px] me-2 inline-flex items-center flex-row gap-2 ">
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              {
                                 ( utilisateurConnecte && utilisateurConnecte.role.code=="SUPERADMINISTRATEUR" )  && 
                                <a href='/recrutementsuperieur/espace-administrateur/accueil' title='Mon espace' className=" text-[16px] me-2 inline-flex items-center flex-row gap-2 ">
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              {
                                periode_inscription_concours==true && 
                                <a href='/recrutementsuperieur/inscription' title='Inscription' className=" text-[16px] me-2 inline-flex flex-row items-center gap-2 ">
                                  <span> <FaPen className=' text-gray-500 hover:text-gray-600' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Inscription </span>
                                </a>
                              }
                              
                              {
                                !user && 
                                <a href='/recrutementsuperieur/connexion' title='Connexion' className=" lien-connexion text-[16px] me-1 inline-flex items-center flex-row gap-2 hover:text-gray-600 ">
                                  <span> <FaLock className=' text-gray-500 hover:text-gray-600'/> </span>
                                  <span className=' text-gray-400 hover:text-gray-600  font-semibold '>Connexion</span>
                                </a>
                              }
                              
                          </div>
                      </div>

                      <div className="flex items-center md:mr-4 ">
                          <Compteutilisateur utilisateurConnecte={utilisateurConnecte}   />
                      </div>
                  
                  </div>
                </div>

                 <div className=' lg:hidden '>
                    <div className=' flex flex-row items-center justify-between '>
                        <div>
                          <button
                            onClick={toggleMobileMenu}
                            className="text-gray-800 hover:text-gray-900 p-2 transition-colors"
                            aria-label="Toggle menu"
                          >
                            {isMobileMenuOpen ? <X size={34} /> : <Menu size={34} />}
                          </button>
                        </div>
                        <div>
                          <Link href={"/"} replace={true} >
                            <img className="h-[3rem] md:h-[6rem] -top-10 me-0 md:me-0  md:w-[15rem]  fill-current " src="/logomesrs.png" alt="Logo mesrs"/>
                          </Link>
                        </div>
                        <div className=' mb-2 '>
                          <CompteutilisateurMobile />
                        </div>
                    </div>
                </div>

                        
              {/* Menu latéral Mobile */}
              <div
                className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
                  isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
              >
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-black transition-opacity duration-300 ${
                    isMobileMenuOpen ? 'opacity-50' : 'opacity-0'
                  }`}
                  onClick={toggleMobileMenu}
                />
        
                {/* Menu panel */}
                <div
                  className={`absolute top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-0 ease-in-out ${
                    isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                  }`}
                >
                  <div className="flex flex-col h-full">
                    
                    {/* Header du menu mobile */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                      <h2 className="text-xl font-bold text-slate-900">
                          <Link href={"/"} replace={true} >
                            <img className="h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[14rem]  fill-current " src="/logomesrs.png" alt="Application Logo"/>
                          </Link>
                      </h2>
                      <button
                        onClick={toggleMobileMenu}
                        className="p-2 rounded-md hover:bg-gray-100 transition-colors"
                        aria-label="Fermer menu"
                      >
                        <X size={24} className="text-gray-600" />
                      </button>
                    </div>
        
                    {/* Items du menu mobile */}
                    <div className="flex-1 overflow-y-auto">
                      <nav className="p-2">

                        {
                                ( utilisateurConnecte && utilisateurConnecte.role.code=="CANDIDAT" ) && 
                                <a href='/recrutementsuperieur/espace-candidat/accueil' title='Mon espace' className=" flex flex-row items-center gap-2 px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors " >
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              
                              {
                                 ( utilisateurConnecte && utilisateurConnecte.role.code=="CONTROLEUR" )  && 
                                <a href='/recrutementsuperieur/espace-controleur/accueil' title='Mon espace' className=" flex flex-row items-center gap-2 px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors " >
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              {
                                 ( utilisateurConnecte && utilisateurConnecte.role.code=="ADMINISTRATEUR" )  && 
                                <a href='/recrutementsuperieur/espace-administrateur/accueil' title='Mon espace' className=" flex flex-row items-center gap-2 px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors " >
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              {
                                 ( utilisateurConnecte && utilisateurConnecte.role.code=="SUPERADMINISTRATEUR" )  && 
                                <a href='/recrutementsuperieur/espace-administrateur/accueil' title='Mon espace' className=" flex flex-row items-center gap-2 px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors " >
                                  <span> <FaRegAddressCard size={20} className=' text-gray-500 hover:text-gray-600 ' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Mon espace</span>
                                </a>
                              }
                              
                              <a href='/recrutementsuperieur/inscription' title='Inscription' className=" flex flex-row items-center gap-2 px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors " >
                                  <span> <FaPen className=' text-gray-500 hover:text-gray-600' /> </span>
                                  <span className=' text-gray-400 hover:text-gray-600 font-semibold '>Inscription </span>
                              </a>
                        
                              {
                                !user && 
                                <a href='/recrutementsuperieur/connexion' title='Connexion' className=" flex flex-row items-center gap-2 px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors " >
                                  <span> <FaLock className=' text-gray-500 hover:text-gray-600'/> </span>
                                  <span className=' text-gray-400 hover:text-gray-600  font-semibold '>Connexion</span>
                                </a>
                              }

                      </nav>
                    </div>
        
                  </div>
                </div>
              </div>
            
            </div>
        </div>

    </header>
  );
};

export default HeadermainRecrutement;