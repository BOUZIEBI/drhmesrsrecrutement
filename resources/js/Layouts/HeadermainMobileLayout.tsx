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
import { Link, router, usePage } from '@inertiajs/react';
import useStore from '@/store';


interface HeaderProps {
  mobileMenuOpen:boolean;
}

const HeadermainMobile: React.FC<HeaderProps> = ({ mobileMenuOpen }) => {

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  const [authModalMode, setAuthModalMode] = React.useState<'login' | 'register'>('login');

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(mobileMenuOpen);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);

  //const { ajouterQuantiteconcoursPanier  }=useStore()

  const user = usePage().props.auth.user;

  useEffect(()=>{
    if (user) {
      setIsAuthModalOpen(false)
    }
  },[user])


  const openLoginModal = () => {
    setAuthModalMode('login');
    setIsAuthModalOpen(true);
  };

  const openRegisterModal = () => {
    setAuthModalMode('register');
    setIsAuthModalOpen(true);
  };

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
      label: 'Recrutement',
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
                    <Link href={"/"} replace={true} >
                        <img className="h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[14rem]  fill-current " src="/logodrh.png" alt="Application Logo"/>
                    </Link>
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
                            <span className="font-medium">{item.label}</span>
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
                                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors"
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
                            className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-md transition-colors font-medium"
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

export default HeadermainMobile;