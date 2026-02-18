import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footermain: React.FC = () => {

  const [dateActuelle, setDateActuelle]=useState(0)

  const getDateActuelle=()=>{
    const fulldate = new Date();
    const year=fulldate.getFullYear();
    setDateActuelle(year)
  }

  useEffect(()=>{
    getDateActuelle()
  },[])

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-blue-600 mb-4">DRH - MESRS</h3>
            <p className="text-gray-400 mb-4">
              Votre plateforme de référence pour préparer votre concours administif
              avec les experts.
            </p>
           
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition-colors duration-200">Accueil</a></li>
              <li><a href="/tous-les-concours" className="text-gray-400 hover:text-white transition-colors duration-200">Concours</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Abonnements</a></li>
              <li><a href="/apropos" className="text-gray-400 hover:text-white transition-colors duration-200">À propos</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Blog</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Centre d'aide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">FAQ</a></li>
              <li><a href="/conditions-generales" className="text-gray-400 hover:text-white transition-colors duration-200">Conditions d'utilisation</a></li>
              <li><a href="/politique-de-confidentialite" className="text-gray-400 hover:text-white transition-colors duration-200">Politique de confidentialité</a></li>
              <li><a href="/contacts" className="text-gray-400 hover:text-white transition-colors duration-200">Nous contacter</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">contact@eclaformation.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">+225 0141879859</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">Cocody, Abidjan , Côte d'Ivoire</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              ©  {dateActuelle} DRH - MESRS . Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Mentions légales
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Cookies
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Accessibilité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footermain;