import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronsLeft, Upload, ArrowRight, CircleCheckBig, Bold, TriangleAlert, EyeOff, Eye, ChevronDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import Conditionscandidature from '@/Layouts/ConditionscandidatureLayout';


interface Naturepiece {
  id:number;
  code: string;
  libelle: string;
}

interface Situationmatrimoniale{
  id:number;
  code: string;
  libelle: string;
}

interface Typerecrutement{
  id:number;
  code: string;
  libelle: string;
}

interface Emploi{
  id:number;
  code: string;
  libelle: string;
  grade: string;
}

interface Diplome{
  id:number;
  code: string;
  libelle: string;
}

interface Handicap{
  id:number;
  code: string;
  libelle: string;
}

interface FormErrors {
  id?:string;
  nom?: string;
  prenoms?: string;
  email?: string;
  role?: string;
  fonction?:string;
  sexe?: string;
  paysresidence?: string;
  lieuresidence?:string,
  datenaissance?:string,
  lieunaissance?:string,
  nationalite?:string,
  naturepieceidentite?:string,
  numeropiece?:string,
  situationmatrimoniale?:string,
  typerecrutement?:string,
  emploi?:string,
  datenomination?:string,
  matricule?:string,
  ministereinstitutiondorigine?:string,
  diplome?:string,
  dateobtentiondiplome?:string,
  paysobtentiondiplome?: string;
  themesoutenance?:string;
  ecoledelivrediplome?:string;
  nombrepublication?:string;
  affirmationhandicap?:string;
  handicap?:string;
  affirmationpostulationprecedente?:string;
  affirmationcandidaturevalidee?:string;
  numeroinscriptionsessionprecedente?:string;
  password?: string;
  confirmpassword?: string;
  telephone?: string;
  typeconcours?:string;
  domainereesao?:string;
  discipline?:string;
  specialite?:string;
}

