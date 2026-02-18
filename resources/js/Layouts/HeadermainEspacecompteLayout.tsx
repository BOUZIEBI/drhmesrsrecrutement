import React, { useEffect, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn, Search } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { Link, router, usePage } from '@inertiajs/react';
import useStore from '@/store';
import CompteutilisateurMobile from './CompteutilisateurMobileLayout';
import Compteutilisateur from './CompteutilisateurLayout';
import { AiOutlineMenuUnfold } from 'react-icons/ai';
import { FaLock, FaPen, FaRegAddressCard } from 'react-icons/fa6';
import AsidemainEspacecompte from './AsidemainEspacecompteLayout';

interface SubMenuItem {
  label: string;
  href: string;
  description?: string;
}

interface Menuitem{
    id:number,
    libelle:string,
    code:string,
    path:string,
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

interface Sessionrecrutement{
    id:number,
    libelle:string,
    code:string,
    datedebut:string,
    datefin:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    typesession:Typesession
}

interface Typesession{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}


interface HeaderProps {
   titrerecrutement:string,
   soustitrerecrutement:string,
   utilisateurConnecte:User,
 
}

const HeadermainEspacecompte: React.FC<HeaderProps> = ({ utilisateurConnecte, titrerecrutement , soustitrerecrutement , }) => {

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { ajouterSidebarOpen }=useStore()
  

  const user = usePage().props.auth.user;

  const handleMouseEnter = (label: string) => {
    setActiveMenu(label);
  };

  const handleSidebarOpen = (open:boolean) => {
    console.log(open)
    if (open) {
      ajouterSidebarOpen(!open)
      setIsSidebarOpen(!open)
    }else{
      ajouterSidebarOpen(!open)
      setIsSidebarOpen(!open)
    }
    
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setExpandedMobileMenu(null);
  };

  
  const toggleMobileSubMenu = (label: string) => {
    setExpandedMobileMenu(expandedMobileMenu === label ? null : label);
  };

  return (
      
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-30 flex items-center px-4 shadow-lg ">
        <div className=' flex flex-row items-center justify-start gap-4 w-full '>
            <div className=' flex flex-row items-center justify-start w-60 '>
              <div className=' hidden lg:block '>
                <button
                    onClick={() => handleSidebarOpen(isSidebarOpen)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-4"
                >
                    <AiOutlineMenuUnfold className="w-6 h-6 text-gray-600" />
                </button>
              </div>
              <div className=' block lg:hidden '>
                <button
                  onClick={toggleMobileMenu}
                  className="text-gray-800 hover:text-gray-900 p-2 transition-colors"
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? <X className=" text-gray-400" size={34} /> : <AiOutlineMenuUnfold className=" text-gray-400" size={34} />}
                </button>
              </div>
                
              <h1 className="text-xl font-semibold text-gray-800">
                <Link href={"/"} replace={true} >
                  <img className="h-[4rem] md:h-[7rem] me-0 md:me-0  md:w-[16rem]  fill-current " src="/logomesrs.png" alt="MESRS Logo"/>
                </Link>
              </h1>
            </div>
            <div className=' flex flex-row items-center justify-end w-[calc(100%-14rem)] '>
                
                <div className="flex flex-row items-center gap-3 me-2">
                   
                    <Compteutilisateur utilisateurConnecte={utilisateurConnecte} />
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
                      <nav className="p-2 bg-blue-200 h-full">

                        <AsidemainEspacecompte utilisateurConnecte={utilisateurConnecte} currentPage='' />
                        
                      </nav>
                    </div>
        
                  </div>

                  
                </div>
              </div>
        
        
    </header>

    
  );
};

export default HeadermainEspacecompte;