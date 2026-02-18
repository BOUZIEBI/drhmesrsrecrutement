import React, { useEffect, useMemo, useState } from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { TbFileTypePdf } from "react-icons/tb";
import useStore from '@/store';
import { ArrowRight, ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import TextInput from '@/Components/TextInput';
import Spinner3points from '@/Components/Spoint_3points';
import CodeValidator from '@/utils/CodeValidator';
import { FaCircle } from 'react-icons/fa';
import { formatDateString, formatFrenchDate } from '@/utils/FonctionUtils';
import { Button } from '@headlessui/react';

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
    inscription:Inscription
}

interface Postulation{
  id:number,
  ordre:number,
  code:string,
  specialite:Specialite,
  typeconcours:Typeconcours_,
  domainereesao:Domainereesao_,
  discipline:Discipline_
  telephone_paiement:string,
  codepaiement:string,
  payspaiement:Pays,
  moyenpaiement:Moyenpaiement,
  montantpaye:number,
  etatpaiement:number,
  utilisateur:User,
  cree_le:string,
}

interface Typeconcours_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Domainereesao_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Discipline_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}


interface Situationmatrimoniale {
  id:number;
  code: string;
  libelle: string;
}

interface Typerecrutement {
  id:number;
  code: string;
  libelle: string;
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

interface Specialite{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}
interface Discipline{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}
interface Domainereesao{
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

interface Moyenpaiement{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}

interface Pays {
    id:number;
    code: string;
    indicatiftelephonique:string;
    libelle: string;
    moyenpaiements:Moyenpaiement[]
}

interface PaiementconcoursChoixmoyenpaiementProps {
    utilisateur:User,
    coderesultat:string,
    postulation:Postulation,
    codeaction:string
}

const ResultatPaiementconcours: React.FC<PaiementconcoursChoixmoyenpaiementProps> = ({ utilisateur , coderesultat , postulation , codeaction }) => {

    return (
        <div className=" py-10 bg-gray-200 ">
            <div className=' sm:min-w-[400px] bg-white rounded-lg shadow-sm px-0 pb-0 '>
                <div className=' '>
                    <div className="flex-shrink-0">
                        <Link href={"#"} replace={true} >
                            <img className=" h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[15rem]  fill-current " src="/logodrh.png" alt="MESRS Logo"/>
                        </Link>
                    </div>
                </div>
                <div className=' sm:min-w-[400px] bg-green-50 rounded-lg shadow-sm px-4 pb-8 '>
                    <div className="flex-shrink-0">
                        {
                            coderesultat=="SUCCES" &&
                            <div className='text-xl ' >
                            
                                <div className="mt-5 mb-5 resultat-paiement-container-fluid">
                                        
                                    <div className=" text-lg font-bold pt-8 ">
                                        Bonjour <span>{utilisateur.nom+" "+utilisateur.prenoms}</span>
                                    </div>

                                        <br/>
                                    <div className=' text-lg font-normal '>
                                        Félicitation! Votre Paiement a été effectué avec succès.<br/> Ci-dessous les références de la transaction:
                                    </div>
                                    <div className=' flex items-center justify-start mt-3 mb-3 font-medium '> <span  className=' me-3 text-black ' > <FaCircle className=' text-[10px]' /> </span> Téléphone de paiement : <span className=' text-green-600 ml-2 '>{utilisateur.telephone}</span></div>
                                    <div className=' flex items-center justify-start mt-3 mb-3 font-medium '> <span  className=' me-3 text-black ' > <FaCircle className=' text-[10px]' /> </span> Code de la transaction : <span className=' text-green-600 ml-2 ' >{postulation.code}</span></div>
                                    <div className=' flex items-center justify-start mt-3 mb-3 font-medium '> <span  className=' me-3 text-black ' > <FaCircle className=' text-[10px]' /> </span> Montant du paiement : <span className=' text-green-600 ml-2 ' >{postulation.montantpaye} FCFA</span></div>
                                    <div className=' flex items-center justify-start mt-3 mb-3 font-medium '> <span  className=' me-3 text-black ' > <FaCircle className=' text-[10px]' /> </span> Moyen de paiement : <span className=' text-green-600 ml-2 ' >{postulation.moyenpaiement?postulation.moyenpaiement.libelle:""}</span></div>
                                    <div className=' flex items-center justify-start mt-3 mb-3 font-medium '> <span  className=' me-3 text-black ' > <FaCircle className=' text-[10px]' /> </span> Date de paiement : <span className=' text-green-600 ml-2 ' >{ formatFrenchDate(postulation.cree_le)}</span></div>
                                    
                                </div>
            
                            </div>
                        }
                        {
                            coderesultat=="ECHEC" &&
                            <div className='  '>

                            </div>
                        }
                        

                    </div>
                    
                </div>

            </div>

            { 
                ( coderesultat=="SUCCES" && codeaction=="nouvellepostulation" ) &&
                <div className=' bg-white mt-4 text-center py-3'>
                    <p className=' text-sm text-gray-600 font-medium '>Retour dans votre espace candidat.</p>
                    <div className=' flex flex-row items-center justify-center mt-2'>
                        <Link href={"/recrutementsuperieur/espace-candidat/postuler-autre-concours"} className=' py-2 border border-gray-500 block w-2/3 text-sm text-black font-medium rounded-full hover:text-blue-800 hover:bg-blue-50 hover:border hover:border-blue-800 '>Retourner </Link>
                    </div>
                </div>
            }
            { 
                ( coderesultat=="SUCCES" && codeaction=="inscriptionpostulation" ) &&
                <div className=' bg-white mt-4 text-center py-3'>
                    <p className=' text-sm text-gray-600 font-medium '>Vous pouvez à present vous connectez à votre espace candidat.</p>
                    <div className=' flex flex-row items-center justify-center mt-2'>
                        <Link href={"/recrutementsuperieur/connexion"} className=' py-2 border border-gray-500 block w-2/3 text-sm text-black font-medium rounded-full hover:text-blue-800 hover:bg-blue-50 hover:border hover:border-blue-800 '>Connectez-vous</Link>
                    </div>
                </div>
            }
        </div>
    );

};

export default ResultatPaiementconcours;