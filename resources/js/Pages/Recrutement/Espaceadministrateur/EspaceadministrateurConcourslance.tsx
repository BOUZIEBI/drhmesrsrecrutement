import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, CircleCheckBig, Upload } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaCheck, FaCog, FaDatabase, FaDownload, FaFileImport, FaFolder, FaGraduationCap, FaHome, FaPencilAlt, FaPlus, FaUserFriends, FaUsers } from 'react-icons/fa';
import { FaHouse, FaPenToSquare } from "react-icons/fa6";
import { FaFilePen } from 'react-icons/fa6';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import { BiSolidFilePdf } from 'react-icons/bi';
import { FaTimes } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";
import { FaCalendarTimes } from "react-icons/fa";
import { formatDatetimeString, formatFrenchDate } from '@/utils/FonctionUtils';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsEspaceadministrateurconcours{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  typesessions:Typesession[],
  resultat_enregistrement_concours_lance:string,
  concoursrecemmentlance:Concourslance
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
    photocandidat:Photocandidat_data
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

interface Typesession{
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

interface Pays{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Sessionrecrutement{
    id:number,
    libelle:string,
    code:string,
    datedebut:string,
    datefin:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
    typesession:Typesession
}

interface Typesession{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Typeconcours{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Naturepiece {
  id:number;
  code: string;
  libelle: string;
}

interface Concourslance{
    id:number,
    anneeconcours:string,
    libelle:string,
    code:string,
    typesession:Typesession,
    assistant_type_concours:Assistant_type_concours,
    attache_recherche_type_concours:Attache_recherche_type_concours,
    assistant_chef_clinique_type_concours:Assistant_chef_clinique_type_concours,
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

    date_lancement_concours:string,
    date_debut_inscription:string,
    date_fin_inscription:string,
    site_inscription:string,
    date_debut_reception_dossier:string,
    date_fin_reception_dossier:string,
    site_reception_dossier:string,
    date_debut_entretien:string,
    date_fin_entretien:string,
    site_entretien:string,
    date_debut_deliberation:string,
    date_fin_deliberation:string,
    site_deliberation:string,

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

interface SelectedFile {
  file: File;
  width: number | null;
  height: number | null;
  preview: string | null;
}

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , typeconcours , typesessions , resultat_enregistrement_concours_lance,concoursrecemmentlance }:PropsEspaceadministrateurconcours) {

    console.log(concoursrecemmentlance);
    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    useEffect(()=>{
        if (resultat_enregistrement_concours_lance=="SUCCES") {
            notify_success_message("Concours lancé avec succès")
        }else if(resultat_enregistrement_concours_lance=="ECHEC"){
            notify_message("Echec de lancement de concours")
        }
    },[utilisateurConnecte,resultat_enregistrement_concours_lance])
                
    const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
    const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
    const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);

    const [titre_modal, setTitre_modal]=useState("");
    const [libelle_supression, setLibelle_supression]=useState("")
    const [nom_fichier_supprime, setNom_fichier_supprime]=useState('')
    const [code_fichier_supprime, setCode_fichier_supprime]=useState("");
    const [showModal, setShowModal]=useState(false)

    useMemo(() => {
        return  utilisateurConnecte.role.menuitems.map(item =>{
            if (item.groupeitem.code=="PARAMETRAGE") {
                setAcces_parametrage_groupe(true)
            }
            if (item.groupeitem.code=="TABLEAUBORD") {
                setAcces_tableaubord_groupe(true)
            }
            if (item.groupeitem.code=="ADMINISTRATION") {
                setAcces_administration_groupe(true)
            }
        });
    }, [utilisateurConnecte]);

  const [searchConcours, setSearchConcours]=useState('');
  const [searchTermConcours, setSearchTermConcours]=useState('');
  const [selectedConcours, setSelectedConcours] = useState<Typesession | null>(null);
  const [isOpenConcours, setIsOpenConcours] = useState(false);
  const dropdownConcoursRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
          if (dropdownConcoursRef.current && !dropdownConcoursRef.current.contains(event.target as Node)) { 
            setIsOpenConcours(false)
            setSearchConcours('')
          }
    };
  
    if (isOpenConcours) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };

  }, [isOpenConcours]);

  
  const filteredConcours = useMemo(() => {
    return typesessions.filter(item =>
      item.libelle.toLowerCase().includes(searchTermConcours.toLowerCase()) 
    );
  }, [searchTermConcours]);
  
  const procedure_inscription_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_procedure_inscription_File, setSelected_procedure_inscription_File]=useState<SelectedFile | null>(null);
  const handle_procedure_inscription_ButtonClick = () => {
    procedure_inscription_fileInputRef.current?.click();
  };

  const assistants_condition_candidature_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_assistants_condition_candidature_File, setSelected_assistants_condition_candidature_File]=useState<SelectedFile | null>(null);
  const handle_assistants_condition_candidature_ButtonClick = () => {
    assistants_condition_candidature_fileInputRef.current?.click();
  };

  const assistants_piece_fournir_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_assistants_piece_fournir_File, setSelected_assistants_piece_fournir_File]=useState<SelectedFile | null>(null);
  const handle_assistants_piece_fournir_ButtonClick = () => {
    assistants_piece_fournir_fileInputRef.current?.click();
  };

  const attaches_recherche_condition_candidature_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_attaches_recherche_condition_candidature_File, setSelected_attaches_recherche_condition_candidature_File]=useState<SelectedFile | null>(null);
  const handle_attaches_recherche_condition_candidature_ButtonClick = () => {
    attaches_recherche_condition_candidature_fileInputRef.current?.click();
  };

  const attaches_recherche_piece_fournir_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_attaches_recherche_piece_fournir_File, setSelected_attaches_recherche_piece_fournir_File]=useState<SelectedFile | null>(null);
  const handle_attaches_recherche_piece_fournir_ButtonClick = () => {
    attaches_recherche_piece_fournir_fileInputRef.current?.click();
  };

  
  const assistants_chef_clinique_condition_candidature_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_assistants_chef_clinique_condition_candidature_File, setSelected_assistants_chef_clinique_condition_candidature_File]=useState<SelectedFile | null>(null);
  const handle_assistants_chef_clinique_condition_candidature_ButtonClick = () => {
    assistants_chef_clinique_condition_candidature_fileInputRef.current?.click();
  };

  const assistants_chef_clinique_piece_fournir_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_assistants_chef_clinique_piece_fournir_File, setSelected_assistants_chef_clinique_piece_fournir_File]=useState<SelectedFile | null>(null);
  const handle_assistants_chef_clinique_piece_fournir_ButtonClick = () => {
    assistants_chef_clinique_piece_fournir_fileInputRef.current?.click();
  };

  const communique_periode_entretien_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_communique_periode_entretien_File, setSelected_communique_periode_entretien_File]=useState<SelectedFile | null>(null);
  const handle_communique_periode_entretien_ButtonClick = () => {
    communique_periode_entretien_fileInputRef.current?.click();
  };

  const liste_ue_fondamentale_assistants_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_liste_ue_fondamentale_assistants_File, setSelected_liste_ue_fondamentale_assistants_File]=useState<SelectedFile | null>(null);
  const handle_liste_ue_fondamentale_assistants_ButtonClick = () => {
    liste_ue_fondamentale_assistants_fileInputRef.current?.click();
  };
  const liste_ue_fondamentale_attaches_recherche_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_liste_ue_fondamentale_attaches_recherche_File, setSelected_liste_ue_fondamentale_attaches_recherche_File]=useState<SelectedFile | null>(null);
  const handle_liste_ue_fondamentale_attaches_recherche_ButtonClick = () => {
    liste_ue_fondamentale_attaches_recherche_fileInputRef.current?.click();
  };
  const liste_ue_fondamentale_assistants_chef_clinique_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_liste_ue_fondamentale_assistants_chef_clinique_File, setSelected_liste_ue_fondamentale_assistants_chef_clinique_File]=useState<SelectedFile | null>(null);
  const handle_liste_ue_fondamentale_assistants_chef_clinique_ButtonClick = () => {
    liste_ue_fondamentale_assistants_chef_clinique_fileInputRef.current?.click();
  };
  const guide_notation_entretien1_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_guide_notation_entretien1_File, setSelected_guide_notation_entretien1_File]=useState<SelectedFile | null>(null);
  const handle_guide_notation_entretien1_ButtonClick = () => {
    guide_notation_entretien1_fileInputRef.current?.click();
  };
  const guide_notation_entretien2_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_guide_notation_entretien2_File, setSelected_guide_notation_entretien2_File]=useState<SelectedFile | null>(null);
  const handle_guide_notation_entretien2_ButtonClick = () => {
    guide_notation_entretien2_fileInputRef.current?.click();
  };
  const document_derniere_minute1_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_document_derniere_minute1_File, setSelected_document_derniere_minute1_File]=useState<SelectedFile | null>(null);
  const handle_document_derniere_minute1_ButtonClick = () => {
    document_derniere_minute1_fileInputRef.current?.click();
  };
  const document_derniere_minute2_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_document_derniere_minute2_File, setSelected_document_derniere_minute2_File]=useState<SelectedFile | null>(null);
  const handle_document_derniere_minute2_ButtonClick = () => {
    document_derniere_minute2_fileInputRef.current?.click();
  };

  
  const notify_message= (errorMessage:string) =>toast.error(errorMessage, {
    style: {
      border: '1px solid #FF0000',
      padding: '5px',
      color: '#FFFFFF',
      background:'#FF0000'
    },
    iconTheme: {
      primary: '#A40404FF',
      secondary: '#FFFAEE', 
    },
  });

  const notify_success_message= (successMessage:string) =>toast.custom((t) => (
    <div
      className={`${
        t.visible ? 'animate-custom-enter' : 'animate-custom-leave'
      } max-w-md w-full bg-green-600 shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
    >
      <div className="flex-1 w-0 p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 pt-0.5">
            <CircleCheckBig size={20} color='white'  fontWeight={900} />
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-white">
              {successMessage}
            </p>
          
          </div>
        </div>
      </div>
      <div className="flex border-l border-gray-200">
        <button
          onClick={() => toast.dismiss(t.id)}
          className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm text-white hover:text-white font-bold focus:outline-none focus:ring-2 focus:ring-white"
        >
          <X/>
        </button>
      </div>
    </div>
  ))

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
        <div><Toaster  position="top-center" reverseOrder={false} /></div>   
        {/* Header fixe */}
        <HeadermainEspacecompte utilisateurConnecte={utilisateurConnecte} titrerecrutement='CONCOURS DE RECRUTEMENT' soustitrerecrutement='Session Complémentaire 2025' />

      <div className="flex pt-16 h-full overflow-hidden">
        {/* Aside fixe à gauche */}
        <div className=" hidden lg:block ">
          <AsidemainEspacecompte utilisateurConnecte={utilisateurConnecte} currentPage={currentPage} />
        </div>

        {/* Contenu principal */}
        <main
          className={`flex-1 lg:ml-16 overflow-auto transition-all duration-300 bg-slate-100 ${
            isSidebarOpen ? " lg:ml-[18rem] " : " lg:ml-16"
          }`}
        >
          <div className=" min-h-screen flex flex-col justify-between ">
            <div className=" p-8 ">
              
                <div className="grid grid-cols-1 mb-8">
                    <div
                        className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4"
                    >
                        <div className=" bg-white p-4 shadow-card rounded-lg flex items-center justify-center mb-4">
                          <FaGraduationCap className="w-6 h-6 md:w-10 md:h-10 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                               Gestion des concours
                            </h3>
                            <p className="text-gray-400 text-sm">
                              Planifier un concours 
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className=" mb-8 " >

                    <div className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Concours lancé
                        </h3>
                        <div className="grid grid-cols-1 mb-6" >
                            
                            
                            <div className=' flex flex-row items-center justify-end gap-3 '>
                                <a href='/recrutementsuperieur/espace-administrateur/lancer-concours' className={ ' bg-blue-300 text-sm font-normal py-2 px-4 rounded-md shadow-sm hover:bg-blue-500 hover:text-white '}>Lancer un concours</a>
                            </div>
                            {
                              concoursrecemmentlance && 
                              <div className=' border border-gray-300 shadow-sm py-2 px-2 md:px-4 rounded-md mt-8 '>
                                
                                <div className=' mb-2 '>
                                    <label className=' text-sm text-gray-800 font-normal uppercase '> Concours : </label>
                                    <span className=' text-sm text-[#FFAC1C] font-semibold uppercase '> Recrutement {concoursrecemmentlance.typesession.code=="S1" && "SESSION "+concoursrecemmentlance.anneeconcours} {concoursrecemmentlance.typesession.code=="SC" && "SESSION COMPLEMENTAIRE "+concoursrecemmentlance.anneeconcours} </span>
                                </div>
                                <div className='flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> Date de lancement du concours : </label>
                                  <span className=' text-sm  text-[#FFAC1C] font-semibold '> { ( concoursrecemmentlance.date_lancement_concours ) ? <span className=' flex flex-row items-center justify-start gap-2'> <FaCalendarAlt size={20} color='green' /> <span className=' text-gray-900 '> { formatFrenchDate(concoursrecemmentlance.date_lancement_concours)} - {formatFrenchDate(concoursrecemmentlance.date_lancement_concours)} </span> </span>  : <span> <FaCalendarTimes size={20} color='red' /> </span> }  </span>
                                </div>
                                <div className=' mb-2 flex flex-row items-center justify-start gap-1 '>
                                    <label className=' text-sm text-gray-800 font-normal uppercase '> Procedure d'inscription : </label>
                                    <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.procedure_inscription?concoursrecemmentlance.procedure_inscription.url:""}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> {concoursrecemmentlance.procedure_inscription?<span><BiSolidFilePdf size={24} /></span>:<span> <FaTimes size={20} color='red' /></span>} </a>
                                </div>
                                
                                {
                                    concoursrecemmentlance.assistant_type_concours &&
                                    <div>
                                        <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                            <label className=' text-sm text-gray-800 font-normal uppercase '> Condition de candidature ASSISTANTS : </label>
                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_type_concours.url_condition_candidature}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> <span><BiSolidFilePdf size={24} /></span> </a>
                                        </div>
                                        <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                            <label className=' text-sm text-gray-800 font-normal uppercase '> Pièces a fournir ASSISTANTS : </label>
                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_type_concours.url_piece_fournir}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> <span><BiSolidFilePdf size={24} /></span> </a>
                                        </div>
                                    </div>
                                }
                                {
                                    concoursrecemmentlance.attache_recherche_type_concours &&
                                    <div>
                                        <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                            <label className=' text-sm text-gray-800 font-normal uppercase '> Condition de candidature ATTACHES DE RECHERCHE : </label>
                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.attache_recherche_type_concours.url_condition_candidature}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> <span><BiSolidFilePdf size={24} /></span> </a>
                                        </div>
                                        <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                            <label className=' text-sm text-gray-800 font-normal uppercase '> Pièces a fournir ATTACHES DE RECHERCHE : </label>
                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.attache_recherche_type_concours.url_piece_fournir}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> <span><BiSolidFilePdf size={24} /></span> </a>
                                       </div>
                                    </div>
                                }
                                {
                                    concoursrecemmentlance.assistant_chef_clinique_type_concours &&
                                    <div>
                                        <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                            <label className=' text-sm text-gray-800 font-normal uppercase '> Condition de candidature ASSISTANTS CHEF CLINIQUE : </label>
                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_chef_clinique_type_concours.url_condition_candidature}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> <span><BiSolidFilePdf size={24} /></span> </a>
                                        </div>
                                        <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                            <label className=' text-sm text-gray-800 font-normal uppercase '> Pièces a fournir ASSISTANTS CHEF DE CLINIQUE : </label>
                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_chef_clinique_type_concours.url_piece_fournir}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> <span><BiSolidFilePdf size={24} /></span> </a>
                                        </div>
                                    </div>
                                }
                                <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> Communiqué relatif à la periode des entretiens : </label>
                                  <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.communique_periode_entretien?concoursrecemmentlance.communique_periode_entretien.url:"#"}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> {concoursrecemmentlance.communique_periode_entretien?<span className=' text-sm hover:underline text-[#FFAC1C] font-semibold ' > <BiSolidFilePdf size={24} /> </span>:<span> <FaTimes size={20} color='red' /></span>} </a>

                                </div>
                                <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> Liste des UE fondamentales par discipline ASSISTANTS </label>
                                  <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_assistant?concoursrecemmentlance.liste_ue_fondamentale_assistant.url:"#"}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> {concoursrecemmentlance.liste_ue_fondamentale_assistant?<span className=' text-sm hover:underline text-[#FFAC1C] font-semibold ' > <BiSolidFilePdf size={24} /> </span>:<span> <FaTimes size={20} color='red' /></span>} </a>

                                </div>
                                <div className='flex flex-row items-center justify-start gap-1 mb-2'>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> Liste des UE fondamentales par discipline ATTACHES DE RECHERCHE </label>
                                  <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche?concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.url:"#"}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> {concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche?<span className=' text-sm hover:underline text-[#FFAC1C] font-semibold ' > <BiSolidFilePdf size={24} /> </span>:<span> <FaTimes size={20} color='red' /></span>} </a>
                                </div>
                                <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> Liste des UE fondamentales par discipline ASSISTANTS CHEF DE CLINIQUE </label>
                                  <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique?concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.url:"#"}`} target='_blank' className=' text-sm hover:underline text-[#FFAC1C] font-semibold '> {concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique?<span className=' text-sm hover:underline text-[#FFAC1C] font-semibold ' > <BiSolidFilePdf size={24} /> </span>:<span> <FaTimes size={20} color='red' /></span>} </a>
                                </div>
                                <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> RECEPTION DE DOSSIERS : </label>
                                  <span className=' text-sm  text-[#FFAC1C] font-semibold '> { ( concoursrecemmentlance.date_debut_reception_dossier &&  concoursrecemmentlance.date_fin_reception_dossier) ? <span className=' flex flex-row items-center justify-start gap-2'> <FaCalendarAlt size={20} color='green' /> <span className=' text-gray-900 '> { formatFrenchDate(concoursrecemmentlance.date_debut_reception_dossier)} - {formatFrenchDate(concoursrecemmentlance.date_fin_reception_dossier)} </span> </span>  : <span> <FaCalendarTimes size={20} color='red' /> </span> }  </span>
                                </div>
                                <div className=' flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> ENTRETIEN : </label>
                                  <span className=' text-sm  text-[#FFAC1C] font-semibold '> { ( concoursrecemmentlance.date_debut_entretien &&  concoursrecemmentlance.date_fin_entretien) ? <span className=' flex flex-row items-center justify-start gap-2'> <FaCalendarAlt size={20} color='green' /> <span className=' text-gray-900 '> { formatFrenchDate(concoursrecemmentlance.date_debut_entretien)} - {formatFrenchDate(concoursrecemmentlance.date_fin_entretien)} </span> </span>  : <span> <FaCalendarTimes size={20} color='red' /> </span> }  </span>
                                </div>
                                <div className='flex flex-row items-center justify-start gap-1 mb-2 '>
                                  <label className=' text-sm text-gray-800 font-normal uppercase '> DELIBERATION : </label>
                                  <span className=' text-sm  text-[#FFAC1C] font-semibold '> { ( concoursrecemmentlance.date_debut_deliberation &&  concoursrecemmentlance.date_fin_deliberation) ? <span className=' flex flex-row items-center justify-start gap-2'> <FaCalendarAlt size={20} color='green' /> <span className=' text-gray-900 '> { formatFrenchDate(concoursrecemmentlance.date_debut_deliberation)} - {formatFrenchDate(concoursrecemmentlance.date_fin_deliberation)} </span> </span>  : <span> <FaCalendarTimes size={20} color='red' /> </span> }  </span>
                                </div>
                                <div className=' flex flex-row items-center justify-start mt-4 mb-2 '>
                                  <a href={`/recrutementsuperieur/espace-administrateur/modifier-concours-lance/${concoursrecemmentlance.code}`} className={ ' bg-yellow-500 text-sm inline-flex items-center gap-2 py-2 px-4 rounded-md shadow-sm hover:bg-yellow-600 text-white font-bold '}> <FaPenToSquare size={16} /> Modifier</a>
                                </div>
                            </div>
                            }
                            
                            
                        </div>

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