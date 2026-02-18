import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const FootermainRecrutement: React.FC = () => {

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
    <footer className="bg-gray-50 text-blue-600 font-medium ">
      <div className=" px-4 sm:px-6 lg:px-8 py-6">
        <div className=" flex flex-row items-center justify-start gap-4 lg:gap-8 ">
        
            <div>
                <a className=' hover:text-blue-700 ' href='#'>DRH-MESRS</a>
            </div>
            <div>
                <a className=' hover:text-blue-700 ' href='/recrutementsuperieur'>RECRUTEMENT</a>
            </div>

        </div>

      </div>
    </footer>
  );
};

export default FootermainRecrutement;