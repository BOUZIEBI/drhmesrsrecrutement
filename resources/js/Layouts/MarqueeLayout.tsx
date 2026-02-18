import React, { useState } from 'react';


interface PropsMarquee{
  concourslance:Concourslance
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


const Marquee: React.FC<PropsMarquee> = ({ concourslance }) => {
  let text="RECRUTEMENT SESSION COMPLEMENTAIRE 2025"
  const [defilText, setDefilText] = React.useState(text.length);
  let taille=(36);

  return (
    <div className=" py-0 bg-gray-200 ">
     
      <div className="relative overflow-hidden bg-gray-200 w-full mx-0 mr-0 mb-0 py-2 ">
        <div className="flex animate-marquee-slow whitespace-nowrap py-4">
       
            <div className="flex items-center ">
              <a href='/recrutementsuperieur/infos-importantes' className=' text-lg lg:text-2xl hover:underline text-red-600 font-arial font-extrabold mx-0'>
                RECRUTEMENT {( concourslance.typesession && concourslance.typesession.code=="S1") && `SESSION ${concourslance.anneeconcours}` } {( concourslance.typesession && concourslance.typesession.code=="SC") && `SESSION COMPLEMENTAIRE ${concourslance.anneeconcours}` }
              </a>
            </div>
         
        </div>
      </div>

      <style >{`
      
        @keyframes marquee-slow {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-${defilText+15}%);
          }
        }

        .animate-marquee-slow {
          animation: marquee-slow 17s linear infinite;
        }

      `}</style>
    </div>
  );
};

export default Marquee;