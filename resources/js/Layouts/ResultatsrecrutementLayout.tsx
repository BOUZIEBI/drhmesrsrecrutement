import React, { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { TbFileTypePdf } from "react-icons/tb";
import useStore from '@/store';
import { FaPen } from 'react-icons/fa6';
import { BiSolidFilePdf } from 'react-icons/bi';
import { formatFrenchDate } from '@/utils/FonctionUtils';

interface ResultatsrecrutementProps{
    concourslance:Concourslance,
    periode_inscription_concours:boolean
}

interface Concourslance{
    id:number,
    anneeconcours:string,
    libelle:string,
    code:string,
    typesession:Typesession,

    assistant_condition_candidature:Assistant_condition_candidature,
    assistant_piece_fournir:Assistant_piece_fournir,
    attache_recherche_condition_candidature:Attache_recherche_condition_candidature,
    attache_recherche_piece_fournir:Attache_recherche_piece_fournir,
    assistant_chef_clinique_condition_candidature:Assistant_chef_clinique_condition_candidature,
    assistant_chef_clinique_piece_fournir:Assistant_chef_clinique_piece_fournir,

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

    date_lancement_concours:string,
    date_debut_inscription:string,
    date_fin_inscription:string,
    date_debut_reception_dossier:string,
    date_fin_reception_dossier:string,
    date_debut_entretien:string,
    date_fin_entretien:string,
    date_debut_deliberation:string,
    date_fin_deliberation:string,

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


const Resultatsrecrutement: React.FC<ResultatsrecrutementProps> = ({ concourslance , periode_inscription_concours }) => {

  const user = usePage().props.auth.user;

  return (
    <div className=" pb-16 bg-gray-200 ">
        
        <div className=' mx-auto py-6 px-6 md:px-0 bg-white shadow-xl rounded-md '>
           
            <div className=' flex items-center justify-between gap-2 md:gap-6 py-0 ms-4 '>
                <div className='flex flex-row items-center justify-start gap-2 text-md font-arial text-blue-700 '> <img className="h-6 w-8 fill-current " src="/icon-info.jpg" alt="Application Logo"/> <span className=' font-extrabold '> RECRUTEMENT {( concourslance.typesession && concourslance.typesession.code=="S1") && `SESSION ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `SESSION COMPLEMENTAIRE ${concourslance.anneeconcours}` } </span> </div>
            </div>

            <div className='  '>

                <div className="grid grid-cols-1 md:grid-cols-2 md:px-4 py-4 gap-4">

                    <div className=' w-100  '>
                        <img className="h-[350px] w-100  md:w-[50rem] fill-current " src="/enseignants.jpg" alt="Image enseignants"/>
                    </div>

                    <div className=' col-span-1'>
                        <div className="grid grid-cols-1 lg:grid-cols-2 lg:px-4 gap-4">
                            <div className=' shadow-xl p-4 '>
                                <div className=' text-[14px] font-arial font-bold text-blue-500 py-4 border-b border-b-gray-400 border-solid '> RECRUTEMENT {( concourslance.typesession && concourslance.typesession.code=="S1") && `SESSION ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `SESSION COMPLEMENTAIRE ${concourslance.anneeconcours}` }</div>
                                <div>
                                    {
                                        concourslance.communique_periode_entretien &&
                                        <div className=' text-[14px] font-arial font-bold py-2 mt-2 inline-flex flex-row items-start justify-start gap-2 ' > <span> <BiSolidFilePdf className=' text-red-500 text-xl'/> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.communique_periode_entretien.url}`} target='_blank' className=' text-red-500 hover:text-red-600 hover:underline cursor-pointer '> Communiqué relatif à la periode des entretiens du Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </a> </div>
                                    }
                                    {
                                        concourslance.liste_ue_fondamentale_assistant &&
                                        <div className=' text-[14px] font-arial font-bold py-2 inline-flex flex-row items-start justify-start gap-2 ' > <span><BiSolidFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.liste_ue_fondamentale_assistant.url}`} target='_blank' className=' text-red-500 hover:text-red-600 hover:underline cursor-pointer '> Liste des UE fondamentales par discipline - Assistant - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` }</a> </div>
                                    }
                                    {
                                        concourslance.liste_ue_fondamentale_attaches_recherche &&
                                        <div className=' text-[14px] font-arial font-bold py-2 inline-flex flex-row items-start justify-start gap-2 ' > <span><BiSolidFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.liste_ue_fondamentale_attaches_recherche.url}`} target='_blank' className=' text-red-500 hover:text-red-600 hover:underline cursor-pointer '> Liste des UE fondamentales par discipline - Attaché de recherche - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` }</a> </div>
                                    }
                                    {
                                        concourslance.liste_ue_fondamentale_assistants_chef_clinique &&
                                        <div className=' text-[14px] font-arial font-bold py-2 inline-flex flex-row items-start justify-start gap-2 ' > <span><BiSolidFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.liste_ue_fondamentale_assistants_chef_clinique.url}`} target='_blank' className=' text-red-500 hover:text-red-600 hover:underline cursor-pointer '> Liste des UE fondamentales par discipline - Assistant chef clinique - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` }</a> </div>
                                    }
                                    
                                </div>
                            </div>
                            <div className=' shadow-xl p-4'>
                                <div className=' text-[14px] font-arial font-bold text-blue-500 py-4 border-b border-b-gray-400 border-solid '> RECRUTEMENT {( concourslance.typesession && concourslance.typesession.code=="S1") && `SESSION ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `SESSION COMPLEMENTAIRE ${concourslance.anneeconcours}` } </div>
                                <div>
                                    {
                                        concourslance.guide_notation_entretien1 &&
                                        <div className=' text-[14px] font-arial font-bold text-blue-500 py-2 mt-2 inline-flex flex-row items-start justify-start gap-2 ' > <span><BiSolidFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.guide_notation_entretien1.url}`} target='_blank' className=' text-red-500 hover:text-red-600 hover:underline cursor-pointer '> Guide de notation pour l'entretien 1 - Jury 1 - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </a> </div>
                                    }
                                    {
                                        concourslance.guide_notation_entretien2 &&
                                        <div className=' text-[14px] font-arial font-bold text-blue-500 py-2 inline-flex flex-row items-start justify-start gap-2 ' > <span><BiSolidFilePdf className=' text-red-500 text-xl ' /></span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.guide_notation_entretien2.url}`} target='_blank' className=' text-red-500 hover:text-red-60 hover:underline cursor-pointer '> Guide de notation pour l'entretien 2 - Jury 2 - Recrutement {( concourslance.typesession && concourslance.typesession.code=="S1") && `session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `session complementaire ${concourslance.anneeconcours}` } </a> </div>
                                    }
                                    
                                </div>
                            </div>
                        </div>
                
                    </div>
                    
                </div>
                <div className=' md:px-4 pt-6 '>
                    <div><h1 className=' text-2xl font-arial font-extrabold text-gray-700 '>RECRUTEMENT DRH-MESRS</h1></div>
                    <div className=' max-w-3xl font-semibold text-lg text-gray-600 '>
                        Plateforme de la Direction des Ressources Humaines (DRH) du Ministère de l'Enseignement Supérieur et de la Recherche Scientifique (MESRS).
                    </div>
                </div>
                <div className=' bg-white py-6 '>
                    <div className=' lg:w-[40rem] mx-auto inscription-container p-4 '>
                        <div> 
                            <h1 className=' text-green-700 text-xl font-bold font-arial '>INSCRIPTION EN LIGNE</h1>
                            <p>Inscription des candidats pour le recrutement des enseignants du superieur ( {concourslance.statut_assistants==1 && "Assistant"} {concourslance.statut_attaches_recherche==1 && " , Attaché de recherche"} {concourslance.statut_assistant_chef_clinique==1 && " , Assistant chef clinique"} ) {( concourslance.typesession && concourslance.typesession.code=="S1") && `Session ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `Session complementaire ${concourslance.anneeconcours}` }</p>
                            <div className=' flex flex-row items-center justify-center mt-2 '> 
                                {
                                    periode_inscription_concours==true && 
                                    <a href='/recrutementsuperieur/inscription' className="text-black uppercase shadow-lg gap-2 mt-2 ms-4 bg-yellow-400 font-bold hover:bg-yellow-300 hover:text-black border-2 border-yellow-300  focus:ring-2 focus:ring-yellow-200 rounded-none text-lg px-8 py-2 text-center inline-flex items-center me-2 mb-2">
                                        <span> <FaPen size={16} className=' text-black ' /> </span>
                                        INSCRIPTION
                                    </a>
                                }
                                {
                                    periode_inscription_concours==false && 
                                    <div className=' bg-red-100 px-4 py-2 mt-2 mb-2 '>
                                        <h2 className=' text-red-700 text-lg lg:text-2xl font-extrabold '>FIN DES INSCRIPTIONS LE {concourslance.date_debut_inscription?formatFrenchDate(concourslance.date_debut_inscription):""} </h2>
                                    </div>
                                }
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    </div>
  );
};

export default Resultatsrecrutement;