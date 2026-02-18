import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const FootermainEspacecompte: React.FC = () => {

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
    <footer className="bg-white text-blue-600 font-medium text-sm ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className=" flex flex-row items-center justify-start gap-8 ">
        
            <div>
                <a className='' href=''>DRH-MESRS</a>
            </div>
            <div>
                <a className='' href=''>RECRUTEMENT</a>
            </div>

        </div>

      </div>
    </footer>
  );
};

export default FootermainEspacecompte;