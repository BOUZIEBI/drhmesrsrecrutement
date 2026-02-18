import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, CircleCheckBig, Upload } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaCheck, FaCog, FaDatabase, FaDownload, FaFileImport, FaFolder, FaGraduationCap, FaHome, FaPencilAlt, FaUserFriends, FaUsers } from 'react-icons/fa';
import { FaHouse, FaX } from "react-icons/fa6";
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import TextInput from '@/Components/TextInput';
import { Button } from '@headlessui/react';
import { formatDateString } from '@/utils/FonctionUtils';
import Modal from '@/Components/Modal';
import { Card, CardContent, CardHeader } from '@/Components/ui/card';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsEspaceadministrateurModificationconcours{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  typesessions:Typesession[],
  concoursrecemmentlance:Concourslance,
  resultat_retirer_documentconcours:string,
  resultat_modification_concours_lance:string,
  resultat_enregistrement_document_concours:string,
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

interface NewsFormData {
  id:string;
  concours:string;
  anneeconcours:string;
  statut_assistants:number;
  statut_attaches_recherche:number;
  statut_assistants_chef_clinique:number;


  date_lancement_concours:string;
  date_debut_inscription:string;
  date_fin_inscription:string;
  site_inscription:string;
  date_debut_reception_dossier:string;
  date_fin_reception_dossier:string;
  site_reception_dossier:string;
  date_debut_entretien:string;
  date_fin_entretien:string;
  site_entretien:string;
  date_debut_deliberation:string;
  date_fin_deliberation:string;
  site_deliberation:string;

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

    //assistant_type_concours:Assistant_type_concours,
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

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , typeconcours , typesessions , concoursrecemmentlance , resultat_retirer_documentconcours, resultat_modification_concours_lance ,resultat_enregistrement_document_concours }:PropsEspaceadministrateurModificationconcours) {

    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    const [isUpload_procedureinscription, setIsUpload_photocandidat]=useState(false)

    const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
    const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
    const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);

    const [concours_assistants_ouvert, setConcours_assistants_ouvert]=useState(false)
    const [concours_attaches_recherche_ouvert, setConcours_attaches_recherche_ouvert]=useState(false)
    const [concours_assistants_chef_clinique_ouvert, setConcours_assistants_chef_clinique_ouvert]=useState(false)

    const [isUpload_procedure_inscription, setIsUpload_procedure_inscription]=useState(false)
    const [isUpload_assistants_condition_candidature, setIsUpload_assistants_condition_candidature]=useState(false)
    const [isUpload_assistants_piece_fournir, setIsUpload_assistants_piece_fournir]=useState(false)

    const [isUpload_attaches_recherche_condition_candidature, setIsUpload_attaches_recherche_condition_candidature]=useState(false)
    const [isUpload_attaches_recherehe_piece_fournir, setIsUpload_attaches_recherche_piece_fournir]=useState(false)

    const [isUpload_assistants_chef_clinique_condition_candidature, setIsUpload_assistants_chef_clinique_condition_candidature]=useState(false)
    const [isUpload_assistants_chef_clinique_piece_fournir, setIsUpload_assistants_chef_clinique_piece_fournir]=useState(false)

    const [isUpload_communique_periode_entretien, setIsUpload_communique_periode_entretien]=useState(false)
    const [isUpload_liste_ue_fondamentale_assistants, setIsUpload_liste_ue_fondamentale_assistants]=useState(false)
    const [isUpload_liste_ue_fondamentale_attaches_recherche, setIsUpload_liste_ue_fondamentale_attaches_recherche]=useState(false)
    const [isUpload_liste_ue_fondamentale_assistants_chef_clinique, setIsUpload_liste_ue_fondamentale_assistants_chef_clinique]=useState(false)
    const [isUpload_guide_notation_entretien1, setIsUpload_guide_notation_entretien1]=useState(false)
    const [isUpload_guide_notation_entretien2, setIsUpload_guide_notation_entretien2]=useState(false)
    const [isUpload_document_derniere_minute1, setIsUpload_document_derniere_minute1]=useState(false)
    const [isUpload_document_derniere_minute2, setIsUpload_document_derniere_minute2]=useState(false)

    const [titre_modal, setTitre_modal]=useState("");
    const [libelle_supression, setLibelle_supression]=useState("")
    const [nom_fichier_supprime, setNom_fichier_supprime]=useState('')
    const [code_fichier_supprime, setCode_fichier_supprime]=useState("");
    const [showModal, setShowModal]=useState(false)


    const [formData, setFormData] = useState<NewsFormData>({
        id:"",
        concours:"",
        anneeconcours:"",
        statut_assistants:0,
        statut_attaches_recherche: 0,
        statut_assistants_chef_clinique: 0,

        date_lancement_concours:"",
        date_debut_inscription:"",
        date_fin_inscription:"",
        site_inscription:"",
        date_debut_reception_dossier:"",
        date_fin_reception_dossier:"",
        site_reception_dossier:"",
        date_debut_entretien:"",
        date_fin_entretien:"",
        site_entretien:"",
        date_debut_deliberation:"",
        date_fin_deliberation:"",
        site_deliberation:"",

    });
                
    const { data, setData, post, errors, processing , reset } = useForm<{
        id:string;
        concours:string;
        anneeconcours:string;
        procedure_inscription: File | null | string;
        statut_assistants:number;
        assistants_condition_candidature: File | null | string;
        assistants_piece_fournir: File | null | string;
        statut_attaches_recherche:number;
        attaches_recherche_condition_candidature: File | null | string;
        attaches_recherche_piece_fournir: File | null | string;
        statut_assistants_chef_clinique:number;
        assistants_chef_clinique_condition_candidature: File | null | string;
        assistants_chef_clinique_piece_fournir: File | null | string;
        communique_periode_entretien: File | null | string;
        liste_ue_fondamentale_assistants:  File | null | string;
        liste_ue_fondamentale_attaches_recherche:  File | null | string;
        liste_ue_fondamentale_assistants_chef_clinique:  File | null | string;
        guide_notation_entretien1: File | null | string;
        guide_notation_entretien2: File | null | string;
        document_derniere_minute1: File | null | string;
        document_derniere_minute2: File | null | string;

        date_lancement_concours:string;
        date_debut_inscription:string;
        date_fin_inscription:string;
        site_inscription:string;
        date_debut_reception_dossier:string;
        date_fin_reception_dossier:string;
        site_reception_dossier:string;
        date_debut_entretien:string;
        date_fin_entretien:string;
        site_entretien:string;
        date_debut_deliberation:string;
        date_fin_deliberation:string;
        site_deliberation:string;

    }>({
        id:"",
        concours:"",
        anneeconcours:"",
        procedure_inscription: null,
        statut_assistants:0,
        assistants_condition_candidature: null,
        assistants_piece_fournir: null,
        statut_attaches_recherche: 0,
        attaches_recherche_condition_candidature: null,
        attaches_recherche_piece_fournir: null,
        statut_assistants_chef_clinique: 0,
        assistants_chef_clinique_condition_candidature: null,
        assistants_chef_clinique_piece_fournir: null,
        communique_periode_entretien: null,
        liste_ue_fondamentale_assistants: null,
        liste_ue_fondamentale_attaches_recherche: null,
        liste_ue_fondamentale_assistants_chef_clinique: null,
        guide_notation_entretien1: null,
        guide_notation_entretien2: null,
        document_derniere_minute1: null,
        document_derniere_minute2: null,

        date_lancement_concours:"",
        date_debut_inscription:"",
        date_fin_inscription:"",
        site_inscription:"",
        date_debut_reception_dossier:"",
        date_fin_reception_dossier:"",
        site_reception_dossier:"",
        date_debut_entretien:"",
        date_fin_entretien:"",
        site_entretien:"",
        date_debut_deliberation:"",
        date_fin_deliberation:"",
        site_deliberation:"",

    });

    useEffect(()=>{
      if(resultat_modification_concours_lance=="SUCCES"){
        notify_success_message("Modification effectuée avec succès")
      }
      if(resultat_modification_concours_lance=="ECHEC"){
        notify_message("Echec de mise à jour des données")
      }
    },[resultat_modification_concours_lance, utilisateurConnecte])

    useEffect(()=>{
      if (resultat_enregistrement_document_concours) {
        if(resultat_enregistrement_document_concours=="ECHEC"){
          notify_message("Echec de mise à jour des données")
        }else{
          notify_success_message(resultat_enregistrement_document_concours)
        }
      }
    },[resultat_enregistrement_document_concours, utilisateurConnecte])
      
    const onCloseModal=()=>{
      setShowModal(false)
      return showModal
    }
    const supprimerFichier=()=>{
      router.get(`/recrutementsuperieur/espace-administrateur/supprimerdocumentconcours/${nom_fichier_supprime}/${code_fichier_supprime}`);
    }

    const handleDatelancementconcoursChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_lancement_concours',e.target.value)
    };

    const handleAnneeconcoursChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('anneeconcours',e.target.value)
    };

    const handleDatedebutinscriptionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_debut_inscription',e.target.value)
    };
    
    const handleDatefininscriptionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_fin_inscription',e.target.value)
    };
    
    const handleSiteinscriptionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('site_inscription',e.target.value);
    };
    
    const handleDatedebutreceptiondossierChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      
      setData('date_debut_reception_dossier',e.target.value)
    };

    const handleDatefinreceptiondossierChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_fin_reception_dossier',e.target.value)
    };

    const handleLieureceptiondossierChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('site_reception_dossier',e.target.value)
    };

    const handleDatedebutentretienChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_debut_entretien',e.target.value)
    };

    const handleDatefinentretienChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_fin_entretien',e.target.value)
    };

    const handleLieuentretienChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('site_entretien',e.target.value)
    };

    const handleDatedebutdeliberationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_debut_deliberation',e.target.value)
    };

    const handleDatefindeliberationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_fin_deliberation',e.target.value)
    };

    const handleLieudeliberationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('site_deliberation',e.target.value)
    };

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

  useEffect(()=>{
    if(resultat_retirer_documentconcours=="ECHEC"){
      notify_message("Echec de suppression de document")
    }else if(resultat_retirer_documentconcours){
      notify_success_message(resultat_retirer_documentconcours)
    }
  },[utilisateurConnecte,resultat_retirer_documentconcours])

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

  const retirerFichier_procedure_inscription_avant=()=>{
    setSelected_procedure_inscription_File(null)
    setIsUpload_procedure_inscription(false)
    setData('procedure_inscription',null)
  }

  const retirerFichier_assistants_condition_candidature_avant=()=>{
    setSelected_assistants_condition_candidature_File(null)
    setIsUpload_procedure_inscription(false)
    setData('procedure_inscription',null)
  }

  const retirerFichier_assistants_piece_fournir_avant=()=>{
    setSelected_assistants_piece_fournir_File(null)
    setIsUpload_assistants_piece_fournir(false)
    setData('assistants_piece_fournir',null)
  }

   const retirerFichier_attaches_recherche_condition_candidature_avant=()=>{
    setSelected_attaches_recherche_condition_candidature_File(null)
    setIsUpload_attaches_recherche_condition_candidature(false)
    setData('attaches_recherche_condition_candidature',null)
  }

  const retirerFichier_attaches_recherche_piece_fournir_avant=()=>{
    setSelected_attaches_recherche_piece_fournir_File(null)
    setIsUpload_attaches_recherche_piece_fournir(false)
    setData('attaches_recherche_piece_fournir',null)
  }

   const retirerFichier_assistants_chef_clinique_condition_candidature_avant=()=>{
    setSelected_assistants_chef_clinique_condition_candidature_File(null)
    setIsUpload_assistants_chef_clinique_condition_candidature(false)
    setData('assistants_chef_clinique_condition_candidature',null)
  }

  const retirerFichier_assistants_chef_clinique_piece_fournir_avant=()=>{
    setSelected_assistants_chef_clinique_piece_fournir_File(null)
    setIsUpload_assistants_chef_clinique_piece_fournir(false)
    setData('assistants_chef_clinique_piece_fournir',null)
  }
  const retirerFichier_communique_periode_entretien_avant=()=>{
    setSelected_communique_periode_entretien_File(null)
    setIsUpload_communique_periode_entretien(false)
    setData('communique_periode_entretien',null)
  }
  const retirerFichier_liste_ue_fondamentale_assistants_avant=()=>{
    setSelected_liste_ue_fondamentale_assistants_File(null)
    setIsUpload_liste_ue_fondamentale_assistants(false)
    setData('liste_ue_fondamentale_assistants',null)
  }
    const retirerFichier_liste_ue_fondamentale_attaches_recherche_avant=()=>{
        setSelected_liste_ue_fondamentale_attaches_recherche_File(null)
        setIsUpload_liste_ue_fondamentale_attaches_recherche(false)
        setData('liste_ue_fondamentale_attaches_recherche',null)
    }
    const retirerFichier_liste_ue_fondamentale_assistants_chef_clinique_avant=()=>{
        setSelected_liste_ue_fondamentale_assistants_chef_clinique_File(null)
        setIsUpload_liste_ue_fondamentale_assistants_chef_clinique(false)
        setData('liste_ue_fondamentale_assistants_chef_clinique',null)
    }
    const retirerFichier_guide_notation_entretien1_avant=()=>{
        setSelected_guide_notation_entretien1_File(null)
        setIsUpload_guide_notation_entretien1(false)
        setData('guide_notation_entretien1',null)
    }
    const retirerFichier_guide_notation_entretien2_avant=()=>{
        setSelected_guide_notation_entretien2_File(null)
        setIsUpload_guide_notation_entretien2(false)
        setData('guide_notation_entretien2',null)
    }
    const retirerFichier_document_derniere_minute1_avant=()=>{
        setSelected_document_derniere_minute1_File(null)
        setIsUpload_document_derniere_minute1(false)
        setData('document_derniere_minute1',null)
    }
    const retirerFichier_document_derniere_minute2_avant=()=>{
        setSelected_document_derniere_minute2_File(null)
        setIsUpload_document_derniere_minute2(false)
        setData('document_derniere_minute2',null)
    }
    
    const filteredConcours = useMemo(() => {
        return typesessions.filter(item =>
        item.libelle.toLowerCase().includes(searchTermConcours.toLowerCase()) 
        );
    }, [searchTermConcours]);
  

    const handleSelectConcours = (type: Typesession) => {
        setSelectedConcours(type)
        setData('concours',type.id.toString())
        setIsOpenConcours(false)
        setSearchConcours('');
        setSearchTermConcours('')
    };

    const handleClearConcours = () => {
        setSelectedConcours(null);
        setSearchTermConcours('');
        setData('concours','')
    };

    const procedure_inscription_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_procedure_inscription_File, setSelected_procedure_inscription_File]=useState<SelectedFile | null>(null);
    const handle_procedure_inscription_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
          method: 'get',
          data: {
            doc: "procedure_inscription",
        },
      })
      //procedure_inscription_fileInputRef.current?.click();
    };

    const assistants_condition_candidature_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_assistants_condition_candidature_File, setSelected_assistants_condition_candidature_File]=useState<SelectedFile | null>(null);
    const handle_assistants_condition_candidature_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "assistants_condition_candidature",
        },
      })
      //assistants_condition_candidature_fileInputRef.current?.click();
    };

    const assistants_piece_fournir_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_assistants_piece_fournir_File, setSelected_assistants_piece_fournir_File]=useState<SelectedFile | null>(null);
    const handle_assistants_piece_fournir_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "assistants_piece_fournir",
        }
      })
      //assistants_piece_fournir_fileInputRef.current?.click();
    };

    const attaches_recherche_condition_candidature_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_attaches_recherche_condition_candidature_File, setSelected_attaches_recherche_condition_candidature_File]=useState<SelectedFile | null>(null);
    const handle_attaches_recherche_condition_candidature_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "attaches_recherche_condition_candidature",
        },
      })
        //attaches_recherche_condition_candidature_fileInputRef.current?.click();
    };

    const attaches_recherche_piece_fournir_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_attaches_recherche_piece_fournir_File, setSelected_attaches_recherche_piece_fournir_File]=useState<SelectedFile | null>(null);
    const handle_attaches_recherche_piece_fournir_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "attaches_recherche_piece_fournir",
        },
      })
        //attaches_recherche_piece_fournir_fileInputRef.current?.click();
    };

  
    const assistants_chef_clinique_condition_candidature_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_assistants_chef_clinique_condition_candidature_File, setSelected_assistants_chef_clinique_condition_candidature_File]=useState<SelectedFile | null>(null);
    const handle_assistants_chef_clinique_condition_candidature_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "assistants_chef_clinique_condition_candidature",
        },
      })
        //assistants_chef_clinique_condition_candidature_fileInputRef.current?.click();
    };

    const assistants_chef_clinique_piece_fournir_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_assistants_chef_clinique_piece_fournir_File, setSelected_assistants_chef_clinique_piece_fournir_File]=useState<SelectedFile | null>(null);
    const handle_assistants_chef_clinique_piece_fournir_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "assistants_chef_clinique_piece_fournir",
        },
      })
      //assistants_chef_clinique_piece_fournir_fileInputRef.current?.click();
    };

    const communique_periode_entretien_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_communique_periode_entretien_File, setSelected_communique_periode_entretien_File]=useState<SelectedFile | null>(null);
    const handle_communique_periode_entretien_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "communique_periode_entretien",
        },
      })
      //communique_periode_entretien_fileInputRef.current?.click();
    };

    const liste_ue_fondamentale_assistants_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_liste_ue_fondamentale_assistants_File, setSelected_liste_ue_fondamentale_assistants_File]=useState<SelectedFile | null>(null);
    const handle_liste_ue_fondamentale_assistants_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "liste_ue_fondamentale_assistants",
        },
      })
      //liste_ue_fondamentale_assistants_fileInputRef.current?.click();
    };
    const liste_ue_fondamentale_attaches_recherche_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_liste_ue_fondamentale_attaches_recherche_File, setSelected_liste_ue_fondamentale_attaches_recherche_File]=useState<SelectedFile | null>(null);
    const handle_liste_ue_fondamentale_attaches_recherche_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "liste_ue_fondamentale_attaches_recherche",
        },
      })
      //liste_ue_fondamentale_attaches_recherche_fileInputRef.current?.click();
    };
    const liste_ue_fondamentale_assistants_chef_clinique_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_liste_ue_fondamentale_assistants_chef_clinique_File, setSelected_liste_ue_fondamentale_assistants_chef_clinique_File]=useState<SelectedFile | null>(null);
    const handle_liste_ue_fondamentale_assistants_chef_clinique_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "liste_ue_fondamentale_assistants_chef_clinique",
        },
      })
      //liste_ue_fondamentale_assistants_chef_clinique_fileInputRef.current?.click();
    };
    const guide_notation_entretien1_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_guide_notation_entretien1_File, setSelected_guide_notation_entretien1_File]=useState<SelectedFile | null>(null);
    const handle_guide_notation_entretien1_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "guide_notation_entretien1",
        },
      })
      //guide_notation_entretien1_fileInputRef.current?.click();
    };
    const guide_notation_entretien2_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_guide_notation_entretien2_File, setSelected_guide_notation_entretien2_File]=useState<SelectedFile | null>(null);
    const handle_guide_notation_entretien2_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "guide_notation_entretien2",
        },
      })
      //guide_notation_entretien2_fileInputRef.current?.click();
    };
    const document_derniere_minute1_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_document_derniere_minute1_File, setSelected_document_derniere_minute1_File]=useState<SelectedFile | null>(null);
    const handle_document_derniere_minute1_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "document_derniere_minute1",
        },
      })
        //document_derniere_minute1_fileInputRef.current?.click();
    };
    const document_derniere_minute2_fileInputRef=useRef<HTMLInputElement>(null);
    const [selected_document_derniere_minute2_File, setSelected_document_derniere_minute2_File]=useState<SelectedFile | null>(null);
    const handle_document_derniere_minute2_ButtonClick = () => {
      router.visit('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', {
        method: 'get',
        data: {
          doc: "document_derniere_minute2",
        },
      })
        //document_derniere_minute2_fileInputRef.current?.click();
    };
 
    const retirerFichier_procedure_inscription=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_procedure_inscription_File(null)
        setIsUpload_procedure_inscription(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("carte_cmu");
        setShowModal(true)
    }

    const retirerFichier_assistants_condition_candidature=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_assistants_condition_candidature_File(null)
        setIsUpload_assistants_condition_candidature(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("assistants_condition_candidature");
        setShowModal(true)
    }

    const retirerFichier_assistants_piece_fournir=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_assistants_piece_fournir_File(null)
        setIsUpload_assistants_piece_fournir(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("assistants_piece_fournir");
        setShowModal(true)
    }

    const retirerFichier_attaches_recherche_condition_candidature=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_attaches_recherche_condition_candidature_File(null)
        setIsUpload_attaches_recherche_condition_candidature(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("attaches_recherche_condition_candidature");
        setShowModal(true)
    }

    const retirerFichier_attaches_recherche_piece_fournir=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_attaches_recherche_piece_fournir_File(null)
        setIsUpload_attaches_recherche_piece_fournir(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("attaches_recherche");
        setShowModal(true)
    }

    const retirerFichier_assistants_chef_clinique_condition_candidature=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_assistants_chef_clinique_condition_candidature_File(null)
        setIsUpload_assistants_chef_clinique_condition_candidature(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("assistants_chef_clinique_condition_candidature");
        setShowModal(true)
    }

    const retirerFichier_assistants_chef_clinique_piece_fournir=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_assistants_chef_clinique_piece_fournir_File(null)
        setIsUpload_assistants_chef_clinique_piece_fournir(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("assistants_chef_clinique_piece_fournir");
        setShowModal(true)
    }

    const retirerFichier_communique_periode_entretien=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_communique_periode_entretien_File(null)
        setIsUpload_communique_periode_entretien(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("communique_relatif_periode_entretien");
        setShowModal(true)
    }

    const retirerFichier_liste_ue_fondamentale_discipline_assistants=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_liste_ue_fondamentale_assistants_File(null)
        setIsUpload_liste_ue_fondamentale_assistants(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("liste_ue_fondamentale_assistants");
        setShowModal(true)
    }
    const retirerFichier_liste_ue_fondamentale_discipline_attaches_recherche=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_liste_ue_fondamentale_attaches_recherche_File(null)
        setIsUpload_liste_ue_fondamentale_attaches_recherche(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("liste_ue_fondamentale_attaches_recherche");
        setShowModal(true)
    }
    const retirerFichier_liste_ue_fondamentale_discipline_assistants_chef_clinique=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_liste_ue_fondamentale_assistants_chef_clinique_File(null)
        setIsUpload_liste_ue_fondamentale_assistants_chef_clinique(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("liste_ue_fondamentale_attaches_assistants_chef_clinique");
        setShowModal(true)
    }
  
    const retirerFichier_guide_notation_entretien1=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_guide_notation_entretien1_File(null)
        setIsUpload_guide_notation_entretien1(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("guide_notation_entretien1");
        setShowModal(true)
    }
    const retirerFichier_guide_notation_entretien2=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_guide_notation_entretien2_File(null)
        setIsUpload_guide_notation_entretien2(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("guide_notation_entretien2");
        setShowModal(true)
    }
    const retirerFichier_autre_document1=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_document_derniere_minute1_File(null)
        setIsUpload_document_derniere_minute1(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("document_derniere_minute1");
        setShowModal(true)
    }
    const retirerFichier_autre_document2=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
        setSelected_document_derniere_minute2_File(null)
        setIsUpload_document_derniere_minute2(false)
        setTitre_modal(titre_modal)
        setLibelle_supression(libelle_supression)
        setCode_fichier_supprime(code_fichier);
        setNom_fichier_supprime("document_derniere_minute2");
        setShowModal(true)
    }

    useEffect(()=>{
      
        if (concoursrecemmentlance.statut_assistants==1) {
            setConcours_assistants_ouvert(true);
            setData('statut_assistants',1);
        }
        if (concoursrecemmentlance.statut_attaches_recherche==1) {
            setConcours_attaches_recherche_ouvert(true);
            setData('statut_attaches_recherche',1);
        }
        if (concoursrecemmentlance.statut_assistant_chef_clinique==1) {
            setConcours_assistants_chef_clinique_ouvert(true);
            setData('statut_assistants_chef_clinique',1)
        }
        
        setFormData({
            id:concoursrecemmentlance.id.toString(),
            concours:concoursrecemmentlance.typesession?concoursrecemmentlance.typesession.id.toString():"",
            anneeconcours:concoursrecemmentlance.anneeconcours,
            statut_assistants:0,
            statut_attaches_recherche: 0,
            statut_assistants_chef_clinique: 0,

            date_lancement_concours:concoursrecemmentlance.date_lancement_concours,
            date_debut_inscription:concoursrecemmentlance.date_debut_inscription,
            date_fin_inscription:concoursrecemmentlance.date_fin_inscription,
            site_inscription:concoursrecemmentlance.site_inscription,
            date_debut_reception_dossier:concoursrecemmentlance.date_debut_reception_dossier,
            date_fin_reception_dossier:concoursrecemmentlance.date_fin_reception_dossier,
            site_reception_dossier:concoursrecemmentlance.site_reception_dossier,
            date_debut_entretien:concoursrecemmentlance.date_debut_entretien,
            date_fin_entretien:concoursrecemmentlance.date_fin_entretien,
            site_entretien:concoursrecemmentlance.site_entretien,
            date_debut_deliberation:concoursrecemmentlance.date_debut_deliberation,
            date_fin_deliberation:concoursrecemmentlance.date_fin_deliberation,
            site_deliberation:concoursrecemmentlance.site_deliberation,

       })
        
        setSelectedConcours(concoursrecemmentlance.typesession)
        setData('id',concoursrecemmentlance.id.toString())
        setData('concours',concoursrecemmentlance.typesession?concoursrecemmentlance.typesession.id.toString():"");
        setData('anneeconcours',concoursrecemmentlance.anneeconcours);

        setData('date_lancement_concours',concoursrecemmentlance.date_lancement_concours);
        setData('date_debut_inscription',concoursrecemmentlance.date_debut_inscription);
        setData('date_fin_inscription',concoursrecemmentlance.date_fin_inscription);
        setData('site_inscription',concoursrecemmentlance.site_inscription);
        setData('date_debut_reception_dossier',concoursrecemmentlance.date_debut_reception_dossier);
        setData('date_fin_reception_dossier',concoursrecemmentlance.date_fin_reception_dossier);
        setData('site_reception_dossier',concoursrecemmentlance.site_reception_dossier);
        setData('date_debut_entretien',concoursrecemmentlance.date_debut_entretien);

        setData('date_fin_entretien',concoursrecemmentlance.date_fin_entretien);
        setData('site_entretien',concoursrecemmentlance.site_entretien);
        setData('date_debut_deliberation',concoursrecemmentlance.date_debut_deliberation);
        setData('date_fin_deliberation',concoursrecemmentlance.date_fin_deliberation);
        setData('site_deliberation',concoursrecemmentlance.site_deliberation);
 
    },[concoursrecemmentlance])
    
  
  const handle_procedure_inscription_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('procedure_inscription',file)
        setIsUpload_procedure_inscription(true)
        setSelected_procedure_inscription_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const handle_assistants_condition_candidature_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('assistants_condition_candidature',file)
        setIsUpload_assistants_condition_candidature(true)
        setSelected_assistants_condition_candidature_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const handle_assistants_piece_fournir_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('assistants_piece_fournir',file)
        setIsUpload_assistants_piece_fournir(true)
        setSelected_assistants_piece_fournir_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const handle_attaches_recherche_condition_candidature_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('attaches_recherche_condition_candidature',file)
        setIsUpload_attaches_recherche_condition_candidature(true)
        setSelected_attaches_recherche_condition_candidature_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  
  const handle_attaches_recherche_piece_fournir_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('attaches_recherche_piece_fournir',file)
        setIsUpload_attaches_recherche_piece_fournir(true)
        setSelected_attaches_recherche_piece_fournir_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const handle_assistants_chef_clinique_condition_candidature_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('assistants_chef_clinique_condition_candidature',file)
        setIsUpload_assistants_chef_clinique_condition_candidature(true)
        setSelected_assistants_chef_clinique_condition_candidature_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  
  const handle_assistants_chef_clinique_piece_fournir_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('assistants_chef_clinique_piece_fournir',file)
        setIsUpload_assistants_chef_clinique_piece_fournir(true)
        setSelected_assistants_chef_clinique_piece_fournir_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_communique_periode_entretien_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('communique_periode_entretien',file)
        setIsUpload_communique_periode_entretien(true)
        setSelected_communique_periode_entretien_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_liste_ue_fondamentale_assistants_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('liste_ue_fondamentale_assistants',file)
        setIsUpload_liste_ue_fondamentale_assistants(true)
        setSelected_liste_ue_fondamentale_assistants_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_liste_ue_fondamentale_attaches_recherche_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('liste_ue_fondamentale_attaches_recherche',file)
        setIsUpload_liste_ue_fondamentale_attaches_recherche(true)
        setSelected_liste_ue_fondamentale_attaches_recherche_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_liste_ue_fondamentale_assistants_chef_clinique_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('liste_ue_fondamentale_assistants_chef_clinique',file)
        setIsUpload_liste_ue_fondamentale_assistants_chef_clinique(true)
        setSelected_liste_ue_fondamentale_assistants_chef_clinique_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_guide_notation_entretien1_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('guide_notation_entretien1',file)
        setIsUpload_guide_notation_entretien1(true)
        setSelected_guide_notation_entretien1_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_guide_notation_entretien2_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('guide_notation_entretien2',file)
        setIsUpload_guide_notation_entretien2(true)
        setSelected_guide_notation_entretien2_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_document_derniere_minute1_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('document_derniere_minute1',file)
        setIsUpload_document_derniere_minute1(true)
        setSelected_document_derniere_minute1_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };
  const handle_document_derniere_minute2_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('document_derniere_minute2',file)
        setIsUpload_document_derniere_minute2(true)
        setSelected_document_derniere_minute2_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const handleStatutassistantsChange=(e:any)=>{
    if(e.target.checked){
      setData('statut_assistants',1)
      setConcours_assistants_ouvert(true)
    }else{
      setConcours_assistants_ouvert(false)
      setData('statut_assistants',e.target.value)
      setData('statut_assistants',0);
      retirerFichier_assistants_condition_candidature_avant()
      retirerFichier_assistants_piece_fournir_avant()
      setData('assistants_condition_candidature',null)
      setData('assistants_piece_fournir',null)
     
    }
  }

  const handleStatutattachesrechercheChange=(e:any)=>{
    if(e.target.checked){
      setData('statut_attaches_recherche',1)
      setConcours_attaches_recherche_ouvert(true)
    }else{
      setConcours_attaches_recherche_ouvert(false);
      setData('statut_attaches_recherche',0)
      retirerFichier_attaches_recherche_condition_candidature_avant()
      retirerFichier_attaches_recherche_piece_fournir_avant();
      setData('attaches_recherche_condition_candidature',null)
      setData('attaches_recherche_piece_fournir',null)
    }
  }

  const handleStatutassistantschefcliniqueChange=(e:any)=>{
    if(e.target.checked){
      setData('statut_assistants_chef_clinique',1);
      setConcours_assistants_chef_clinique_ouvert(true);
    }else{
      setConcours_assistants_chef_clinique_ouvert(false);
      setData('statut_assistants_chef_clinique',0);
      retirerFichier_assistants_chef_clinique_condition_candidature_avant()
      retirerFichier_assistants_chef_clinique_piece_fournir_avant();
      setData('assistants_chef_clinique_condition_candidature',null)
      setData('assistants_chef_clinique_piece_fournir',null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    post(route('enregistrermodificationconcourslance'));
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

                    <form  onSubmit={handleSubmit} className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                      <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                          Modifier le concours
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2" >
                          
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Concours <span className=' text-red-500 '>*</span> </label>
                                <div className="relative mt-1" ref={dropdownConcoursRef} >
                                                                
                                  {/* Bouton principal */}
                                  <input
                                    type="text"
                                    value={ `${selectedConcours?.libelle?selectedConcours.libelle:""}`}
                                    onClick={() => setIsOpenConcours(!isOpenConcours)}
                                    placeholder="Sélectionnez un concours "    
                                    required={true}
                                    className={`w-full ${selectedConcours?.libelle?'bg-blue-50':'bg-white'} ${ isOpenConcours?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:font-light placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                  />

                                  {selectedConcours && (
                                    <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleClearConcours();
                                      }}
                                    />
                                  )}
                                                                                                      
                                  <ChevronDown
                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenConcours ? 'rotate-180' : '' }`}
                                  />
                          
                                  {/* Dropdown */}
                                  {isOpenConcours && (
                                  <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                    {/* Champ de recherche */}
                                    <div className="px-3 py-1 border-b border-gray-200">
                                      <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                          type="text"
                                          value={`${searchTermConcours}`} 
                                          onChange={(e) => setSearchTermConcours(e.target.value)}
                                          placeholder=""
                                          className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                          autoFocus
                                          autoComplete='off'
                                        />
                                      </div>
                                    </div>
                          
                                    {/* Liste des pays */}
                                    <div className="max-h-64 overflow-y-auto">
                                      {filteredConcours.length > 0 ? (
                                        filteredConcours.map((item) => (
                                          <button
                                            key={item.code}
                                            type='button'
                                            onClick={() => handleSelectConcours(item)}
                                            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                          >
                                            <span className="text-gray-800">{item.libelle}</span>
                                          </button>
                                        ))
                                      ) : (
                                        <div className="px-4 py-8 text-center text-gray-500">
                                          Aucun concours trouvé
                                        </div>
                                      )}
                                    </div>
                                    
                                  </div>
                                  )}
                                </div>
                          </div>
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Année du concours <span className=' text-red-500 '>*</span> </label>
                            <TextInput
                              id="anneeconcours"
                              type="text"
                              name="anneeconcours"
                              value={formData.anneeconcours}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                              placeholder='Entrer année du concours'
                              autoComplete='off'
                              onChange={handleAnneeconcoursChange}
                              required={true}
                            />

                          </div>
                          
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 mb-4 mt-4 "  >
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Date de lancement du concours <span className=' text-red-500 '> </span> </label>
                            <TextInput
                              id="date_lancement_concours"
                              type="date"
                              name="date_lancement_concours"
                              value={formData.date_lancement_concours?formatDateString(formData.date_lancement_concours):""}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                              placeholder='Entrer date de lancement du concours'
                              autoComplete='off'
                              onChange={handleDatelancementconcoursChange}
                            />
                          </div>
                        </div>

    
                        <div className=' grid grid-cols-1 mb-4 '>
                            <div className=' mt-4 w-full  '>
                              <div className=' grid grid-cols-1 py-0 '>
                                  <div className=' mb-0'>
                                    <label className=' text-sm font-semibold text-gray-600 '> Procedure d'inscription <span className=' text-red-500 '></span></label>
                                    <div className=' w-full p-1 '>
                                      {/* Input file caché */}
                                      <input
                                        ref={procedure_inscription_fileInputRef}
                                        type="file"
                                        onChange={handle_procedure_inscription_FileChange}
                                        className="hidden"
                                        accept=".pdf"
                                      />
                                      <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                        {/* Bouton personnalisé */}
                                        {
                                            concoursrecemmentlance.procedure_inscription?
                                              <button
                                                type='button'
                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                              >
                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                <span className=' underline '> ({(concoursrecemmentlance.procedure_inscription.taille / 1024).toFixed(2)} Ko) </span>
                                              </button>
                                            :
                                            <>
                                              {
                                              !selected_procedure_inscription_File ?
                                                <button
                                                  onClick={handle_procedure_inscription_ButtonClick}
                                                  type='button'
                                                  className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                  <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                  <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                </button>
                                                :
                                                <button
                                                  type='button'
                                                  className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                  <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                  <span className=' underline '> ({(selected_procedure_inscription_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                </button>
                                              }
                                            </>
                                        }
                                        
                                        <div>
                                          {
                                            concoursrecemmentlance.procedure_inscription?
                                              <div>
                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.procedure_inscription.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.procedure_inscription.thumb_url} </a>
                                                <p className=' flex flex-row gap-2 '> 
                                                  <Button onClick={()=>retirerFichier_procedure_inscription("Supprimer la procedure d'inscription", "la procedure d'inscription",concoursrecemmentlance.procedure_inscription.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                  <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.procedure_inscription.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                </p>
                                              </div>
                                            :
                                            <>
                                              {
                                              !selected_procedure_inscription_File ?
                                                <div className=' flex flex-col gap-1 mt-0 '>  
                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                   
                                                </div>
                                                :
                                                <div>
                                                  <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_procedure_inscription_File && selected_procedure_inscription_File.file.name} </p>
                                                  <p className=' flex flex-row gap-2 '> 
                                                    <Button onClick={()=>retirerFichier_procedure_inscription_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                  </p>
                                                </div>
                                              }
                                            </>
                                          }
                                        </div>
    
    
                                      </div>
                                      
    
                                    </div>
                                  </div>
                              </div>                                                   
                            </div>
                        </div>    



                        <div className="grid grid-cols-1 mb-4" >
                            <div>
                                <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-0 '> 
                                    <input
                                        type="checkbox"
                                        onChange={handleStatutassistantsChange}
                                        checked={concours_assistants_ouvert}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                                    />
                                    <span> Assistants <span className=' text-red-500 '> </span> </span>
                                </label>
                                
                                <div className= {` mb-0 ml-2 md:ml-4 ${concours_assistants_ouvert?'  ':' hidden '}`} >
                                    
                                    <p className=' text-[10px] font-normal text-gray-600 mb-0 '> Documents Assistants</p>

                                    <div className=' grid grid-cols-1 mb-2 '>
                                        <div className=' mt-1 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                <label className=' text-sm font-semibold text-gray-600 '> Conditions de candidature { concours_assistants_ouvert &&  <span className=' text-red-500 '>*</span> }</label>
                                                <div className=' w-full p-1 '>
                                                {/* Input file caché */}
                                                <input
                                                    ref={assistants_condition_candidature_fileInputRef}
                                                    type="file"
                                                    onChange={handle_assistants_condition_candidature_FileChange}
                                                    className="hidden"
                                                    accept=".pdf"
                                                />
                                                <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                    {/* Bouton personnalisé */}
                                                    {
                                                        ( concoursrecemmentlance.assistant_condition_candidature && concoursrecemmentlance.assistant_condition_candidature.code )?
                                                        <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                        >
                                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                            <span className=' underline '> ({ concoursrecemmentlance.assistant_condition_candidature.taille && (concoursrecemmentlance.assistant_condition_candidature.taille / 1024).toFixed(2)} Ko) </span>
                                                        </button>
                                                        :
                                                        <>
                                                        {
                                                        !selected_assistants_condition_candidature_File ?
                                                            <button
                                                            onClick={handle_assistants_condition_candidature_ButtonClick}
                                                            type='button'
                                                            className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                            <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                            <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                            </button>
                                                            :
                                                            <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                            <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                            <span className=' underline '> ({(selected_assistants_condition_candidature_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                        }
                                                        </>
                                                    }
                                                    
                                                    <div>
                                                    {
                                                        ( concoursrecemmentlance.assistant_condition_candidature && concoursrecemmentlance.assistant_condition_candidature.code )?
                                                        <div>
                                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_condition_candidature.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.assistant_condition_candidature.url} </a>
                                                            <p className=' flex flex-row gap-2 '> 
                                                            <Button onClick={()=>retirerFichier_assistants_condition_candidature("Supprimer la condition de candidature ASSISTANTS", "la condition de candidature ASSISTANTS",concoursrecemmentlance.assistant_condition_candidature.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                            <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_condition_candidature.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                            </p>
                                                        </div>
                                                        :
                                                        <>
                                                        {
                                                        !selected_assistants_condition_candidature_File ?
                                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                            
                                                            </div>
                                                            :
                                                            <div>
                                                            <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_assistants_condition_candidature_File && selected_assistants_condition_candidature_File.file.name} </p>
                                                            <p className=' flex flex-row gap-2 '> 
                                                                <Button onClick={()=>retirerFichier_assistants_condition_candidature_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                            </p>
                                                            </div>
                                                        }
                                                        </>
                                                    }
                                                    </div>
                
                
                                                </div>
                                                
                
                                                </div>
                                            </div>
                                        </div>                                                   
                                        </div>
                                    </div>

                                    <div className=' grid grid-cols-1 mb-2 '>
                                        <div className=' mt-2 w-full  '>
                                            <div className=' grid grid-cols-1 py-0 '>
                                                <div className=' mb-0'>
                                                    <label className=' text-sm font-semibold text-gray-600 '> Pièce à fournir { concours_assistants_ouvert &&  <span className=' text-red-500 '>*</span> }</label>
                                                    <div className=' w-full p-1 '>
                                                        {/* Input file caché */}
                                                        <input
                                                            ref={assistants_piece_fournir_fileInputRef}
                                                            type="file"
                                                            onChange={handle_assistants_piece_fournir_FileChange}
                                                            className="hidden"
                                                            accept=".pdf"
                                                        />
                                                        <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                            {/* Bouton personnalisé */}
                                                            {
                                                                ( concoursrecemmentlance.assistant_piece_fournir && concoursrecemmentlance.assistant_piece_fournir.code ) ?
                                                                <button
                                                                    type='button'
                                                                    className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                                    <span className=' underline '> ({ concoursrecemmentlance.assistant_piece_fournir.taille && (concoursrecemmentlance.assistant_piece_fournir.taille / 1024).toFixed(2)} Ko) </span>
                                                                </button>
                                                                :
                                                                <>
                                                                {
                                                                !selected_assistants_piece_fournir_File ?
                                                                    <button
                                                                      onClick={handle_assistants_piece_fournir_ButtonClick}
                                                                      type='button'
                                                                      className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                    >
                                                                        <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                        <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                                    </button>
                                                                    :
                                                                    <button
                                                                    type='button'
                                                                    className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                    >
                                                                        <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                                        <span className=' underline '> ({(selected_assistants_piece_fournir_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                                    </button>
                                                                }
                                                                </>
                                                            }
                                                            
                                                            <div>
                                                            {
                                                                ( concoursrecemmentlance.assistant_piece_fournir && concoursrecemmentlance.assistant_piece_fournir.code )?
                                                                <div>
                                                                    <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_piece_fournir.url }`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.assistant_piece_fournir.url} </a>
                                                                    <p className=' flex flex-row gap-2 '> 
                                                                      <Button onClick={()=>retirerFichier_assistants_piece_fournir("Supprimer pièces à fournir ASSISTANTS", "pièces à fournir ASSISTANTS",concoursrecemmentlance.assistant_piece_fournir.code )} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                      <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_piece_fournir.url }`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                                    </p>
                                                                </div>
                                                                :
                                                                <>
                                                                {
                                                                !selected_assistants_piece_fournir_File ?
                                                                    <div className=' flex flex-col gap-1 mt-0 '>  
                                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                    
                                                                    </div>
                                                                    :
                                                                    <div>
                                                                        <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_assistants_piece_fournir_File && selected_assistants_piece_fournir_File.file.name} </p>
                                                                        <p className=' flex flex-row gap-2 '> 
                                                                            <Button onClick={()=>retirerFichier_assistants_piece_fournir_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                        </p>
                                                                    </div>
                                                                }
                                                                </>
                                                            }
                                                            </div>
                        
                        
                                                        </div>
                                                    
                    
                                                    </div>
                                                </div>
                                            </div>                                                   
                                        </div>
                                    </div>

                                </div>
                                
                            </div>
                        </div>
                      
                        <div className="grid grid-cols-1 mb-4" >
                            <div>
                                <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                                <input
                                    type="checkbox"
                                    onChange={handleStatutattachesrechercheChange}
                                    checked={concours_attaches_recherche_ouvert}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                                />
                                <span> Attachés de recherche <span className=' text-red-500 '> </span> </span>
                                </label>
                                
                                <div className= {` mb-0 ml-2 md:ml-4 ${concours_attaches_recherche_ouvert?' disabled:flex ':' hidden '}`} >

                                    <p className=' text-[10px] font-normal text-gray-600 mb-0 '> Documents Attachés de recherche</p>

                                    <div className=' grid grid-cols-1 mb-2 '>
                                        <div className=' mt-1 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                <label className=' text-sm font-semibold text-gray-600 '> Conditions de candidature { concours_attaches_recherche_ouvert &&  <span className=' text-red-500 '>*</span> }</label>
                                                <div className=' w-full p-1 '>
                                                {/* Input file caché */}
                                                <input
                                                    ref={attaches_recherche_condition_candidature_fileInputRef}
                                                    type="file"
                                                    onChange={handle_attaches_recherche_condition_candidature_FileChange}
                                                    className="hidden"
                                                    accept=".pdf"
                                                />
                                                <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                    {/* Bouton personnalisé */}
                                                    {
                                                      ( concoursrecemmentlance.attache_recherche_condition_candidature && concoursrecemmentlance.attache_recherche_condition_candidature.code) ?
                                                        <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                        >
                                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                            <span className=' underline '> ({ concoursrecemmentlance.attache_recherche_condition_candidature.taille && (concoursrecemmentlance.attache_recherche_condition_candidature.taille / 1024).toFixed(2)} Ko) </span>
                                                        </button>
                                                        :
                                                        <>
                                                        {
                                                        !selected_attaches_recherche_condition_candidature_File ?
                                                            <button
                                                            onClick={handle_attaches_recherche_condition_candidature_ButtonClick}
                                                            type='button'
                                                            className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                            </button>
                                                            :
                                                            <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                            <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                            <span className=' underline '> ({(selected_attaches_recherche_condition_candidature_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                        }
                                                        </>
                                                    }
                                                    
                                                    <div>
                                                    {
                                                        ( concoursrecemmentlance.attache_recherche_condition_candidature && concoursrecemmentlance.attache_recherche_condition_candidature.code) ?
                                                        <div>
                                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.attache_recherche_condition_candidature.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.attache_recherche_condition_candidature.url} </a>
                                                            <p className=' flex flex-row gap-2 '> 
                                                              <Button onClick={()=>retirerFichier_procedure_inscription("Supprimer Condition de candidature Attachés de recherche", "condition de candidature Attachés de recherche",concoursrecemmentlance.attache_recherche_condition_candidature.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                              <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.attache_recherche_condition_candidature.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                            </p>
                                                        </div>
                                                        :
                                                        <>
                                                        {
                                                        !selected_attaches_recherche_condition_candidature_File ?
                                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                            
                                                            </div>
                                                            :
                                                            <div>
                                                            <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_attaches_recherche_condition_candidature_File && selected_attaches_recherche_condition_candidature_File.file.name} </p>
                                                            <p className=' flex flex-row gap-2 '> 
                                                                <Button onClick={()=>retirerFichier_attaches_recherche_condition_candidature_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                            </p>
                                                            </div>
                                                        }
                                                        </>
                                                    }
                                                    </div>
                
                
                                                </div>
                                                
                
                                                </div>
                                            </div>
                                        </div>                                                   
                                        </div>
                                    </div>
                                
                                    <div className=' grid grid-cols-1 mb-2 '>
                                        <div className=' mt-1 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                <label className=' text-sm font-semibold text-gray-600 '> Pièces à fournir { concours_attaches_recherche_ouvert &&  <span className=' text-red-500 '>*</span> }</label>
                                                <div className=' w-full p-1 '>
                                                {/* Input file caché */}
                                                <input
                                                    ref={attaches_recherche_piece_fournir_fileInputRef}
                                                    type="file"
                                                    onChange={handle_attaches_recherche_piece_fournir_FileChange}
                                                    className="hidden"
                                                    accept=".pdf"
                                                />
                                                <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                    {/* Bouton personnalisé */}
                                                    {
                                                        ( concoursrecemmentlance.attache_recherche_piece_fournir && concoursrecemmentlance.attache_recherche_piece_fournir.code) ?
                                                        <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                        >
                                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                            <span className=' underline '> ({ concoursrecemmentlance.attache_recherche_piece_fournir.taille && (concoursrecemmentlance.attache_recherche_piece_fournir.taille / 1024).toFixed(2)} Ko) </span>
                                                        </button>
                                                        :
                                                        <>
                                                        {
                                                        !selected_attaches_recherche_piece_fournir_File ?
                                                            <button
                                                            onClick={handle_attaches_recherche_piece_fournir_ButtonClick}
                                                            type='button'
                                                            className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                            </button>
                                                            :
                                                            <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                            <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                            <span className=' underline '> ({(selected_attaches_recherche_piece_fournir_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                        }
                                                        </>
                                                    }
                                                    
                                                    <div>
                                                    {
                                                        ( concoursrecemmentlance.attache_recherche_piece_fournir && concoursrecemmentlance.attache_recherche_piece_fournir.code) ?
                                                        <div>
                                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.attache_recherche_piece_fournir.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.attache_recherche_piece_fournir.url} </a>
                                                            <p className=' flex flex-row gap-2 '> 
                                                              <Button onClick={()=>retirerFichier_attaches_recherche_piece_fournir("Supprimer Pièces à fournir ATTACHES DE RECHERCHE", "pièces à fournir ATTACHES DE RECHERCHE",concoursrecemmentlance.attache_recherche_piece_fournir.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                              <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.attache_recherche_piece_fournir.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                            </p>
                                                        </div>
                                                        :
                                                        <>
                                                        {
                                                        !selected_attaches_recherche_piece_fournir_File ?
                                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                            
                                                            </div>
                                                            :
                                                            <div>
                                                            <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_attaches_recherche_piece_fournir_File && selected_attaches_recherche_piece_fournir_File.file.name} </p>
                                                            <p className=' flex flex-row gap-2 '> 
                                                                <Button onClick={()=>retirerFichier_attaches_recherche_piece_fournir_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                            </p>
                                                            </div>
                                                        }
                                                        </>
                                                    }
                                                    </div>
                
                
                                                </div>
                                                
                
                                                </div>
                                            </div>
                                        </div>                                                   
                                        </div>
                                    </div>
                                    
                                </div>

                            </div>
                    </div>

                    <div className="grid grid-cols-1 mb-4" >
                        <div>
                            <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                                <input
                                    type="checkbox"
                                    checked={concours_attaches_recherche_ouvert}
                                    onChange={handleStatutassistantschefcliniqueChange}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                                />
                                <span> Assistant chef clinique <span className=' text-red-500 '> </span> </span>
                            </label>
                            
                            <div className= {` mb-0 ml-2 md:ml-4 ${concours_assistants_chef_clinique_ouvert?'  ':' hidden '}`} >
                                <p className=' text-[10px] font-normal text-gray-600 ml-2 mb-0 '> Documents Assistant chef clinique</p>

                                <div className=' grid grid-cols-1 mb-1 '>
                                    <div className=' mt-1 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                <label className=' text-sm font-semibold text-gray-600 '> Conditions de candidature { concours_assistants_chef_clinique_ouvert &&  <span className=' text-red-500 '>*</span> }</label>
                                                <div className=' w-full p-1 '>
                                                {/* Input file caché */}
                                                <input
                                                    ref={assistants_chef_clinique_condition_candidature_fileInputRef}
                                                    type="file"
                                                    onChange={handle_assistants_chef_clinique_condition_candidature_FileChange}
                                                    className="hidden"
                                                    accept=".pdf"
                                                />
                                                <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                    {/* Bouton personnalisé */}
                                                    {
                                                        ( concoursrecemmentlance.assistant_chef_clinique_condition_candidature && concoursrecemmentlance.assistant_chef_clinique_condition_candidature.code) ?
                                                        <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                        >
                                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                            <span className=' underline '> ({ concoursrecemmentlance.assistant_chef_clinique_condition_candidature.taille && (concoursrecemmentlance.assistant_chef_clinique_condition_candidature.taille / 1024).toFixed(2)} Ko) </span>
                                                        </button>
                                                        :
                                                        <>
                                                        {
                                                        !selected_assistants_chef_clinique_condition_candidature_File ?
                                                            <button
                                                            onClick={handle_assistants_chef_clinique_condition_candidature_ButtonClick}
                                                            type='button'
                                                            className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                            </button>
                                                            :
                                                            <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                              <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                              <span className=' underline '> ({(selected_assistants_chef_clinique_condition_candidature_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                        }
                                                        </>
                                                    }
                                                    
                                                    <div>
                                                    {
                                                        ( concoursrecemmentlance.assistant_chef_clinique_condition_candidature && concoursrecemmentlance.assistant_chef_clinique_condition_candidature.code) ?
                                                        <div>
                                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_chef_clinique_condition_candidature.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.assistant_chef_clinique_condition_candidature.url } </a>
                                                            <p className=' flex flex-row gap-2 '> 
                                                              <Button onClick={()=>retirerFichier_assistants_chef_clinique_condition_candidature("Supprimer condition de candidature ASSISTANTS CHEF CLINIQUE", "condition de candidature ASSISTANTS CHEF CLINIQUE",concoursrecemmentlance.assistant_chef_clinique_condition_candidature.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                              <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_chef_clinique_condition_candidature.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                            </p>
                                                        </div>
                                                        :
                                                        <>
                                                        {
                                                        !selected_assistants_chef_clinique_condition_candidature_File ?
                                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                            
                                                            </div>
                                                            :
                                                            <div>
                                                            <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_assistants_chef_clinique_condition_candidature_File && selected_assistants_chef_clinique_condition_candidature_File.file.name} </p>
                                                            <p className=' flex flex-row gap-2 '> 
                                                                <Button onClick={()=>retirerFichier_assistants_chef_clinique_condition_candidature_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                            </p>
                                                            </div>
                                                        }
                                                        </>
                                                    }
                                                    </div>
                
                
                                                </div>
                                                
                
                                                </div>
                                            </div>
                                        </div>                                                   
                                    </div>
                                </div>

                                <div className=' grid grid-cols-1 mb-1 '>
                                    <div className=' mt-1 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                <label className=' text-sm font-semibold text-gray-600 '> Pièces à fournir { concours_assistants_chef_clinique_ouvert &&  <span className=' text-red-500 '>*</span> }</label>
                                                <div className=' w-full p-1 '>
                                                {/* Input file caché */}
                                                <input
                                                    ref={assistants_chef_clinique_piece_fournir_fileInputRef}
                                                    type="file"
                                                    onChange={handle_assistants_chef_clinique_piece_fournir_FileChange}
                                                    className="hidden"
                                                    accept=".pdf"
                                                />
                                                <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                    {/* Bouton personnalisé */}
                                                    {
                                                        ( concoursrecemmentlance.assistant_chef_clinique_piece_fournir && concoursrecemmentlance.assistant_chef_clinique_piece_fournir.code) ?
                                                        <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                        >
                                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                            <span className=' underline '> ({ concoursrecemmentlance.assistant_chef_clinique_piece_fournir.taille && (concoursrecemmentlance.assistant_chef_clinique_piece_fournir.taille / 1024).toFixed(2)} Ko) </span>
                                                        </button>
                                                        :
                                                        <>
                                                        {
                                                        !selected_assistants_chef_clinique_piece_fournir_File ?
                                                            <button
                                                            onClick={handle_assistants_chef_clinique_piece_fournir_ButtonClick}
                                                            type='button'
                                                            className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                            </button>
                                                            :
                                                            <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                            <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                            <span className=' underline '> ({(selected_assistants_chef_clinique_piece_fournir_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                        }
                                                        </>
                                                    }
                                                    
                                                    <div>
                                                    {
                                                        ( concoursrecemmentlance.assistant_chef_clinique_piece_fournir && concoursrecemmentlance.assistant_chef_clinique_piece_fournir.code) ?
                                                        <div>
                                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_chef_clinique_piece_fournir.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.assistant_chef_clinique_piece_fournir.url} </a>
                                                            <p className=' flex flex-row gap-2 '> 
                                                              <Button onClick={()=>retirerFichier_assistants_chef_clinique_piece_fournir("Supprimer pièces à fournir ASSISTANT CHEF CLINIQUE", "pièces à fournir ASSISTANT CHEF CLINIQUE",concoursrecemmentlance.assistant_chef_clinique_piece_fournir.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                              <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.assistant_chef_clinique_piece_fournir.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                            </p>
                                                        </div>
                                                        :
                                                        <>
                                                        {
                                                        !selected_assistants_chef_clinique_piece_fournir_File ?
                                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                            
                                                            </div>
                                                            :
                                                            <div>
                                                                <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_assistants_chef_clinique_piece_fournir_File && selected_assistants_chef_clinique_piece_fournir_File.file.name} </p>
                                                                <p className=' flex flex-row gap-2 '> 
                                                                    <Button onClick={()=>retirerFichier_assistants_chef_clinique_piece_fournir_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                </p>
                                                            </div>
                                                        }
                                                        </>
                                                    }
                                                    </div>
                
                
                                                </div>
                                                
                
                                                </div>
                                            </div>
                                        </div>                                                   
                                    </div>
                                </div>
                                
                                    
                            </div>

                        </div>
                    </div>

                    <div className="grid grid-cols-1 mb-4" >
                        <div className=' '>
                            <label className='flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-600 mb-0 '> 
                                <span> Communiqué relatif à la periode des entretiens <span className=' text-red-500 '> </span> </span>
                            </label>

                            <div className=' grid grid-cols-1 mb-1  '>
                                <div className=' mt-0 w-full  '>
                                    <div className=' grid grid-cols-1 py-0 '>
                                        <div className=' mb-0'>
                                            
                                            <div className=' w-full p-1 '>
                                                {/* Input file caché */}
                                                <input
                                                    ref={communique_periode_entretien_fileInputRef}
                                                    type="file"
                                                    onChange={handle_communique_periode_entretien_FileChange}
                                                    className="hidden"
                                                    accept=".pdf"
                                                />
                                                <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                    {/* Bouton personnalisé */}
                                                    {
                                                        concoursrecemmentlance.communique_periode_entretien?
                                                        <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                        >
                                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                            <span className=' underline '> ({ concoursrecemmentlance.communique_periode_entretien.taille && (concoursrecemmentlance.communique_periode_entretien.taille / 1024).toFixed(2)} Ko) </span>
                                                        </button>
                                                        :
                                                        <>
                                                        {
                                                        !selected_communique_periode_entretien_File ?
                                                            <button
                                                            onClick={handle_communique_periode_entretien_ButtonClick}
                                                            type='button'
                                                            className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                            </button>
                                                            :
                                                            <button
                                                            type='button'
                                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                                <span className=' underline '> ({(selected_communique_periode_entretien_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                        }
                                                        </>
                                                    }
                                                    
                                                    <div>
                                                    {
                                                        concoursrecemmentlance.communique_periode_entretien?
                                                        <div>
                                                            <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.communique_periode_entretien.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.communique_periode_entretien.url} </a>
                                                            <p className=' flex flex-row gap-2 '> 
                                                              <Button onClick={()=>retirerFichier_communique_periode_entretien("Supprimer le communiqué relatif à la periode des entretiens", "le communiqué relatif à la periode des entretiens",concoursrecemmentlance.communique_periode_entretien.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                              <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.communique_periode_entretien.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                            </p>
                                                        </div>
                                                        :
                                                        <>
                                                        {
                                                        !selected_communique_periode_entretien_File ?
                                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                            
                                                            </div>
                                                            :
                                                            <div>
                                                                <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_communique_periode_entretien_File && selected_communique_periode_entretien_File.file.name} </p>
                                                                <p className=' flex flex-row gap-2 '> 
                                                                    <Button onClick={()=>retirerFichier_communique_periode_entretien_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                </p>
                                                            </div>
                                                        }
                                                        </>
                                                    }
                                                    </div>
                
                
                                                </div>
                                                
                
                                            </div>
                                        </div>
                                    </div>                                                   
                                </div>
                            </div>             
                            

                            <div className=' mb-0  mt-4 '>
                                <label className='flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-600 mb-0 '> 
                                  <span> Liste des UE fondamentales par discipline <span className=' text-red-500 '> </span> </span>
                                </label>
                                <p className=' text-[12px] font-normal text-gray-600 ml-2 md:ml-4 mt-2 mb-1  '> - Assistants</p>

                                <div className=' grid grid-cols-1 mb-1 ml-2 md:ml-4 '>
                                    <div className=' mt-0 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                
                                                <div className=' w-full p-1 '>
                                                    {/* Input file caché */}
                                                    <input
                                                        ref={liste_ue_fondamentale_assistants_fileInputRef}
                                                        type="file"
                                                        onChange={handle_liste_ue_fondamentale_assistants_FileChange}
                                                        className="hidden"
                                                        accept=".pdf"
                                                    />
                                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                        {/* Bouton personnalisé */}
                                                        {
                                                            concoursrecemmentlance.liste_ue_fondamentale_assistant?
                                                            <button
                                                                type='button'
                                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                                <span className=' underline '> ({ concoursrecemmentlance.liste_ue_fondamentale_assistant.taille && (concoursrecemmentlance.liste_ue_fondamentale_assistant.taille / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                            :
                                                            <>
                                                            {
                                                            !selected_liste_ue_fondamentale_assistants_File ?
                                                                <button
                                                                onClick={handle_liste_ue_fondamentale_assistants_ButtonClick}
                                                                type='button'
                                                                className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                                </button>
                                                                :
                                                                <button
                                                                type='button'
                                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                                    <span className=' underline '> ({(selected_liste_ue_fondamentale_assistants_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                                </button>
                                                            }
                                                            </>
                                                        }
                                                        
                                                        <div>
                                                        {
                                                            concoursrecemmentlance.liste_ue_fondamentale_assistant?
                                                            <div>
                                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_assistant.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.liste_ue_fondamentale_assistant.url} </a>
                                                                <p className=' flex flex-row gap-2 '> 
                                                                  <Button onClick={()=>retirerFichier_liste_ue_fondamentale_discipline_assistants("Supprimer la liste des UE fondamentales par disciplin ASSISTANTS", "Liste des UE fondamentales par discipline ASSISTANTS",concoursrecemmentlance.liste_ue_fondamentale_assistant.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                  <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_assistant.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                                </p>
                                                            </div>
                                                            :
                                                            <>
                                                            {
                                                            !selected_liste_ue_fondamentale_assistants_File ?
                                                                <div className=' flex flex-col gap-1 mt-0 '>  
                                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                                </div>
                                                                :
                                                                <div>
                                                                    <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_liste_ue_fondamentale_assistants_File && selected_liste_ue_fondamentale_assistants_File.file.name} </p>
                                                                    <p className=' flex flex-row gap-2 '> 
                                                                        <Button onClick={()=>retirerFichier_liste_ue_fondamentale_assistants_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                    </p>
                                                                </div>
                                                            }
                                                            </>
                                                        }
                                                        </div>
                    
                    
                                                    </div>
                                                    
                    
                                                </div>
                                            </div>
                                        </div>                                                   
                                    </div>
                                </div>             
                            
                            </div>

                            <div className=' mb-0  mt-2 ml-2 md:ml-4 '>
                                <p className=' text-[12px] font-normal text-gray-600 mt-2 mb-1 '> - Attachés de recherche </p>
                                <div className=' grid grid-cols-1 mb-1 '>
                                    <div className=' mt-0 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                
                                                <div className=' w-full p-1 '>
                                                    {/* Input file caché */}
                                                    <input
                                                        ref={liste_ue_fondamentale_attaches_recherche_fileInputRef}
                                                        type="file"
                                                        onChange={handle_liste_ue_fondamentale_attaches_recherche_FileChange}
                                                        className="hidden"
                                                        accept=".pdf"
                                                    />
                                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                        {/* Bouton personnalisé */}
                                                        {
                                                            concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche?
                                                            <button
                                                                type='button'
                                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                                <span className=' underline '> ({ concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.taille && (concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.taille / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                            :
                                                            <>
                                                            {
                                                            !selected_liste_ue_fondamentale_attaches_recherche_File ?
                                                                <button
                                                                onClick={handle_liste_ue_fondamentale_attaches_recherche_ButtonClick}
                                                                type='button'
                                                                className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                                </button>
                                                                :
                                                                <button
                                                                type='button'
                                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                                    <span className=' underline '> ({(selected_liste_ue_fondamentale_attaches_recherche_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                                </button>
                                                            }
                                                            </>
                                                        }
                                                        
                                                        <div>
                                                        {
                                                            concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche?
                                                            <div>
                                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.url} </a>
                                                                <p className=' flex flex-row gap-2 '> 
                                                                  <Button onClick={()=>retirerFichier_liste_ue_fondamentale_discipline_attaches_recherche("Supprimer la liste des UE fondamentales par discipline ATTACHES DE RECHERCHE", "Liste des UE fondamentales par discipline ATTACHES DE RECHERCHE",concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                  <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_attaches_recherche.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                                </p>
                                                            </div>
                                                            :
                                                            <>
                                                            {
                                                            !selected_liste_ue_fondamentale_attaches_recherche_File ?
                                                                <div className=' flex flex-col gap-1 mt-0 '>  
                                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                                </div>
                                                                :
                                                                <div>
                                                                    <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_liste_ue_fondamentale_assistants_File && selected_liste_ue_fondamentale_assistants_File.file.name} </p>
                                                                    <p className=' flex flex-row gap-2 '> 
                                                                        <Button onClick={()=>retirerFichier_liste_ue_fondamentale_attaches_recherche_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                    </p>
                                                                </div>
                                                            }
                                                            </>
                                                        }
                                                        </div>
                    
                    
                                                    </div>
                                                    
                    
                                                </div>
                                            </div>
                                        </div>                                                   
                                    </div>
                                </div>             
                            
                            </div>

                            <div className=' mb-0  mt-2 ml-2 md:ml-4 '>
                                <p className=' text-[12px] font-normal text-gray-600 ml-2 mt-2 mb-1 '> - Assistants chef de clinique </p>
                                <div className=' grid grid-cols-1 mb-1 '>
                                    <div className=' mt-0 w-full  '>
                                        <div className=' grid grid-cols-1 py-0 '>
                                            <div className=' mb-0'>
                                                
                                                <div className=' w-full p-1 '>
                                                    {/* Input file caché */}
                                                    <input
                                                        ref={liste_ue_fondamentale_assistants_chef_clinique_fileInputRef}
                                                        type="file"
                                                        onChange={handle_liste_ue_fondamentale_assistants_chef_clinique_FileChange}
                                                        className="hidden"
                                                        accept=".pdf"
                                                    />
                                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                                        {/* Bouton personnalisé */}
                                                        {
                                                            concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique?
                                                            <button
                                                                type='button'
                                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                            >
                                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                                <span className=' underline '> ({ concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.taille && (concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.taille / 1024).toFixed(2)} Ko) </span>
                                                            </button>
                                                            :
                                                            <>
                                                            {
                                                            !selected_liste_ue_fondamentale_assistants_chef_clinique_File ?
                                                                <button
                                                                onClick={handle_liste_ue_fondamentale_assistants_chef_clinique_ButtonClick}
                                                                type='button'
                                                                className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                                </button>
                                                                :
                                                                <button
                                                                type='button'
                                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                                >
                                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                                    <span className=' underline '> ({(selected_liste_ue_fondamentale_assistants_chef_clinique_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                                </button>
                                                            }
                                                            </>
                                                        }
                                                        
                                                        <div>
                                                        {
                                                            concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique?
                                                            <div>
                                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.url} </a>
                                                                <p className=' flex flex-row gap-2 '> 
                                                                  <Button onClick={()=>retirerFichier_liste_ue_fondamentale_discipline_assistants_chef_clinique("Supprimer la liste des UE fondamentales par disciplin ASSISTANTS CHEF CLINIQUE", "Liste des UE fondamentales par discipline ASSISTANTS CHEF CLINIQUE",concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                  <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.liste_ue_fondamentale_assistants_chef_clinique.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                                </p>
                                                            </div>
                                                            :
                                                            <>
                                                            {
                                                            !selected_liste_ue_fondamentale_assistants_chef_clinique_File ?
                                                                <div className=' flex flex-col gap-1 mt-0 '>  
                                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                                    <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                                </div>
                                                                :
                                                                <div>
                                                                    <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_liste_ue_fondamentale_assistants_chef_clinique_File && selected_liste_ue_fondamentale_assistants_chef_clinique_File.file.name} </p>
                                                                    <p className=' flex flex-row gap-2 '> 
                                                                        <Button onClick={()=>retirerFichier_liste_ue_fondamentale_assistants_chef_clinique_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                                    </p>
                                                                </div>
                                                            }
                                                            </>
                                                        }
                                                        </div>
                    
                    
                                                    </div>
                                                    
                    
                                                </div>
                                            </div>
                                        </div>                                                   
                                    </div>
                                </div>             
                            
                            </div>

                        </div>
                    </div>

                    <div className="grid grid-cols-1 mb-4 " >
                        <div>
                            <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                              <span> Guide de notation <span className=' text-red-500 '> </span> </span>
                            </label>
                            
                            <div className=' mb-0 ml-2 md:ml-4 '>
                                <label className='flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-500 mb-0 '> 
                                  <span> Entretien 1 <span className=' text-red-500 '> </span> </span>
                                </label>

                                <div className=' w-full p-1 '>
                                    {/* Input file caché */}
                                    <input
                                        ref={guide_notation_entretien1_fileInputRef}
                                        type="file"
                                        onChange={handle_guide_notation_entretien1_FileChange}
                                        className="hidden"
                                        accept=".pdf"
                                    />
                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                        {/* Bouton personnalisé */}
                                        {
                                            concoursrecemmentlance.guide_notation_entretien1?
                                            <button
                                                type='button'
                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                <span className=' underline '> ({ concoursrecemmentlance.guide_notation_entretien1.taille && (concoursrecemmentlance.guide_notation_entretien1.taille / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                            :
                                            <>
                                                {
                                                !selected_guide_notation_entretien1_File ?
                                                <button
                                                    onClick={handle_guide_notation_entretien1_ButtonClick}
                                                    type='button'
                                                    className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                </button>
                                                :
                                                <button
                                                    type='button'
                                                    className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                    <span className=' underline '> ({(selected_guide_notation_entretien1_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                </button>
                                                }
                                            </>
                                        }
                                                        
                                        <div>
                                        {
                                        concoursrecemmentlance.guide_notation_entretien1?
                                            <div>
                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.guide_notation_entretien1.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.guide_notation_entretien1.url} </a>
                                                <p className=' flex flex-row gap-2 '> 
                                                    <Button onClick={()=>retirerFichier_guide_notation_entretien1("Supprimer le guide de notation entretien 1", "Guide de notation entretien 1 ",concoursrecemmentlance.guide_notation_entretien1.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                    <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.guide_notation_entretien1.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                </p>
                                            </div>
                                            :
                                            <>
                                                {
                                                !selected_guide_notation_entretien1_File ?
                                                    <div className=' flex flex-col gap-1 mt-0 '>  
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                    </div>
                                                    :
                                                    <div>
                                                        <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_guide_notation_entretien1_File && selected_guide_notation_entretien1_File.file.name} </p>
                                                        <p className=' flex flex-row gap-2 '> 
                                                            <Button onClick={()=>retirerFichier_guide_notation_entretien1_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                        </p>
                                                    </div>
                                                }
                                            </>
                                        }
                                        </div>
                    
                    
                                    </div>
                                                    
                    
                                </div>        
                                
                                <label className='flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-500 mb-0 mt-2 '> 
                                  <span> Entretien 2 <span className=' text-red-500 '> </span> </span>
                                </label>

                                <div className=' w-full p-1 '>
                                    {/* Input file caché */}
                                    <input
                                        ref={guide_notation_entretien2_fileInputRef}
                                        type="file"
                                        onChange={handle_guide_notation_entretien2_FileChange}
                                        className="hidden"
                                        accept=".pdf"
                                    />
                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                        {/* Bouton personnalisé */}
                                        {
                                            concoursrecemmentlance.guide_notation_entretien2?
                                            <button
                                                type='button'
                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                <span className=' underline '> ({ concoursrecemmentlance.guide_notation_entretien2.taille && (concoursrecemmentlance.guide_notation_entretien2.taille / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                            :
                                            <>
                                                {
                                                !selected_guide_notation_entretien2_File ?
                                                <button
                                                    onClick={handle_guide_notation_entretien2_ButtonClick}
                                                    type='button'
                                                    className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                </button>
                                                :
                                                <button
                                                    type='button'
                                                    className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                    <span className=' underline '> ({(selected_guide_notation_entretien2_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                </button>
                                                }
                                            </>
                                        }
                                                        
                                        <div>
                                        {
                                        concoursrecemmentlance.guide_notation_entretien2?
                                            <div>
                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.guide_notation_entretien2.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.guide_notation_entretien2.url} </a>
                                                <p className=' flex flex-row gap-2 '> 
                                                    <Button onClick={()=>retirerFichier_guide_notation_entretien2("Supprimer le guide de notation entretien 2", "Guide de notation entretien 2 ",concoursrecemmentlance.guide_notation_entretien2.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                    <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.guide_notation_entretien2.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                </p>
                                            </div>
                                            :
                                            <>
                                                {
                                                !selected_guide_notation_entretien2_File ?
                                                    <div className=' flex flex-col gap-1 mt-0 '>  
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                    </div>
                                                    :
                                                    <div>
                                                        <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_guide_notation_entretien2_File && selected_guide_notation_entretien2_File.file.name} </p>
                                                        <p className=' flex flex-row gap-2 '> 
                                                            <Button onClick={()=>retirerFichier_guide_notation_entretien2_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                        </p>
                                                    </div>
                                                }
                                            </>
                                        }
                                        </div>
                    
                    
                                    </div>
                                                    
                    
                                </div>        
                                
                                
                            </div>

                        </div>
                    </div>

                    <div className="grid grid-cols-1 mb-4 " >
                        <div>
                            <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                              <span> Autres documents supplementaires importants <span className=' text-red-500 '> </span> </span>
                            </label>
                            
                            <div className=' mb-0 ml-2 md:ml-4 '>
                                <label className='flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-500 mb-0 '> 
                                  <span> Document supplementaire 1 <span className=' text-red-500 '></span> </span>
                                </label>

                                <div className=' w-full p-1 '>
                                    {/* Input file caché */}
                                    <input
                                        ref={document_derniere_minute1_fileInputRef}
                                        type="file"
                                        
                                        onChange={handle_document_derniere_minute1_FileChange}
                                        className="hidden"
                                        accept=".pdf"
                                    />
                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                        {/* Bouton personnalisé */}
                                        {
                                            concoursrecemmentlance.autre_document1?
                                            <button
                                                type='button'
                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                <span className=' underline '> ({ concoursrecemmentlance.autre_document1.taille && (concoursrecemmentlance.autre_document1.taille / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                            :
                                            <>
                                                {
                                                !selected_document_derniere_minute1_File ?
                                                <button
                                                    onClick={handle_document_derniere_minute1_ButtonClick}
                                                    type='button'
                                                    className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                </button>
                                                :
                                                <button
                                                    type='button'
                                                    className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                    <span className=' underline '> ({(selected_document_derniere_minute1_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                </button>
                                                }
                                            </>
                                        }
                                                        
                                        <div>
                                        {
                                        concoursrecemmentlance.autre_document1?
                                            <div>
                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.autre_document1.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.autre_document1.url} </a>
                                                <p className=' flex flex-row gap-2 '> 
                                                    <Button onClick={()=>retirerFichier_autre_document1("Supprimer le document supplementaire 1", "Document supplementaire 1 ",concoursrecemmentlance.autre_document1.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                    <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.autre_document1.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                </p>
                                            </div>
                                            :
                                            <>
                                                {
                                                !selected_document_derniere_minute1_File ?
                                                    <div className=' flex flex-col gap-1 mt-0 '>  
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                    </div>
                                                    :
                                                    <div>
                                                        <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_document_derniere_minute1_File && selected_document_derniere_minute1_File.file.name} </p>
                                                        <p className=' flex flex-row gap-2 '> 
                                                            <Button onClick={()=>retirerFichier_document_derniere_minute1_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                        </p>
                                                    </div>
                                                }
                                            </>
                                        }
                                        </div>
                    
                    
                                    </div>
                                                    
                    
                                </div>
                                
                            </div>

                            <div className=' mb-0 ml-2 md:ml-4 mt-2 '>
                                <label className='flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-500 mb-0 '> 
                                  <span> Document supplementaire 2 <span className=' text-red-500 '></span> </span>
                                </label>

                                <div className=' w-full p-1 '>
                                    {/* Input file caché */}
                                    <input
                                        ref={document_derniere_minute2_fileInputRef}
                                        type="file"
                                        onChange={handle_document_derniere_minute2_FileChange}
                                        className="hidden"
                                        accept=".pdf"
                                    />
                                    <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                        {/* Bouton personnalisé */}
                                        {
                                            concoursrecemmentlance.autre_document2?
                                            <button
                                                type='button'
                                                className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                                <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                                <span className=' underline '> ({ concoursrecemmentlance.autre_document2.taille && (concoursrecemmentlance.autre_document2.taille / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                            :
                                            <>
                                                {
                                                !selected_document_derniere_minute2_File ?
                                                <button
                                                    onClick={handle_document_derniere_minute2_ButtonClick}
                                                    type='button'
                                                    className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                                    <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                                </button>
                                                :
                                                <button
                                                    type='button'
                                                    className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                                >
                                                    <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                                    <span className=' underline '> ({(selected_document_derniere_minute2_File.file.size / 1024).toFixed(2)} Ko) </span>
                                                </button>
                                                }
                                            </>
                                        }
                                                        
                                        <div>
                                        {
                                        concoursrecemmentlance.autre_document2?
                                            <div>
                                                <a href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.autre_document2.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {concoursrecemmentlance.autre_document2.url} </a>
                                                <p className=' flex flex-row gap-2 '> 
                                                    <Button onClick={()=>retirerFichier_autre_document2("Supprimer le document supplementaire 2", "Document supplementaire 2 ",concoursrecemmentlance.autre_document2.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                    <a  href={`/recrutementsuperieur/espace-administrateur/documentconcours/${concoursrecemmentlance.autre_document2.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                                </p>
                                            </div>
                                            :
                                            <>
                                                {
                                                !selected_document_derniere_minute2_File ?
                                                    <div className=' flex flex-col gap-1 mt-0 '>  
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                        <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                                                
                                                    </div>
                                                    :
                                                    <div>
                                                        <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_document_derniere_minute2_File && selected_document_derniere_minute2_File.file.name} </p>
                                                        <p className=' flex flex-row gap-2 '> 
                                                            <Button onClick={()=>retirerFichier_document_derniere_minute2_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                                        </p>
                                                    </div>
                                                }
                                            </>
                                        }
                                        </div>
                    
                    
                                    </div>
                                                    
                    
                                </div>
                                
                            </div>

                            
                        </div>
                      </div>
                      
                      <h2 className=' text-sm font-semibold text-gray-900 mb-1 '>
                        Les etapes du concours
                      </h2>

                      <div className=" mb-4 ml-2 " >
                        <label className=' text-sm font-semibold text-gray-700 mb-1 '> 
                            <span> Inscription en ligne des candidats <span className=' text-red-500 '> </span> </span>
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2 " >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Date de debut <span className=' text-red-500 '></span> </label>
                              <TextInput
                                id="date_debut_inscription"
                                type="date"
                                name="date_debut_inscription"
                                value={formData.date_debut_inscription?formatDateString(formData.date_debut_inscription):""}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                                placeholder='Entrer date de debut inscription'
                                autoComplete='off'
                                onChange={handleDatedebutinscriptionChange}
                              />
                          </div>
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Date de fin <span className=' text-red-500 '> </span> </label>
                            <TextInput
                              id="date_fin_inscription"
                              type="date"
                              name="date_fin_inscription"
                              value={formData.date_fin_inscription?formatDateString(formData.date_fin_inscription):""}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                              placeholder='Entrer date de fin inscription'
                              autoComplete='off'
                              onChange={handleDatefininscriptionChange}
                            />

                          </div>
                        </div> 
                        <div className="grid grid-cols-1 mb-2" >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Site d'inscrption <span className=' text-red-500 '> </span> </label>
                              <TextInput
                                id="site_inscription"
                                type="text"
                                name="site_inscription"
                                value={formData.site_inscription}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                                placeholder='Entrer site inscription'
                                autoComplete='off'
                                onChange={handleSiteinscriptionChange}
                              />
                          </div>
                         
                        </div>
                          
                      </div>

                      
                      <div className=" mb-4 ml-2 " >
                        <label className=' text-sm font-semibold text-gray-700 mb-1 '> 
                            <span> Reception de dossier <span className=' text-red-500 '> </span> </span>
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2 " >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Date de debut <span className=' text-red-500 '></span> </label>
                              <TextInput
                                id="date_debut_reception_dossier"
                                type="date"
                                name="date_debut_reception_dossier"
                                value={formatDateString(formData.date_debut_reception_dossier)}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_debut_reception_dossier?' bg-blue-50 ':''} `} 
                                placeholder='Entrer date de debut de reception des dossiers'
                                autoComplete='off'
                                onChange={handleDatedebutreceptiondossierChange}
                              />
                          </div>
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Date de fin <span className=' text-red-500 '> </span> </label>
                            <TextInput
                              id="date_fin_reception_dossier"
                              type="date"
                              name="date_fin_reception_dossier"
                              value={formatDateString(formData.date_fin_reception_dossier)}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_fin_reception_dossier?' bg-blue-50 ':''} `} 
                              placeholder='Entrer date de fin de reception des dossiers'
                              autoComplete='off'
                              onChange={handleDatefinreceptiondossierChange}
                            />

                          </div>
                        </div> 
                        <div className="grid grid-cols-1 mb-2" >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Lieu de reception des dossiers <span className=' text-red-500 '> </span> </label>
                              <TextInput
                                id="site_reception_dossier"
                                type="text"
                                name="site_reception_dossier"
                                value={formData.site_reception_dossier}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                                placeholder='Entrer lieu de reception des dossiers'
                                autoComplete='off'
                                onChange={handleLieureceptiondossierChange}
                              />
                          </div>
                         
                        </div>
                          
                      </div>

                      <div className=" mb-4 ml-2" >
                        <label className=' text-sm font-semibold text-gray-700 mb-1 '> 
                            <span> Entretien <span className=' text-red-500 '> </span> </span>
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2" >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Date de debut <span className=' text-red-500 '> </span> </label>
                              <TextInput
                                id="date_debut_entretien"
                                type="date"
                                name="date_debut_entretien"
                                value={formatDateString(formData.date_debut_entretien)}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_debut_entretien?' bg-blue-50 ':''} `} 
                                placeholder='Entrer date de debut entretien'
                                autoComplete='off'
                                onChange={handleDatedebutentretienChange}
                              />
                          </div>
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Date de fin <span className=' text-red-500 '> </span> </label>
                            <TextInput
                              id="date_fin_entretien"
                              type="date"
                              name="date_fin_entretien"
                              value={formatDateString(formData.date_fin_entretien)}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_fin_entretien?' bg-blue-50 ':''} `} 
                              placeholder='Entrer date de fin des entretiens'
                              autoComplete='off'
                              onChange={handleDatefinentretienChange}
                            />

                          </div>
                        </div> 
                        <div className="grid grid-cols-1 mb-2" >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Lieu des entretiens <span className=' text-red-500 '> </span> </label>
                              <TextInput
                                id="site_entretien"
                                type="text"
                                name="site_entretien"
                                value={formData.site_entretien}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.site_entretien?' bg-blue-50 ':''} `} 
                                placeholder='Entrer le lieu des entretiens'
                                autoComplete='off'
                                onChange={handleLieuentretienChange}
                              />
                          </div>
                         
                        </div>
                          
                      </div>

                      <div className=" mb-2 ml-2 " >
                        <label className=' text-sm font-semibold text-gray-700 mb-1 '> 
                            <span> Deliberation <span className=' text-red-500 '> </span> </span>
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2" >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Date de debut <span className=' text-red-500 '> </span> </label>
                              <TextInput
                                id="date_debut_deliberation"
                                type="date"
                                name="date_debut_deliberation"
                                value={formatDateString(formData.date_debut_deliberation)}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_debut_deliberation?' bg-blue-50 ':''} `} 
                                placeholder='Entrer date de debut des deliberations'
                                autoComplete='off'
                                onChange={handleDatedebutdeliberationChange}
                              />
                          </div>
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Date de fin <span className=' text-red-500 '> </span> </label>
                            <TextInput
                              id="date_fin_deliberation"
                              type="date"
                              name="date_fin_deliberation"
                              value={formatDateString(formData.date_fin_deliberation)}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_fin_deliberation?' bg-blue-50 ':''} `} 
                              placeholder='Entrer date de fin des deliberations '
                              autoComplete='off'
                              onChange={handleDatefindeliberationChange}
                            />

                          </div>
                        </div>
                        <div className="grid grid-cols-1 mb-2" >
                          <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Lieu de Deliberation <span className=' text-red-500 '> </span> </label>
                              <TextInput
                                id="site_deliberation"
                                type="text"
                                name="site_deliberation"
                                value={formData.site_deliberation}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                                placeholder='Entrer lieu de deliberation'
                                autoComplete='off'
                                onChange={handleLieudeliberationChange}
                              />
                          </div>
                         
                        </div> 
                          
                      </div>

                      <div className=' grid grid-cols-1 pb-4 pt-4 '>
                        <button 
                          type="submit" 
                          className="text-white flex flex-row items-center justify-center gap-2 w-full mt-2 bg-green-600 font-semibold hover:bg-green-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-green-400 rounded-lg text-sm text-center py-2  mb-0"
                        >
                          <FaGraduationCap className=" w-4 h-4 " />
                          ENREGISTER LES MODIFICATIONS
                        </button>
                      </div>

                    </form>
                    
                </div>

                <Modal
                  show={showModal}
                  maxWidth = 'lg'
                  closeable = {showModal}
                  onClose={onCloseModal}
                >
                  <Card>
                    <CardHeader>
                      <h2 className='px-4 pt-4 text-xl font-[700] flex items-center justify-between '> {titre_modal} <Button onClick={()=>setShowModal(false)} className=' bg-gray-100 hover:bg-gray-200 p-2 '> <FaX className=' text-2xl '/> </Button></h2>
                    </CardHeader>
                    <CardContent>
                      <p className='py-4 px-4'> {"Etes-vous sûr de vouloir supprimer "} :  <strong> {libelle_supression}</strong> ?</p>
                    </CardContent>
                    <CardHeader>
                      <div className=' mb-6 flex flex-row items-center justify-center gap-4 '>
                        <Button onClick={()=>setShowModal(false)} className=' text-sm border border-gray-500 font-[500] hover:bg-gray-100 px-2 py-1 rounded-full '> Annuler  </Button>
                        <Button onClick={()=>supprimerFichier()} className=' text-sm bg-red-600 hover:bg-red-500 font-[500] hover:text-white px-2 py-1 rounded-full text-white '> Supprimer </Button>
                      </div>
                    </CardHeader>
                  </Card>
                                                      
                </Modal>

            </div>
            <FootermainEspacecompte />
          </div>
        </main>
      </div>
    </div>
  );
}