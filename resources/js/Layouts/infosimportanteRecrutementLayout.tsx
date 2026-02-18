import React, { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { TbFileTypePdf } from "react-icons/tb";
import useStore from '@/store';
import { FaFilePdf, FaPen } from 'react-icons/fa6';
import { BiSolidFilePdf } from 'react-icons/bi';
import { InfoIcon } from 'lucide-react';
import { BsFilePdf, BsFillInfoCircleFill } from 'react-icons/bs';

interface InfosimportantesRecrutementProps{
    concourslance:Concourslance
}

interface Concourslance{
    id:number,
    anneeconcours:string,
    libelle:string,
    code:string,
    typesession:Typesession,

    //assistant_type_concours:Assistant_type_concours,
    //attache_recherche_type_concours:Attache_recherche_type_concours,
    //assistant_chef_clinique_type_concours:Assistant_chef_clinique_type_concours,
    
    communique_periode_entretien:Communique_periode_entretien,
    liste_ue_fondamentale_assistant:Liste_ue_fondamentale_assistant,
    liste_ue_fondamentale_attaches_recherche:Liste_ue_fondamentale_attaches_recherche,
    liste_ue_fondamentale_assistants_chef_clinique:liste_ue_fondamentale_assistants_chef_clinique,
    guide_notation_entretien1:Guide_notation_entretien1,
    guide_notation_entretien2:Guide_notation_entretien2,
    autre_document1:Autre_document1,
    autre_document2:Autre_document2,
    procedure_inscription:Procedure_inscription,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:string,
    is_active:string,
    statut_assistants:number,
    statut_assistant_chef_clinique:number,
    statut_attaches_recherche:number,
    deuxieme_phase_date_debut:string,
    premiere_phase_date_fin:string,
    premiere_phase_date_debut:string,
    deuxieme_phase_date_fin:string,
    troisieme_phase_date_debut:string,
    troisieme_phase_date_fin:string,
    lieu_reception_dossier:string,
    lieu_entretien:string,
    lieu_deliberation:string,
}

interface Typesession{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Assistant_condition_candidature{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
  }

  interface Assistant_piece_fournir{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
  }

  interface Attache_recherche_condition_candidature{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
  }

  
  interface Attache_recherche_piece_fournir{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
  }

  interface Assistant_chef_clinique_condition_candidature{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
  }

  interface Assistant_chef_clinique_piece_fournir{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
}

interface Communique_periode_entretien{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Liste_ue_fondamentale_assistant{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Liste_ue_fondamentale_attaches_recherche{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface liste_ue_fondamentale_assistants_chef_clinique{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Guide_notation_entretien1{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}    
interface Guide_notation_entretien2{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}    
interface Autre_document1{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}  
interface Autre_document2{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}   
interface Procedure_inscription{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}  


const InfosimportantesRecrutement: React.FC<InfosimportantesRecrutementProps> = ({ concourslance }) => {

  const user = usePage().props.auth.user;

  return (
    <div className=" py-16 bg-gray-200 min-h-screen ">
        
        <div className=' mx-auto py-6 px-6 md:px-0 bg-white shadow-xl rounded-md '>
           
            <div className=' flex items-center justify-between gap-2 md:gap-6 py-0 ms-4 '>
                <div className='flex flex-row items-center justify-start gap-2 text-md font-arial text-gray-600 uppercase '> 
                    <span>
                        <BsFillInfoCircleFill color='red' size={16} />{" "}
                    </span> 
                    <span className=' font-extrabold '> Informations importantes </span> </div>
            </div>
            <div className=' flex items-center justify-between gap-2 md:gap-6 py-0 px-6 mt-6 mb-6 '>
                <div className='flex flex-row items-center justify-start gap-2 text-md font-arial text-red-600 uppercase '> <span className=' font-extrabold '> Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </span> </div>
            </div>

            <div className=' px-6'>
                {
                    concourslance.communique_periode_entretien &&
                    <div className=' text-[14px] font-arial font-bold py-2 mt-2 flex flex-row items-start justify-start gap-2 ' > <span> <FaFilePdf className=' text-red-500 text-xl'/> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.communique_periode_entretien.url}`} target='_blank' className=' text-blue-500 hover:text-blue-600 hover:underline cursor-pointer '> Communiqué relatif à la periode des entretiens du Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </a> </div>
                }
                {
                    concourslance.liste_ue_fondamentale_assistant &&
                    <div className=' text-[14px] font-arial font-bold py-2 flex flex-row items-start justify-start gap-2 ' > <span><FaFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.liste_ue_fondamentale_assistant.url}`} target='_blank' className=' text-blue-500 hover:text-blue-600 hover:underline cursor-pointer '> Liste des UE fondamentales par discipline - Assistant - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` }</a> </div>
                }
                {
                    concourslance.liste_ue_fondamentale_attaches_recherche &&
                    <div className=' text-[14px] font-arial font-bold py-2 flex flex-row items-start justify-start gap-2 ' > <span><FaFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.liste_ue_fondamentale_attaches_recherche.url}`} target='_blank' className=' text-blue-500 hover:text-blue-600 hover:underline cursor-pointer '> Liste des UE fondamentales par discipline - Attaché de recherche - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` }</a> </div>
                }
                {
                    concourslance.liste_ue_fondamentale_assistants_chef_clinique &&
                    <div className=' text-[14px] font-arial font-bold py-2 flex flex-row items-start justify-start gap-2 ' > <span><FaFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.liste_ue_fondamentale_assistants_chef_clinique.url}`} target='_blank' className=' text-blue-500 hover:text-blue-600 hover:underline cursor-pointer '> Liste des UE fondamentales par discipline - Assistant chef clinique - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` }</a> </div>
                }
                                    
            </div>

            <div className=' px-6 mt-6 '>
                <div className=' text-[14px] font-arial font-bold text-gray-500 py-0 uppercase '> Guide de notation entretiens 1 & 2 </div>
                <div>
                    {
                        concourslance.guide_notation_entretien1 &&
                        <div className=' text-[14px] font-arial font-bold text-blue-500 py-2 mt-2 flex flex-row items-start justify-start gap-2 ' > <span><FaFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.guide_notation_entretien1.url}`} target='_blank' className=' text-blue-500 hover:text-blue-600 hover:underline cursor-pointer '> Guide de notation pour l'entretien 1 - Jury 1 - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </a> </div>
                    }
                    {
                        concourslance.guide_notation_entretien2 &&
                        <div className=' text-[14px] font-arial font-bold text-blue-500 py-2 flex flex-row items-start justify-start gap-2 ' > <span><FaFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.guide_notation_entretien2.url}`} target='_blank' className=' text-blue-500 hover:text-blue-600 hover:underline cursor-pointer '> Guide de notation pour l'entretien 2 - Jury 2 - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </a> </div>
                    }
                                    
                </div>
            </div>


        </div>

    </div>
  );
};

export default InfosimportantesRecrutement;