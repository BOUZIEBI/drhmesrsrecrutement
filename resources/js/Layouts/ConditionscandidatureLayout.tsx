import React, { useEffect } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn } from 'lucide-react';
import { BiSolidFilePdf } from "react-icons/bi";
import { Link, router, usePage } from '@inertiajs/react';
import { BsBuildingFill } from "react-icons/bs";
import useStore from '@/store';

interface ConditionscandidatureProps{
  concourslance:Concourslance,
  bg_color:string,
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


interface Assistant_type_concours{
    id:number,
    filename_condition_candidature:string,
    extension_condition_candidature:string,
    libelle_condition_candidature:string,
    code_condition_candidature:string,
    url_condition_candidature:string,
    path_condition_candidature:string,
    thumb_url_condition_candidature:string,
    thumb_path_condition_candidature:string,
    nom_personalise_condition_candidature:string,
    taille_condition_candidature:number,
    filename_piece_fournir:string,
    extension_piece_fournir:string,
    libelle_piece_fournir:string,
    code_piece_fournir:string,
    url_piece_fournir:string,
    path_piece_fournir:string,
    thumb_url_piece_fournir:string,
    thumb_path_piece_fournir:string,
    nom_personalise_piece_fournir:string,
    taille_piece_fournir:number
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
}
interface Attache_recherche_type_concours{
    id:number,
    filename_condition_candidature:string,
    extension_condition_candidature:string,
    libelle_condition_candidature:string,
    code_condition_candidature:string,
    url_condition_candidature:string,
    path_condition_candidature:string,
    thumb_url_condition_candidature:string,
    thumb_path_condition_candidature:string,
    nom_personalise_condition_candidature:string,
    taille_condition_candidature:number,
    filename_piece_fournir:string,
    extension_piece_fournir:string,
    libelle_piece_fournir:string,
    code_piece_fournir:string,
    url_piece_fournir:string,
    path_piece_fournir:string,
    thumb_url_piece_fournir:string,
    thumb_path_piece_fournir:string,
    nom_personalise_piece_fournir:string,
    taille_piece_fournir:number
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
}
interface Assistant_chef_clinique_type_concours{
    id:number,
    filename_condition_candidature:string,
    extension_condition_candidature:string,
    libelle_condition_candidature:string,
    code_condition_candidature:string,
    url_condition_candidature:string,
    path_condition_candidature:string,
    thumb_url_condition_candidature:string,
    thumb_path_condition_candidature:string,
    nom_personalise_condition_candidature:string,
    taille_condition_candidature:number,
    filename_piece_fournir:string,
    extension_piece_fournir:string,
    libelle_piece_fournir:string,
    code_piece_fournir:string,
    url_piece_fournir:string,
    path_piece_fournir:string,
    thumb_url_piece_fournir:string,
    thumb_path_piece_fournir:string,
    nom_personalise_piece_fournir:string,
    taille_piece_fournir:number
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


const Conditionscandidature: React.FC<ConditionscandidatureProps> = ({ concourslance , bg_color }) => {
  
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  
  const user = usePage().props.auth.user;

  useEffect(()=>{
    if (user) {
      setIsAuthModalOpen(false)
    }
  },[user])


  return (
    <div className="">
        
        <div className= {` bg-slate-100 py-4 px-4 md:px-0 ${bg_color} `} >
            
            <div className=' mx-auto flex flex-col md:flex-row items-center justify-start gap-4 md:gap-6 py-3 '>
                <div className=' bg-white py-4 px-4 ms-2 md:ms-4 rounded-md  shadow-xl'>
                    <span className=' text-3xl  '><BsBuildingFill/></span>
                </div>
                <div>
                    <div className=' mb-4 '>
                        <h1 className=' text-sm md:text-lg font-normal '>RECRUTEMENT - MINISTERE DE L'ENSEIGNEMENT SUPERIEUR ET DE LA RECHERCHE SCIENTIFIQUE</h1>
                    </div>
                    {
                      concourslance.procedure_inscription &&
                      <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.procedure_inscription.url}`} target='_blank' className=' text-[14px]  inline-flex items-center  font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer flex-row '><span className=' '> <span><BiSolidFilePdf size={20} /></span> </span> PROCEDURE D'INSCRIPTION RECRUTEMENT {( concourslance.typesession && concourslance.typesession.code=="S1") && `SESSION ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `SESSION COMPLEMENTAIRE ${concourslance.anneeconcours}` } </a>
                    }
                    <br/>
                    <div className=' flex flex-col md:flex-row  items-center justify-start'>
                        <span> <span className='text-[14px] font-bold font-arial text-red-500 decoration-solid cursor-default inline-flex flex-row items-center ' > CONDITIONS DE CANDIDATURE ET PIECES A FOURNIR {( concourslance.typesession && concourslance.typesession.code=="S1") && `SESSION ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `SESSION COMPLEMENTAIRE ${concourslance.anneeconcours}` } : </span> </span>
                        <span className=' flex flex-row items-center'> 
                          {
                            ( concourslance.assistant_condition_candidature && concourslance.assistant_condition_candidature.code ) && 
                            <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_condition_candidature.url}`} target='_blank' className=' text-[14px] font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer inline-flex flex-row items-center gap-1 ' > <span className=' '> <span><BiSolidFilePdf size={20} /></span> </span> CONDITION ASSISTANTS</a>
                          }
                           
