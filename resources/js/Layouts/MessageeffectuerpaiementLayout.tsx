import React, { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { TbFileTypePdf } from "react-icons/tb";
import useStore from '@/store';
import { message_effectuer_paiement } from '@/constants/ListeConstants';

const Messageeffectuerpaiement: React.FC = () => {

  //const { ajouterQuantiteconcoursPanier  }=useStore()

  const user = usePage().props.auth.user;

  return (
    <div className=" pb-0  ">
        <div className="p-4 mx-2 md:mx-8 mb-0 mt-4 text-sm text-green-700 rounded-lg bg-green-100 flex flex-row items-center justify-start gap-4"  role="alert">
            <div>
                <div className="font-medium text-lg md:text-2xl ">{message_effectuer_paiement}</div> 
            </div>  
        </div>
    </div>
  );
};

export default Messageeffectuerpaiement;