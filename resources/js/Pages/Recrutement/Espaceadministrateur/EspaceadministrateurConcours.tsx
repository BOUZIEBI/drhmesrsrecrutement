import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, CircleCheckBig, Upload } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaCheck, FaCog, FaDatabase, FaDownload, FaFileImport, FaFolder, FaGraduationCap, FaHome, FaPencilAlt, FaUserFriends, FaUsers } from 'react-icons/fa';
import { FaHouse } from "react-icons/fa6";
import { FaFilePen } from 'react-icons/fa6';
import FootermainRecrutement from '@/Layouts/FootermainRecrutementLayout';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import TextInput from '@/Components/TextInput';
import { Button } from '@headlessui/react';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsEspaceadministrateurconcours{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  typesessions:Typesession[]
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

interface NewsFormData {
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

interface SelectedFile {
  file: File;
  width: number | null;
  height: number | null;
  preview: string | null;
}

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , typeconcours , typesessions }:PropsEspaceadministrateurconcours) {

    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    const [formData, setFormData] = useState<NewsFormData>({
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
      setData('site_inscription',e.target.value)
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

    const handleDatelancementconcoursChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('date_lancement_concours',e.target.value)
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
      },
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
    ///liste_ue_fondamentale_assistants_fileInputRef.current?.click();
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
    post(route('enregistrerlancementconcours'));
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
                          Planifier le concours
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4" >
                          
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

                      <div className="grid grid-cols-1 md:grid-cols-2 mb-4" >
                        <div>
                          <label className=' text-sm font-semibold text-gray-500 '> Date de lancement du concours <span className=' text-red-500 '> </span> </label>
                          <TextInput
                            id="date_lancement_concours"
                            type="date"
                            name="date_lancement_concours"
                            value={formData.date_lancement_concours}
                            className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.anneeconcours?' bg-blue-50 ':''} `} 
                            placeholder='Entrer date de lancement du concours'
                            autoComplete='off'
                            onChange={handleDatelancementconcoursChange}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 mb-8" >
                        <div>
                            <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                              <input
                                type="checkbox"
                                onChange={handleStatutassistantsChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                              />
                              <span> Assistants <span className=' text-red-500 '> </span> </span>
                            </label>
                            
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 mb-8" >
                        <div>
                            <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                              <input
                                type="checkbox"
                                onChange={handleStatutattachesrechercheChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                              />
                              <span> Attachés de recherche <span className=' text-red-500 '> </span> </span>
                            </label>
                          
                        </div>
                      </div>

                      <div className="grid grid-cols-1 mb-8" >
                        <div>
                            <label className='inline-flex flex-row items-center justify-start gap-2 text-sm font-semibold text-gray-700 mb-1 '> 
                              <input
                                type="checkbox"
                                onChange={handleStatutassistantschefcliniqueChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                              />
                              <span> Assistants chef de clinique <span className=' text-red-500 '> </span> </span>
                            </label>
                            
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
                                value={formData.date_debut_inscription}
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_debut_inscription?' bg-blue-50 ':''} `} 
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
                              value={formData.date_fin_inscription}
                              className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.date_fin_inscription?' bg-blue-50 ':''} `} 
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
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.site_inscription?' bg-blue-50 ':''} `} 
                                placeholder="Entrer le site d'inscription"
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
                                id="premiere_phase_date_debut"
                                type="date"
                                name="premiere_phase_date_debut"
                                value={formData.date_debut_reception_dossier}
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
                              value={formData.date_fin_reception_dossier}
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
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.site_reception_dossier?' bg-blue-50 ':''} `} 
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
                                value={formData.date_debut_entretien}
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
                              value={formData.date_fin_entretien}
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
                                value={formData.date_debut_deliberation}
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
                              value={formData.date_fin_deliberation}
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
                                className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.site_deliberation?' bg-blue-50 ':''} `} 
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
                          disabled={processing}
                          className="text-white flex flex-row items-center justify-center gap-2 w-full mt-2 bg-green-600 font-semibold hover:bg-green-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-green-400 rounded-lg text-sm text-center py-2  mb-0"
                        >

                          {processing ? (
                              <div className=' flex flex-row items-center justify-center gap-4'>
                                <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                Enregistrement en cours
                              </div>                 
                            ) : (
                              <>
                                <FaGraduationCap className=" w-4 h-4 " />
                                Lancer le concours 
                              </>
                            )
                          }
                        </button>
                      </div>

                    </form>
                    
                </div>

            </div>
            <FootermainEspacecompte />
          </div>
        </main>
      </div>
    </div>
  );
}