interface Candidatsessionprecedente{
  id: number;
  nom: string;
  prenoms: string;
  code: string;
  matricule: string;
  telephone:string;
  email: string;
  datenaissance:string;
  lieunaissance:string;
  sexe: string;
  statut:number,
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

interface Typediplome{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Specialite{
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

interface Nationalite{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}


interface UserData {
  id:string;
  nom: string;
  prenoms: string;
  email: string;
  role: Role;
  sexe: string;
  paysresidence: Pays;
  lieuresidence:string,
  datenaissance:string,
  lieunaissance:string,
  nationalite:Nationalite,
  naturepieceidentite:Naturepiece,
  numeropiece:string,
  situationmatrimoniale:Situationmatrimoniale,
  typerecrutement:Typerecrutement,
  emploi:Emploi,
  fonction:string;
  datenomination:string,
  matricule:string,
  ministereinstitutiondorigine:string,
  diplome:string,
  dateobtentiondiplome:string,
  paysobtentiondiplome: Pays;
  themesoutenance:string;
  ecoledelivrediplome:string;
  nombrepublication:string;
  affirmationhandicap:string;
  handicap:Handicap;
  affirmationpostulation:string;
  affirmationcandidaturevalidee:string;
  numeroinscriptionsessionprecedente:string;
  telephone: string;
  typeconcours:Typeconcours;
  domainereesao:Domainereesao;
  discipline:Discipline;
  specialite:Specialite;
  typediplome:Typediplome;
  inscription:Inscription_;
}

interface PostulationautreconcoursProps {
  utilisateurConnecte:User,
  utilisateurData:UserData,
  naturepieceidentites:Naturepiece[],
  situationmatrimoniales:Situationmatrimoniale[],
  typerecrutements:Typerecrutement[],
  emplois:Emploi[],
  handicaps:Handicap[],
  candidatsessionprecedentes:Candidatsessionprecedente[],
  typeconcours:Typeconcours[],
  pays:Pays[],
  nationalites:Nationalite[],
  typediplomes:Typediplome[],
  currentPage:string,
  resultat_modification_informations:string,
  listepostulations:Postulation[],
  concourslance:Concourslance
}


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
    inscription:Inscription;
    role:Role,
    photocandidat:Photocandidat_data;
}

interface ModifyFormData {
    id:string;
    nom: string;
    prenoms: string;
    email: string;
    role: string;
    sexe: string;
    paysresidence: string;
    lieuresidence:string,
    datenaissance:string,
    lieunaissance:string,
    nationalite:string,
    naturepieceidentite:string,
    numeropiece:string,
    situationmatrimoniale:string,
    typerecrutement:string,
    emploi:string,
    fonction:string;
    datenomination:string,
    matricule:string,
    ministereinstitutiondorigine:string,
    diplome:string,
    dateobtentiondiplome:string,
    paysobtentiondiplome:string;
    themesoutenance:string;
    ecoledelivrediplome:string;
    nombrepublication:string;
    affirmationhandicap:string;
    handicap:string;
    affirmationpostulationprecedente:string;
    affirmationcandidaturevalidee:string;
    numeroinscriptionsessionprecedente:string;
    telephone: string;
    typeconcours:string;
    domainereesao:string;
    discipline:string;
    specialite:string;
}

interface Inscription_{
  id:number,
  telephone_paiement:string,
  code:string,
  codecandidat:string,
  cree_par:string,
  cree_le:string,
  modifie_par:string,
  modifie_le:string,
  mode:number,
  is_active:number,
  postulations:Postulation[]
}

interface Photocandidat_data{
  id:number,
  filename:string,
  extension:string,
  code:string,
  url:string,
  path:string,
  thumb_url:string,
  thumb_path:string,
  taille:number,
  cree_par:string,
  cree_le:string,
  modifie_par:string,
  modifie_le:string, 
  mode:number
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

interface Inscription_{
  id:number,
  telephone_paiement:string,
  code:string,
  codecandidat:string,
  cree_par:string,
  cree_le:string,
  modifie_par:string,
  modifie_le:string,
  mode:number,
  is_active:number,
  postulations:Postulation[]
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

}

interface ImageInfo {
  width: number;
  height: number;
  size: number;
  format: string;
  name: string;
  preview: string;
}

interface Menuitem{
    id:number,
    libelle:string,
    code:string,
    path:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    groupeitem:Groupeitem
}

interface Groupeitem{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}

interface Role{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    menuitems:Menuitem[]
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
    postulations:Postulation_[]
}

interface Postulation_{
  id:number,
  ordre:number,
  code:string,
  specialite:Specialite,
  statutcandidature:Statutcandidature
}
interface Statutcandidature{
  id:string;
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


export default function Index({ utilisateurConnecte , utilisateurData , naturepieceidentites , situationmatrimoniales , typerecrutements , emplois , handicaps , candidatsessionprecedentes , typeconcours , pays , nationalites , typediplomes , currentPage , resultat_modification_informations , concourslance }:PostulationautreconcoursProps) {
  
  console.log(utilisateurConnecte);
  const user = usePage().props.auth.user;

  const { ajouterSidebarOpen , isSidebarOpen }=useStore()

  const [showTooltip, setShowTooltip] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [title_lien, setTitle_lien]=useState('');

  const [modifierInformationsPostulation_1, setModifierInformationsPostulation_1]=useState<boolean>(true)
  const [modifierInformationsPostulation_2, setModifierInformationsPostulation_2]=useState<boolean>(true)

  const mouseEnterpostulationChange=(codepostulation:string)=>{
    setData('cp',codepostulation)
  }

  const modifierunepostulation=()=>{
    get(route('espacecandidat.modifier.unepostulation'));
    ///recrutementsuperieur/espace-candidat/modifier-une-postulation
  }

  const mouseEnterChange=(text_lien:string)=>{
    setShowTooltip(true)
    setTitle_lien(text_lien)
  }

    useEffect(()=>{
      ajouterSidebarOpen(false)
    },[utilisateurConnecte])

    useEffect(()=>{
       
        if (utilisateurConnecte.inscription) {
          utilisateurConnecte.inscription.postulations.map((item)=>{
            if (item.ordre==1) {
              if (item.statutcandidature.code=="REINITIALISERCONTROLEUR" || item.statutcandidature.code=="INSCRIT") {
                setModifierInformationsPostulation_1(true)
              }else{
                setModifierInformationsPostulation_1(false)
              }
            }else if(item.ordre==2){
              if (item.statutcandidature.code=="REINITIALISERCONTROLEUR" || item.statutcandidature.code=="INSCRIT") {
                setModifierInformationsPostulation_2(true)
              }else{
                setModifierInformationsPostulation_2(false)
              }
              
            }
            
          })
        }
        
    },[utilisateurConnecte])
    

  const [liste_postulations , setListe_postulations]=useState<Postulation[]>([{
      id:0,
      ordre:0,
      code:"",
      specialite:{
        id:0,
        libelle:"",
        code:"",
        cree_par:"",
        cree_le:"",
        modifie_par:"",
      },
      typeconcours:{
        id:0,
        libelle:"",
        code:"",
        cree_par:"",
        cree_le:"",
        modifie_par:"",
      },
      domainereesao:{
        id:0,
        libelle:"",
        code:"",
        cree_par:"",
        cree_le:"",
        modifie_par:"",
      },
      discipline:{
        id:0,
        libelle:"",
        code:"",
        cree_par:"",
        cree_le:"",
        modifie_par:"",
      },
       
      telephone_paiement:"",
      codepaiement:"",
      payspaiement:{
          id:0,
          libelle:"",
          code:"",
          cree_par:"",
          cree_le:"",
          modifie_par:"",
      },
      moyenpaiement:{
          id:0,
          libelle:"",
          code:"",
          cree_par:"",
          cree_le:"",
          modifie_par:"",
      },
      montantpaye:0,
      etatpaiement:0,
  }])
  
  useEffect(()=>{
    setListe_postulations(utilisateurData.inscription.postulations)
   
  },[utilisateurData])

    const [isLoading, setIsLoading]=useState(false)
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

   const { data, setData, get, errors, processing , reset } = useForm<{
        cp:string,
    }>({
        cp: "",
    });

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100 ">
      <div><Toaster  position="top-center" reverseOrder={false} /></div>   
      {/* Header fixe */}
        <HeadermainEspacecompte utilisateurConnecte={utilisateurConnecte} titrerecrutement='CONCOURS DE RECRUTEMENT' soustitrerecrutement='Session Complémentaire 2025' />

      {/* Tooltip personnalisé avec fond noir */}
      { ( showTooltip && !isSidebarOpen) && (
      <div
        className="fixed bg-black text-white px-3 py-2 rounded text-sm pointer-events-none z-50"
        style={{
          left: `${position.x + 20}px`,
          top: `${position.y + 0}px`,
        }}
      >
        {title_lien}
      </div>
      )}

      <div className="flex pt-16 h-full overflow-hidden">
        {/* Aside fixe à gauche */}
        <div className=" hidden lg:block ">
          <AsidemainEspacecompte utilisateurConnecte={utilisateurConnecte} currentPage={currentPage} />
        </div>

        {/* Contenu principal */}
        <main
          className={`flex-1 lg:ml-16 overflow-x-hidden transition-all duration-300 bg-slate-100 ${
            isSidebarOpen ? " lg:ml-[18rem] " : " lg:ml-16"
          }`}
        >
          <div className=" h-full ">
            <div className=" m-auto px-8 py-8 md:mb-16 2xl:mb-32 ">
              
                <div className="grid grid-cols-1 mb-8">
                  <Conditionscandidature bg_color='bg-slate-50' concourslance={concourslance} />
                </div>

                <div className=" mb-8 bg-white shadow-lg p-4 md:p-8 " >
                    
                    <div className=' pb-2 pt-4 border-b border-b-gray-300 text-[14px] text-gray-700 font-bold font-arial mb-10 '>
                        <p className=' mb-2 font-arial font-extrabold text-gray-600 uppercase '>Modifier mes postulations</p>         
                    </div>

                    <h3 className=" text-[10px] md:text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                        LISTE DES POSTULATIONS - <span className=' text-red-500 font-extrabold '> {liste_postulations.length} POSTULATIONS </span>
                    </h3>

                     <div className=' grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 '>
                        {
                            liste_postulations.map((item,index)=>(
                                <div onMouseEnter={() => mouseEnterpostulationChange(item.code)} key={index} className=' border border-gray-300 rounded-lg shadow-sm hover:shadow-md p-4 '>
                                    <p className=' mb-2 text-gray-800 text-sm font-bold '>N° {item.ordre}</p>
                                    <div className=' text-sm text-gray-500 '>
                                        <div className=' mb-2 ' > <span>Type de concours : </span> <span className=' text-gray-600 font-bold '> {item.typeconcours.libelle} </span> </div>
                                        <div  className=' mb-2 ' > <span>Domaine REESAO : </span> <span className=' text-gray-600 font-bold ' > {item.domainereesao.libelle} </span> </div>
                                        <div  className=' mb-2 ' > <span>Discipline : </span> <span className=' text-gray-600 font-bold ' > {item.discipline?item.discipline.libelle:""} </span> </div>
                                        <div  className=' mb-2 '> <span>Spécialité : </span> <span className=' text-gray-600 font-bold ' > {item.specialite?item.specialite.libelle:""} </span> </div>
                                        <div  className=' mb-2 ' > <span>Montant : </span> <span className=' text-gray-600 font-bold ' > {item.montantpaye} </span> </div>
                                        <div  className=' mb-2 ' > <span>Code Paiement : </span> <span className=' text-gray-600 font-bold ' > {item.codepaiement} </span> </div>
                                        <div  className=' mb-2 ' > <span>Etat Paiement : </span> <span className=' text-gray-600 font-bold ' > {item.etatpaiement==2 && "ECHEC"} {item.etatpaiement==1 && "SUCCES"} </span> </div>
                                    </div>
                                    {
                                      ( item.ordre==1 && modifierInformationsPostulation_1 ) &&
                                      <a
                                        href={`/recrutementsuperieur/espace-candidat/modifier-postulation/${item.code}`} 
                                        onClick={()=>modifierunepostulation()}
                                        className="text-white text-center block uppercase w-full bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-sm py-2 mt-4  mb-2"
                                      >
                                        Modifier              
                                      </a>
                                    }
                                    {
                                      ( item.ordre==2 && modifierInformationsPostulation_2 ) &&
                                      <a
                                        href={`/recrutementsuperieur/espace-candidat/modifier-postulation/${item.code}`}
                                        onClick={()=>modifierunepostulation()}
                                        className="text-white text-center block uppercase w-full bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-sm py-2 mt-4  mb-2"
                                      >
                                        Modifier              
                                      </a>
                                    }
                                </div>
                            ))
                        }
                        
                    </div>

                    
                </div>

            </div>
            <FootermainEspacecompte />

          </div>
        </main>
      </div>
    </div>
  );
}