                          <span className='text-xl font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer mx-2 ' >/ </span> 
                        </span>
                        <span> 
                          {
                            ( concourslance.assistant_piece_fournir && concourslance.assistant_piece_fournir.code ) && 
                            <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_piece_fournir.url}`} target='_blank' className='text-[14px] font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer inline-flex flex-row items-center ' > <span> <span><BiSolidFilePdf size={20} /></span> </span> PIECES A FOURNIR ASSISTANTS</a>
                          }
                        </span>
                    </div>
                    <div className=' flex flex-col md:flex-row  items-center justify-end  '>
                        <span className=' flex flex-row items-center'>
                          {
                            ( concourslance.attache_recherche_condition_candidature && concourslance.attache_recherche_condition_candidature.code ) && 
                            <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.attache_recherche_condition_candidature.url }`} target='_blank' className='text-[14px] font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer inline-flex flex-row items-center ' > <span> <span><BiSolidFilePdf size={20} /></span> </span> CONDITION ATTACHE DE RECHERCHE </a>
                          }  
                          <span className='text-xl font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer mx-2 ' >/ </span> 
                        </span>
                        <span> 
                          {
                            ( concourslance.attache_recherche_piece_fournir && concourslance.attache_recherche_piece_fournir.code ) && 
                            <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.attache_recherche_piece_fournir.url }`} target='_blank' className='text-[14px] font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer inline-flex flex-row items-center ' > <span> <span><BiSolidFilePdf size={20} /></span> </span> PIECES A FOURNIR ATTACHE DE RECHERCHE </a>
                          }  
                        </span>
                    </div> 
                    <div className=' flex flex-col md:flex-row  items-center justify-end'>
                       
                        <span className=' flex flex-row items-center'>
                          {
                            ( concourslance.assistant_chef_clinique_condition_candidature && concourslance.assistant_chef_clinique_condition_candidature.code ) && 
                            <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_chef_clinique_condition_candidature.url}`} target='_blank' className='text-[14px] font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer inline-flex flex-row items-center ' > <span> <span><BiSolidFilePdf size={20} /></span> </span> CONDITION ASSISTANT CHEF CLINIQUE </a>
                          }  
                          <span className='text-xl font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer mx-2 ' >/ </span> 
                        </span>
                        <span> 
                          {
                            ( concourslance.attache_recherche_piece_fournir && concourslance.attache_recherche_piece_fournir.code ) && 
                            <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.attache_recherche_piece_fournir.url }`} target='_blank' className='text-[14px] font-bold font-arial text-red-500 hover:underline decoration-solid cursor-pointer inline-flex flex-row items-center ' > <span> <span><BiSolidFilePdf size={20} /></span> </span> PIECES A FOURNIR ASSISTANT CHEF CLINIQUE </a>
                          }  
                        </span>

                    </div> 
                </div>
            </div>
            
        </div>
        
    </div>
  );
};

export default Conditionscandidature;