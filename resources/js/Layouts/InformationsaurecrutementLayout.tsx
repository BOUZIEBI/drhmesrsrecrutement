import { Dot } from 'lucide-react';
import React, { useState } from 'react';


const Informationsaurecrutement: React.FC = () => {

  let text="RECRUTEMENT SESSION COMPLEMENTAIRE 2025"
  const [defilText, setDefilText] = React.useState(text.length);
  let taille=(36);

  return (
    <div className=" shadow-lg mt-8 mb-8 bg-white mx-0 lg:mx-0 ">
     
      <div className=" px-8 ">
        <div className=' py-4 border-b border-b-gray-300 text-[14px] text-gray-600 font-extrabold font-arial '><p>INFORMATIONS</p></div>
        <div className=' '>
          <h2 className=' text-gray-900 text-xl font-bold mt-4 mb-4'>Après l'inscription, vous serez en mesure de:</h2>
          <div className=' grid grid-cols-1 lg:grid-cols-4 '>
            <div className=' lg:col-span-3 text-sm mb-6 '>
              <div className=' grid grid-cols-1  lg:grid-cols-2 '>
                <div className=' inline-flex items-center flex-row justify-start font-semibold text-gray-500 gap-0 ' > <Dot size={30} /> <span>Voir votre ESPACE CANDIDAT</span></div>
                <div className=' inline-flex items-center flex-row justify-start font-semibold text-gray-500 gap-0 ' > <Dot size={30} /> Obtenir un Numéro d'inscription</div>
                <div className=' inline-flex items-center flex-row justify-start font-semibold text-gray-500 gap-0 ' > <Dot size={30} /> Modifier vos informations et les mettre à jour si besoin</div>
                <div className=' inline-flex items-center flex-row justify-start font-semibold text-gray-500 gap-0 ' > <Dot size={30} /> Être renseigné sur les résultats du recrutement</div>
              </div>
            </div>
            <div className=' lg:col-span-1'></div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Informationsaurecrutement;