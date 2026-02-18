import React, { useEffect, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { Link, router, usePage } from '@inertiajs/react';
import useStore from '@/store';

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
}

const Headermain: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, onContestSelect }) => {

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);

  //const { ajouterQuantiteconcoursPanier  }=useStore()

  const user = usePage().props.auth.user;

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
    { label: 'Accueil', href: '/' },
    {
      label: 'Présentation',
      subItems: [
        { label: 'Missions', href: '/presentation/missions'},
        { label: 'Objectifs', href: '/presentation/missions' },
        { label: 'Valeurs', href: '/presentation/missions' },
        { label: 'Historique', href: '/presentation/missions' },
        { label: 'Organigramme', href: '/presentation/missions' },
        { label: 'Fonctionnement', href: '/presentation/missions' },
      ],
    },
    {
      label: 'Demandes',
      subItems: [
        { label: 'Certificat de première prise de service', href: '/entreprise/a-propos' },
        { label: 'Formation continue', href: '/entreprise/equipe' },
      ],
    },
    {
      label: 'Recrutement', href: '/recrutement' , target:'recrutement'
    },
    { label: 'Nous contacter', href: '/contact' },
  ];

  const handleMouseEnter = (label: string) => {
    setActiveMenu(label);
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
    <header className="bg-white top-0 z-50">
        <div className=' py-6 '>
            <div className="px-0 sm:px-2 lg:px-0">
                <div className="flex justify-between md:justify-between items-center h-16">
                   
                    <div className="flex items-center justify-start ">
                        <div className="flex-shrink-0">
                            <Link href={"/"} replace={true} >
                                <img className="h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[14rem]  fill-current " src="/logodrh.png" alt="MESRS Logo" />
                            </Link>
                        </div>
                    </div>
                
                    <div className="flex items-center">
                        <div className=" text-[12px] me-2 md:text-3xl font-semibold text-gray-600 text-center  ">
                            Une Direction <br/> à votre service
                        </div>
                    </div>

                    <div className="flex items-center justify-end">
                        <div className="flex-shrink-0">
                            <Link href={"/"} replace={true} >
                                <img className="h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[14rem]  fill-current " src="/logomesrs.png" alt="Logo mesrs"/>
                            </Link>
                        </div>
                    </div>
                
                </div>
            
            </div>
        </div>

        <div className=' bg-[#517fb1] px-4 md:px-0 shadow-md flex flex-row items-center justify-between '>

          {/* Menu principal */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.subItems && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={item.href || '#'}
                    target={item.target?"_blank":""}
                    className="px-4 py-4 rounded-none uppercase font-bold text-[14px] font-arial text-white hover:text-white hover:bg-green-700 transition-colors duration-200 flex items-center gap-1"
                  >
                    {item.label}
                    {item.subItems && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          activeMenu === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </a>

                  {/* Sous-menu */}
                  {item.subItems && (
                    <div
                      className={`absolute left-0 mt-0 w-64 rounded-none shadow-xl bg-green-700 ring-1 ring-black ring-opacity-5 transition-all duration-200 z-50 ${
                      activeMenu === item.label
                        ? 'opacity-100 visible translate-y-0'
                        : 'opacity-0 invisible -translate-y-2'
                      }`}
                      style={{ zIndex: 50 }}
                    >
                      <div className="py-0">
                      {item.subItems.map((subItem) => (
                        <a
                        key={subItem.label}
                        href={subItem.href}
                        className="block px-4 py-3 text-[14px] text-white hover:bg-green-600 hover:text-white transition-colors duration-150"
                        >
                        <div className="font-medium">{subItem.label}</div>
                        {subItem.description && (
                          <div className="text-xs text-gray-500 mt-1">
                          {subItem.description}
                          </div>
                        )}
                        </a>
                      ))}
                      </div>
                    </div>
                  )}
				  
                </div>
              ))}
			  
            </div>
            
          </div>

          {/* Bouton hamburger - Mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-200 hover:text-white p-2 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={34} /> : <Menu size={34} />}
            </button>
          </div>

          <div className=' '> 
            <button type="button" className="text-white mt-2 bg-[#E4761B] font-extrabold hover:bg-white hover:text-black border-2 border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-[#e5873a] rounded-non text-sm px-5 py-2 text-center inline-flex items-center me-2 mb-2">
              Me connecter à mon espace
            </button>
          </div>
             
      </div>

        
      {/* Menu latéral Mobile */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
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
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            
            {/* Header du menu mobile */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-slate-900">
                  <Link href={"/"} replace={true} >
                    <img className="h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[14rem]  fill-current " src="/logodrh.png" alt="Application Logo"/>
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
                {menuItems.map((item) => (
                  <div key={item.label} className="mb-1">
                    {item.subItems ? (
                      <>
                        <button
                          onClick={() => toggleMobileSubMenu(item.label)}
                          className="w-full flex items-center justify-between px-4 py-3 text-left text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                        >
                          <span className=" text-[16px] font-arial font-bold ">{item.label} </span>
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-200 ${
                              expandedMobileMenu === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        
                        {/* Sous-menu Mobile */}
                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            expandedMobileMenu === item.label
                              ? 'max-h-96 opacity-100'
                              : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="pl-4 mt-1">
                            {item.subItems.map((subItem) => (
                              <a
                                key={subItem.label}
                                href={subItem.href}
                                className="block px-4 py-2 text-[16px] text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors"
                                onClick={toggleMobileMenu}
                              >
                                <div className="font-medium">{subItem.label}</div>
                                {subItem.description && (
                                  <div className="text-xs text-gray-400 mt-0.5">
                                    {subItem.description}
                                  </div>
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <a
                        href={item.href}
                        className="block px-4 py-3 text-gray-700 text-[16px] font-arial font-bold hover:bg-gray-100 rounded-md transition-colors "
                        onClick={toggleMobileMenu}
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}
              </nav>
            </div>

          </div>
        </div>
      </div>


    </header>
  );
};

export default Headermain;