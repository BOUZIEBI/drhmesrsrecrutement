import React, { useEffect, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronsLeft, Upload, ArrowRight, CircleCheckBig, Bold } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiFillSave, AiOutlineFilePdf, AiOutlineForm, AiOutlineSave, AiTwotoneSave } from "react-icons/ai";
import { BsBuildingFill, BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaFileImport, FaFolderOpen, FaHome, FaPencilAlt } from 'react-icons/fa';
import { FaFilePen, FaHouse, FaX } from 'react-icons/fa6';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import { BiSolidFilePdf, BiSolidSave } from 'react-icons/bi';
import { Button } from '@headlessui/react';
import toast, { Toaster } from 'react-hot-toast';
import Modal from '@/Components/Modal';
import { Card, CardContent, CardHeader } from '@/Components/ui/card';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import Conditionscandidature from '@/Layouts/ConditionscandidatureLayout';

interface PropsEspacecandidat{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  enregistrement_effectue_avec_succee:string,
  concourslance:Concourslance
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
    photocandidat:Photocandidat_data;
    demandemanuscritecandidature:Demandemanuscritecandidature_data;
    extraitactenaissance:Extraitactenaissance_data;
    certificatnationalite:Certificatnationalite_data;
    cartecmu:Cartecmu_data;
    acteindividualite:Acteindividualite_data;
    casierjudiciaire:Casierjudiciaire_data;
    certificatdenonbegaiement:Certificatdenonbegaiement_data;
    curriculumvitae:Curriculumvitae_data;
    photocopielegalisebac:Photocopielegalisebac_data;
    photocopielegalisediplomepostbac:Photocopielegalisediplome_post_bac_data;
    attestationequivalencediplomeobtenuetranger:Attestationequivalence_diplome_obtenu_etranger_data;
    attestationhomologationdiplomeobtenuetablissementprive:Attestation_homogation_diplome_obtenu_etablissementprive_data;
    photocopiecni:Photocopie_cni_data;
    extraitactemariage:Extrait_acte_mariage_data;
    exemplairethese:Exemplaire_these_data;
    resumeenfrancais:Resume_en_francais_data;
    copiechaquepublicationscientifique:Copie_chaque_publication_scientifique_data;
    titretravaux:Titre_travaux_data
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
    postulations:Postulation[]
}

interface Postulation{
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

interface SelectedFile {
  file: File;
  width: number | null;
  height: number | null;
  preview: string | null;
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

interface Demandemanuscritecandidature_data{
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
interface Extraitactenaissance_data{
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
interface Certificatnationalite_data{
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
interface Cartecmu_data{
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
interface Acteindividualite_data{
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
interface Casierjudiciaire_data{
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
interface Certificatdenonbegaiement_data{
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
interface Curriculumvitae_data{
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
interface Photocopielegalisebac_data{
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
interface Photocopielegalisediplome_post_bac_data{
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
interface Attestationequivalence_diplome_obtenu_etranger_data{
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
interface Attestation_homogation_diplome_obtenu_etablissementprive_data{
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
interface Photocopie_cni_data{
  id:number,
  filename:string,
  extension:string,
  url:string,
  code:string,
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
interface Extrait_acte_mariage_data{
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
interface Exemplaire_these_data{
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
interface Resume_en_francais_data{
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
interface Copie_chaque_publication_scientifique_data{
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
interface Titre_travaux_data{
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

interface ChargerdocumentData {
  photocandidat: File | null | string;
  demandemanuscritecandidature: File | null | string;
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


export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , enregistrement_effectue_avec_succee , concourslance }:PropsEspacecandidat) {
  
  
  const user = usePage().props.auth.user;

  const { ajouterSidebarOpen , isSidebarOpen }=useStore()

  const [pdfUrl, setPdfUrl] = useState<string>('');
  const [modifierInformations, setModifierInformations]=useState<boolean>(true)

  const [showModal, setShowModal]=useState(false)
  const onCloseModal=()=>{
    setShowModal(false)
    return showModal
  }
  
  const supprimerFichier=()=>{
    router.get(`/espacecandidat/supprimer-fichier/${nom_fichier_supprime}/${code_fichier_supprime}`);
  }

  const [isSubmitting,setIsSubmitting]=useState(false)
  const [showTooltip, setShowTooltip] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [title_lien, setTitle_lien]=useState('');

  const [titre_modal, setTitre_modal]=useState("");
  const [libelle_supression, setLibelle_supression]=useState("")
  const [nom_fichier_supprime, setNom_fichier_supprime]=useState('')
  const [code_fichier_supprime, setCode_fichier_supprime]=useState("")

  const [isUpload_photocandidat, setIsUpload_photocandidat]=useState(false)
  const [isUpload_demandemanuscritecandidature, setIsUpload_demandemanuscritecandidature]=useState(false)
  const [isUpload_extraitactenaissance, setIsUpload_extraitactenaissance]=useState(false)
  const [isUpload_certificatnationalite, setIsUpload_certificatnationalite]=useState(false)
  const [isUpload_cartecmu, setIsUpload_cartecmu]=useState(false)
  const [isUpload_acteindividualite, setIsUpload_acteindividualite]=useState(false)
  const [isUpload_casierjudiciaire, setIsUpload_casierjudiciaire]=useState(false)
  const [isUpload_certificatdenonbegaiement, setIsUpload_certificatdenonbegaiement]=useState(false)
  const [isUpload_curriculumvitae, setIsUpload_curriculumvitae]=useState(false)
  const [isUpload_photocopielegalisebac, setIsUpload_photocopielegalisebac]=useState(false)
  const [isUpload_photocopielegalisediplome_post_bac, setIsUpload_photocopielegalisediplome_post_bac]=useState(false)
  const [isUpload_attestationequivalence_diplome_obtenu_etranger, setIsUpload_attestationequivalence_diplome_obtenu_etranger]=useState(false)
  const [isUpload_attestation_homogation_diplome_obtenu_etablissementprive, setIsUpload_attestation_homogation_diplome_obtenu_etablissementprive]=useState(false)
  const [isUpload_photocopie_cni, setIsUpload_photocopie_cni]=useState(false)
  const [isUpload_extrait_acte_mariage, setIsUpload_extrait_acte_mariage]=useState(false)
  const [isUpload_exemplaire_these, setIsUpload_exemplaire_these]=useState(false)
  const [isUpload_resume_en_francais, setIsUpload_resume_en_francais]=useState(false)
  const [isUpload_copie_chaque_publication_scientifique, setIsUpload_copie_chaque_publication_scientifique]=useState(false)
  const [isUpload_titre_travaux, setIsUpload_titre_travaux]=useState(false)

  const [photocandidat , setPhotocandidat]=useState<Photocandidat_data>({
    id:0,
    filename:"",
    extension:"",
    code:"",
    url:"",
    path:"",
    thumb_url:"",
    thumb_path:"",
    taille:0,
    cree_par:"",
    cree_le:"",
    modifie_par:"",
    modifie_le:"", 
    mode:0,
  })

  const [demandemanuscritecandidature_path , setDemandemanuscritecandidature_path]=useState('')
  const [extraitactenaissance_path, setExtraitactenaissance_path]=useState('')
  const [certificatnationalite , setCertificatnationalite]=useState('')
  const [cartecmu_path , setCartecmu_path]=useState('')
  const [acteindividualite_path , setActeindividualite_path]=useState('')
  const [casierjudiciaire_path , setCasierjudiciaire_path]=useState("")
  const [certificatdenonbegaiement_path , setCertificatdenonbegaiement_path]=useState("")
  const [curriculumvitae_path, setCurriculumvitae_path]=useState("")
  const [photocopielegalisebac_path , setPhotocopielegalisebac_path]=useState("")
  const [photocopielegalisediplome_post_bac_path, setPhotocopielegalisediplome_post_bac_path]=useState("")
  const [attestationequivalence_diplome_obtenu_etranger_path , setAttestationequivalence_diplome_obtenu_etranger_path ]=useState("")
  const [attestation_homogation_diplome_obtenu_etablissementprive_path, setAttestation_homogation_diplome_obtenu_etablissementprive]=useState("")


  const [isLoading, setIsLoading]=useState(false)
  const [errorPhotocandidat, setErrorPhotocandidat]=useState(false)
  const [errorDemandemanuscritecandidature, setErrorDemandemanuscritecandidature]=useState(false);


  useEffect(()=>{
    ajouterSidebarOpen(false)

    if(utilisateurConnecte.photocandidat){
      setPhotocandidat(utilisateurConnecte.photocandidat)
    }
    if(utilisateurConnecte.demandemanuscritecandidature){
      setDemandemanuscritecandidature_path(utilisateurConnecte.demandemanuscritecandidature.url)
    }

    let postulation_trouve=false;
    if (utilisateurConnecte.inscription) {
      utilisateurConnecte.inscription.postulations.map((item)=>{
        if (item.statutcandidature.code=="REINITIALISERCONTROLEUR" || item.statutcandidature.code=="INSCRIT") {
          postulation_trouve=true;
          
        }else{
          postulation_trouve=false;
        }
      })
    }

    setModifierInformations(postulation_trouve)
    
  },[utilisateurConnecte])

  useEffect(()=>{
    if(enregistrement_effectue_avec_succee){
      notify_success_message(enregistrement_effectue_avec_succee);
    }
    setData('photocandidat',null)
    setData('demandemanuscritecandidature',null)
    setData('extraitactenaissance',null);
    setData('certificatnationalite',null);
    setData('cartecmu',null);
    setData('acteindividualite',null)
    setData('casierjudiciaire',null)
    setData('certificatdenonbegaiement',null)
    setData('curriculumvitae',null);
    setData('photocopielegalisebac',null)
    setData('photocopielegalisediplome_post_bac',null)
    setData('attestationequivalence_diplome_obtenu_etranger',null)
    setData('attestation_homogation_diplome_obtenu_etablissementprive',null)
    setData('photocopie_cni',null)
    setData('extrait_acte_mariage',null)
    setData('exemplaire_these',null)
    setData('resume_en_francais',null)
    setData('copie_chaque_publication_scientifique',null)
    setData('titre_travaux',null)

    setIsUpload_photocandidat(false)
    setIsUpload_demandemanuscritecandidature(false)
    setIsUpload_extraitactenaissance(false)
    setIsUpload_certificatnationalite(false)
    setIsUpload_cartecmu(false)
    setIsUpload_acteindividualite(false)
    setIsUpload_casierjudiciaire(false)
    setIsUpload_certificatdenonbegaiement(false)
    setIsUpload_curriculumvitae(false)
    setIsUpload_photocopielegalisebac(false)
    setIsUpload_photocopielegalisediplome_post_bac(false)
    setIsUpload_attestationequivalence_diplome_obtenu_etranger(false)
    setIsUpload_attestation_homogation_diplome_obtenu_etablissementprive(false)
    setIsUpload_photocopie_cni(false)
    setIsUpload_extrait_acte_mariage(false)
    setIsUpload_exemplaire_these(false)
    setIsUpload_resume_en_francais(false)
    setIsUpload_copie_chaque_publication_scientifique(false)
    setIsUpload_titre_travaux(false)
    
  },[enregistrement_effectue_avec_succee,utilisateurConnecte])

  const [errors_, setErrors_] = useState<Partial<ChargerdocumentData>>({});
  const { data, setData, post, errors, processing , reset } = useForm<{
    photocandidat: File | null;
    demandemanuscritecandidature:File | null ;
    extraitactenaissance: File | null;
    certificatnationalite: File | null;
    cartecmu: File | null;
    acteindividualite: File | null;
    casierjudiciaire:File | null;
    certificatdenonbegaiement:File | null;
    curriculumvitae:File | null;
    photocopielegalisebac:File | null;
    photocopielegalisediplome_post_bac:File | null;
    attestationequivalence_diplome_obtenu_etranger:File | null;
    attestation_homogation_diplome_obtenu_etablissementprive:File | null;
    photocopie_cni:File | null;
    extrait_acte_mariage: File | null;
    exemplaire_these: File | null;
    resume_en_francais :File | null;
    copie_chaque_publication_scientifique:File | null;
    titre_travaux: File | null;
  }>({
    photocandidat:null,
    demandemanuscritecandidature: null ,
    extraitactenaissance: null,
    certificatnationalite: null,
    cartecmu: null,
    acteindividualite: null,
    casierjudiciaire: null,
    certificatdenonbegaiement: null,
    curriculumvitae: null,
    photocopielegalisebac: null,
    photocopielegalisediplome_post_bac: null,
    attestationequivalence_diplome_obtenu_etranger: null,
    attestation_homogation_diplome_obtenu_etablissementprive:null,
    photocopie_cni:null,
    extrait_acte_mariage: null,
    exemplaire_these: null,
    resume_en_francais: null,
    copie_chaque_publication_scientifique:null,
    titre_travaux: null,
  });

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


  const retourner=()=>{
    history.back()
  }

  const demandecandidaturemanuscriteFileInputRef=useRef<HTMLInputElement>(null);
  const [selectedDemandecandidauremanuscriteFile, setSelectedDemandecandidauremanuscriteFile]=useState<SelectedFile | null>(null);
  const handleDemandecandidauremanuscriteButtonClick = () => {
    demandecandidaturemanuscriteFileInputRef.current?.click();
  };
  const retirerFichierDemandecandidauremanuscrite=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelectedDemandecandidauremanuscriteFile(null)
    setIsUpload_demandemanuscritecandidature(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("demande_manuscrite_candidature");
    setShowModal(true)
  }

  const retirerFichierDemandecandidauremanuscrite_avant=()=>{
    setSelectedDemandecandidauremanuscriteFile(null)
    setIsUpload_demandemanuscritecandidature(false)
    setData('demandemanuscritecandidature',null)
  }

  const handleDemandecandidauremanuscriteFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
   
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('demandemanuscritecandidature',file)
        setSelectedDemandecandidauremanuscriteFile({ file, width: null, height: null, preview: null });
        setIsUpload_demandemanuscritecandidature(true)
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
      
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide")
    }
  };

  const photoFileInputRef=useRef<HTMLInputElement>(null);
  const [selectedPhotoFile, setSelectedPhotoFile]=useState<SelectedFile | null>(null);
  const handlePhotoButtonClick = () => {
    photoFileInputRef.current?.click();
  };
  const retirerFichierPhoto=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelectedPhotoFile(null)
    setIsUpload_photocandidat(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("photo_candidat");
    setShowModal(true)
  }
  const retirerFichierPhoto_avant=()=>{
    setSelectedPhotoFile(null)
    setIsUpload_photocandidat(false)
  }

  const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
    
      if (file) {
        if ( (file.size/1000)<=500 && file.type.startsWith('image/')  ) {

          if ( file.type.split('/')[1]=="jpeg" || file.type.split('/')[1]=="jpg" || file.type.split('/')[1]=="png" ) {
              setData('photocandidat',file)
              setIsUpload_photocandidat(true)
              // Si c'est une image, obtenir les dimensions et l'aperçu
              if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (event: ProgressEvent<FileReader>) => {
                  const img = new Image();
                  img.onload = () => {
                    setSelectedPhotoFile({
                      file,
                      width: img.width,
                      height: img.height,
                      preview: event.target?.result as string
                    });
                  };
                  img.src = event.target?.result as string;
                };
                reader.readAsDataURL(file);
              } else {
                setSelectedPhotoFile({ file, width: null, height: null, preview: null });
              }
          }else{
            notify_message("Le format du fichier est incorrect.")
          }
          

        }else{
          notify_message("La taille du fichier photo a excédé 10Mo")
        }
      }

  };

  useEffect(()=>{
    if(selectedPhotoFile){
      
      if ( (selectedPhotoFile.height && selectedPhotoFile.height<=500 ) || ( selectedPhotoFile.width && selectedPhotoFile.width<=500 )) {     
        console.log('bonne image')
      }else{
        notify_message(" Les dimensions de l'image depassent les dimensions autorisée : 500 x 500")
        retirerFichierPhoto_avant()
      }
    }
  },[selectedPhotoFile])

  const extraitactenaissance_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_extraitactenaissance_File, setSelected_extraitactenaissance_File]=useState<SelectedFile | null>(null);
  const handle_extraitactenaissance_ButtonClick = () => {
    extraitactenaissance_fileInputRef.current?.click();
  };

  const retirerFichier_extraitactenaissance=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_extraitactenaissance_File(null)
    setIsUpload_extraitactenaissance(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("extrait_acte_naissance_jugement_suppletif");
    setShowModal(true)
  }

  const retirerFichier_extraitactenaissance_avant=()=>{
    setSelected_extraitactenaissance_File(null)
    setIsUpload_extraitactenaissance(false)
    setData('extraitactenaissance',null);
  }

  const retirerFichier_certificatnationalite_avant=()=>{
    setSelected_certificatnationalite_File(null)
    setIsUpload_certificatnationalite(false)
    setData('certificatnationalite',null)
  }

  const retirerFichier_cartecmu_avant=()=>{
    setSelected_cartecmu_File(null)
    setIsUpload_cartecmu(false)
    setData('cartecmu',null)
  }


  const handle_extraitactenaissance_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
   
    if (file && file.type === 'application/pdf' ) {
      if ( (file.size/1000000)<=10 ){
        setData('extraitactenaissance',file)
        setIsUpload_extraitactenaissance(true)
        setSelected_extraitactenaissance_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
      
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const certificatnationalite_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_certificatnationalite_File, setSelected_certificatnationalite_File]=useState<SelectedFile | null>(null);
  const handle_certificatnationalite_ButtonClick = () => {
    certificatnationalite_fileInputRef.current?.click();
  };

  const retirerFichier_certificatnationalite=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_certificatnationalite_File(null)
    setIsUpload_certificatnationalite(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("certificat_nationalite");
    setShowModal(true)
  }

  const handle_certificatnationalite_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('certificatnationalite',file)
        setIsUpload_certificatnationalite(true)
        setSelected_certificatnationalite_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const certificatdenonbegaiement_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_certificatdenonbegaiement_File, setSelected_certificatdenonbegaiement_File]=useState<SelectedFile | null>(null);
  const handle_certificatdenonbegaiement_ButtonClick = () => {
    certificatdenonbegaiement_fileInputRef.current?.click();
  };
  const retirerFichier_certificatdenonbegaiement=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_certificatdenonbegaiement_File(null)
    setIsUpload_certificatdenonbegaiement(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("certificatdenonbegaiement");
    setShowModal(true)
  }

  const handle_certificatdenonbegaiement_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('certificatdenonbegaiement',file)
        setIsUpload_certificatdenonbegaiement(true)
        setSelected_certificatdenonbegaiement_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const acteindividualite_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_acteindividualite_File, setSelected_acteindividualite_File]=useState<SelectedFile | null>(null);
  const handle_acteindividualite_ButtonClick = () => {
    acteindividualite_fileInputRef.current?.click();
  };
  const retirerFichier_acteindividualite=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_acteindividualite_File(null)
    setIsUpload_acteindividualite(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("acteindividualite");
    setShowModal(true)
  }

  const retirerFichier_acteindividualite_avant=()=>{
    setSelected_acteindividualite_File(null)
    setIsUpload_acteindividualite(false)
    setData('acteindividualite',null)
  }

  const retirerFichier_casierjudiciaire_avant=()=>{
    setSelected_acteindividualite_File(null)
    setIsUpload_acteindividualite(false)
    setData('casierjudiciaire',null)
  }

  const retirerFichier_certificatdenonbegaiement_avant=()=>{
    setSelected_certificatdenonbegaiement_File(null)
    setIsUpload_certificatdenonbegaiement(false)
    setData('certificatdenonbegaiement',null)
  }

  const retirerFichier_curriculumvitae_avant=()=>{
    setSelected_curriculumvitae_File(null)
    setIsUpload_curriculumvitae(false)
    setData('curriculumvitae',null)
  }

  const retirerFichier_photocopielegalisebac_avant=()=>{
    setSelected_photocopielegalisebac_File(null)
    setIsUpload_photocopielegalisebac(false)
    setData('photocopielegalisebac',null)
  }

  const retirerFichier_photocopielegalissdiplome_post_bac_avant=()=>{
    setSelected_photocopielegalisediplome_post_bac_File(null);
    setIsUpload_photocopielegalisediplome_post_bac(false);
    setData('photocopielegalisediplome_post_bac',null)
  }

  const retirerFichier_attestationequivalence_diplome_obtenu_etranger_avant=()=>{
    setSelected_attestationequivalence_diplome_obtenu_etranger_File(null)
    setIsUpload_attestationequivalence_diplome_obtenu_etranger(false)
    setData('attestationequivalence_diplome_obtenu_etranger',null)
  }

  const retirerFichier_attestation_homogation_diplome_obtenu_etablissementprive_avant=()=>{
    setSelected_attestation_homogation_diplome_obtenu_etablissementprive_File(null)
    setIsUpload_attestation_homogation_diplome_obtenu_etablissementprive(false)
    setData('attestation_homogation_diplome_obtenu_etablissementprive',null)
  }

  const retirerFichier_photocopie_cni_avant=()=>{
    setSelected_photocopie_cni_File(null);
    setIsUpload_photocopie_cni(false);
    setData('photocopie_cni',null)
  }

  const handle_acteindividualite_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('acteindividualite',file)
        setIsUpload_acteindividualite(true)
        setSelected_acteindividualite_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const casierjudiciaire_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_casierjudiciaire_File, setSelected_casierjudiciaire_File]=useState<SelectedFile | null>(null);
  const handle_casierjudiciaire_ButtonClick = () => {
    casierjudiciaire_fileInputRef.current?.click();
  };

  const retirerFichier_casierjudiciaire=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_casierjudiciaire_File(null)
    setIsUpload_casierjudiciaire(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("casier_judiciaire");
    setShowModal(true)
  }

  const handle_casierjudiciaire_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf' ) {
      if ( (file.size/1000000)<=10 ){
        setData('casierjudiciaire',file)
        setIsUpload_casierjudiciaire(true)
        setSelected_casierjudiciaire_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
      
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const cartecmu_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_cartecmu_File, setSelected_cartecmu_File]=useState<SelectedFile | null>(null);
  const handle_cartecmu_ButtonClick = () => {
    cartecmu_fileInputRef.current?.click();
  };
  const retirerFichier_cartecmu=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_cartecmu_File(null)
    setIsUpload_cartecmu(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("carte_cmu");
    setShowModal(true)
  }

  const handle_cartecmu_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('cartecmu',file)
        setIsUpload_cartecmu(true)
        setSelected_cartecmu_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const curriculumvitae_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_curriculumvitae_File, setSelected_curriculumvitae_File]=useState<SelectedFile | null>(null);
  const handle_curriculumvitae_ButtonClick = () => {
    curriculumvitae_fileInputRef.current?.click();
  };

  const retirerFichier_curriculumvitae=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_curriculumvitae_File(null)
    setIsUpload_curriculumvitae(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("curriculumvitae");
    setShowModal(true)
  }

  const handle_curriculumvitae_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('curriculumvitae',file)
        setIsUpload_curriculumvitae(true)
        setSelected_curriculumvitae_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
      
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const photocopielegalisebac_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_photocopielegalisebac_File, setSelected_photocopielegalisebac_File]=useState<SelectedFile | null>(null);
  const handle_photocopielegalisebac_ButtonClick = () => {
    photocopielegalisebac_fileInputRef.current?.click();
  };
  const retirerFichier_photocopielegalisebac=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_photocopielegalisebac_File(null)
    setIsUpload_photocopielegalisebac(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("photocopielegalisebac");
    setShowModal(true)
  }

  const handle_photocopielegalisebac_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('photocopielegalisebac',file)
        setIsUpload_photocopielegalisebac(true)
        setSelected_photocopielegalisebac_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
      
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };

  const photocopielegalisediplome_post_bac_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_photocopielegalisediplome_post_bac_File, setSelected_photocopielegalisediplome_post_bac_File]=useState<SelectedFile | null>(null);
  const handle_photocopielegalisediplome_post_bac_ButtonClick = () => {
    photocopielegalisediplome_post_bac_fileInputRef.current?.click();
  };
  const retirerFichier_photocopielegalisediplome_post_bac=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_photocopielegalisediplome_post_bac_File(null)
    setIsUpload_photocopielegalisediplome_post_bac(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("photocopielegalisediplome_post_bac");
    setShowModal(true)
  }


  const handle_photocopielegalisediplome_post_bac_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('photocopielegalisediplome_post_bac',file)
        setIsUpload_photocopielegalisediplome_post_bac(true)
        setSelected_photocopielegalisediplome_post_bac_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };


  const attestationequivalence_diplome_obtenu_etranger_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_attestationequivalence_diplome_obtenu_etranger_File, setSelected_attestationequivalence_diplome_obtenu_etranger_File]=useState<SelectedFile | null>(null);
  const handle_attestationequivalence_diplome_obtenu_etranger_ButtonClick = () => {
    attestationequivalence_diplome_obtenu_etranger_fileInputRef.current?.click();
  };
  const retirerFichier_attestationequivalence_diplome_obtenu_etranger=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_attestationequivalence_diplome_obtenu_etranger_File(null)
    setIsUpload_attestationequivalence_diplome_obtenu_etranger(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("attestationequivalence_diplome_obtenu_etranger");
    setShowModal(true)
  }
 

  const handle_attestationequivalence_diplome_obtenu_etranger_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('attestationequivalence_diplome_obtenu_etranger',file)
        setIsUpload_attestationequivalence_diplome_obtenu_etranger(true)
        setSelected_attestationequivalence_diplome_obtenu_etranger_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };


  const attestation_homogation_diplome_obtenu_etablissementprive_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_attestation_homogation_diplome_obtenu_etablissementprive_File, setSelected_attestation_homogation_diplome_obtenu_etablissementprive_File]=useState<SelectedFile | null>(null);
  const handle_attestation_homogation_diplome_obtenu_etablissementprive_ButtonClick = () => {
    attestation_homogation_diplome_obtenu_etablissementprive_fileInputRef.current?.click();
  };
  const retirerFichier_attestation_homogation_diplome_obtenu_etablissementprive=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_attestation_homogation_diplome_obtenu_etablissementprive_File(null)
    setIsUpload_attestation_homogation_diplome_obtenu_etablissementprive(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("attestation_homogation_diplome_obtenu_etablissementprive");
    setShowModal(true)
  }
 

  const handle_attestation_homogation_diplome_obtenu_etablissementprive_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('attestation_homogation_diplome_obtenu_etablissementprive',file)
        setIsUpload_attestation_homogation_diplome_obtenu_etablissementprive(true)
        setSelected_attestation_homogation_diplome_obtenu_etablissementprive_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };


  const photocopie_cni_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_photocopie_cni_File, setSelected_photocopie_cni_File]=useState<SelectedFile | null>(null);
  const handle_photocopie_cni_ButtonClick = () => {
    photocopie_cni_fileInputRef.current?.click();
  };
  const retirerFichier_photocopie_cni=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_photocopie_cni_File(null)
    setIsUpload_photocandidat(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("photocopie_cni");
    setShowModal(true)
  }

  const retirerFichier_extraitactemariage=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_extrait_acte_mariage_File(null)
    setIsUpload_extraitactenaissance(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("extrait_acte_maraiage");
    setShowModal(true)
  }

  const retirerFichier_resumeenfrancais=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_resume_en_francais_File(null)
    setIsUpload_resume_en_francais(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("resume_en_francais");
    setShowModal(true)
  }
 
  const handle_photocopie_cni_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('photocopie_cni',file)
        setIsUpload_photocandidat(true)
        setSelected_photocopie_cni_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }

  };

  
  const extrait_acte_mariage_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_extrait_acte_mariage_File, setSelected_extrait_acte_mariage_File]=useState<SelectedFile | null>(null);
  const handle_extrait_acte_mariage_ButtonClick = () => {
    extrait_acte_mariage_fileInputRef.current?.click();
  };

  const retirerFichier_extraitactemariage_avant=()=>{
    setSelected_extrait_acte_mariage_File(null);
    setIsUpload_extrait_acte_mariage(false);
    setData('extrait_acte_mariage',null);
  }

  const retirerFichier_exemplairethese_avant=()=>{
    setSelected_exemplaire_these_File(null);
    setIsUpload_exemplaire_these(false);
    setData('exemplaire_these',null);
  }

  const retirerFichier_resumeenfrancais_avant=()=>{
    setSelected_resume_en_francais_File(null);
    setIsUpload_resume_en_francais(false);
    setData('resume_en_francais',null)
  }

  const retirerFichier_copie_chaque_publication_scientifique_avant=()=>{
    setSelected_copie_chaque_publication_scientifique_File(null);
    setIsUpload_copie_chaque_publication_scientifique(false);
    setData('copie_chaque_publication_scientifique',null)
  }

  const retirerFichier_titre_travaux_avant=()=>{
    setSelected_titre_travaux_File(null);
    setIsUpload_titre_travaux(false)
    setData('titre_travaux',null)
  }
  
  const handle_extrait_acte_mariage_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('extrait_acte_mariage',file)
        setIsUpload_extrait_acte_mariage(true)
        setSelected_extrait_acte_mariage_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }

  };

  
  const exemplaire_these_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_exemplaire_these_File, setSelected_exemplaire_these_File]=useState<SelectedFile | null>(null);
  const handle_exemplaire_these_ButtonClick = () => {
    exemplaire_these_fileInputRef.current?.click();
  };
  const retirerFichier_exemplaire_these=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_exemplaire_these_File(null)
    setIsUpload_exemplaire_these(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("exemplairethese");
    setShowModal(true)
  }
 

  const handle_exemplaire_these_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('exemplaire_these',file)
        setIsUpload_exemplaire_these(true)
        setSelected_exemplaire_these_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }

  };


  const resume_en_francais_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_resume_en_francais_File, setSelected_resume_en_francais_File]=useState<SelectedFile | null>(null);
  const handle_resume_en_francais_ButtonClick = () => {
    resume_en_francais_fileInputRef.current?.click();
  };
  const retirerFichier_resume_en_francais=()=>{
    setSelected_resume_en_francais_File(null)
    setIsUpload_resume_en_francais(false)
  }


  const handle_resume_en_francais_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('resume_en_francais',file)
        setIsUpload_resume_en_francais(true)
        setSelected_resume_en_francais_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }

  };

  const copie_chaque_publication_scientifique_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_copie_chaque_publication_scientifique_File, setSelected_copie_chaque_publication_scientifique_File]=useState<SelectedFile | null>(null);
  const handle_copie_chaque_publication_scientifique_ButtonClick = () => {
    copie_chaque_publication_scientifique_fileInputRef.current?.click();
  };
  const retirerFichier_copie_chaque_publication_scientifique=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_copie_chaque_publication_scientifique_File(null)
    setIsUpload_copie_chaque_publication_scientifique(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("copie_chaque_publication_scientifique");
    setShowModal(true)
  }

  const handle_copie_chaque_publication_scientifique_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('copie_chaque_publication_scientifique',file)
        setIsUpload_copie_chaque_publication_scientifique(true)
        setSelected_copie_chaque_publication_scientifique_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
    
  };

  const titre_travaux_fileInputRef=useRef<HTMLInputElement>(null);
  const [selected_titre_travaux_File, setSelected_titre_travaux_File]=useState<SelectedFile | null>(null);
  const handle_titre_travaux_ButtonClick = () => {
    titre_travaux_fileInputRef.current?.click();
  };
  const retirerFichier_titre_travaux=(titre_modal:string,libelle_supression:string,code_fichier:string)=>{
    setSelected_titre_travaux_File(null)
    setIsUpload_titre_travaux(false)
    setTitre_modal(titre_modal)
    setLibelle_supression(libelle_supression)
    setCode_fichier_supprime(code_fichier);
    setNom_fichier_supprime("titre_travaux");
    setShowModal(true)
  }


  const handle_titre_travaux_FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if ( (file.size/1000000)<=10  ){
        setData('titre_travaux',file)
        setIsUpload_titre_travaux(true)
        setSelected_titre_travaux_File({ file, width: null, height: null, preview: null })
      }else{
        notify_message("La taille du fichier a excédé 10Mo")
      }
    }else{
      notify_message("Veuillez sélectionner un fichier PDF valide.")
    }
  };



  const validateForm = (): boolean => {
    if ( !isUpload_photocandidat && !isUpload_demandemanuscritecandidature && !isUpload_extraitactenaissance && !isUpload_certificatnationalite && !isUpload_cartecmu && !isUpload_acteindividualite && !isUpload_casierjudiciaire && !isUpload_certificatdenonbegaiement && !isUpload_curriculumvitae && !isUpload_photocopielegalisebac && !isUpload_photocopielegalisediplome_post_bac && !isUpload_attestationequivalence_diplome_obtenu_etranger && !isUpload_attestation_homogation_diplome_obtenu_etablissementprive && !isUpload_photocopie_cni && !isUpload_extrait_acte_mariage && !isUpload_exemplaire_these && !isUpload_resume_en_francais && !isUpload_copie_chaque_publication_scientifique && !isUpload_titre_travaux   ) {
      return false
    }
    return true;
    
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      notify_message("Aucun fichier sélectionné")
      return;
    }

    setIsSubmitting(true);
    post(route('espace.candidat.changerdocuments.store'), {});

  };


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
            <div className=" mx-auto px-8 py-8 ">
              
              <div className="grid grid-cols-1 mb-8">
                <Conditionscandidature bg_color='bg-slate-50' concourslance={concourslance} />
              </div>

              <div className="grid grid-cols-1 mb-8" >
                  
                <div className='px-4 rounded-sm shadow-card border border-gray-100 bg-white'>
                  <div className=' px-4 flex flex-row items-center justify-between '>
                    <a onClick={retourner} className=' text-red-500 font-bold font-arial mt-3 flex flex-row items-center justify-start text-[10px] cursor-pointer hover:text-red-600'> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={15} className=' -ml-2 ' /><ChevronsLeft size={15} className=' -ml-1.5 '/></span> Retour</a>
                  </div>
                  <div className=' border-b border-b-gray-300 px-0'>
                    <h1 className=' uppercase text-xl font-arial font-bold text-gray-600 my-3 text-center  '>Mes documents</h1>
                    
                  </div>
                  <div className=' flex flex-row items-center justify-center mt-0 mb-4 '>

                    <form onSubmit={handleSubmit} className=' w-full md:w-3/4 '>

                      <div className=' flex flex-row items-center justify-center mt-4 mb-4 '>
                        <div className=' flex flex-col md:flex-row justify-center md:justify-start gap-4 md:gap-12 '>

                          <div className=' w-[120px] min-w-[120px] h-[120px] min-h-[120px] '>
                            <label className=' text-sm font-semibold text-gray-600 mb-1 '> Photo <span className=' text-red-500 '>*</span></label>
                            <div className=' w-full h-full rounded-lg shadow-md relative '>
                                  {/* Input file caché */}
                                  <input
                                    ref={photoFileInputRef}
                                    type="file"
                                    onChange={handlePhotoFileChange}
                                    className="hidden"
                                    accept=".png, .jpg, .jpeg"
                                  />
                                  <div className=' border-2 border-b-gray-300 flex flex-row items-center justify-start gap-4 w-full h-full rounded-lg '>
                                    {/* Bouton personnalisé */}
                                    {
                                      utilisateurConnecte.photocandidat ?
                                        <div className=" rounded-lg h-full flex justify-center ">
                                          {/* Aperçu de l'image */}
                                          <div className=" h-full rounded-lg  ">
                                              <img 
                                                src={`/storage/${photocandidat.path}`}
                                                alt="Aperçu"
                                                className="w-full h-full object-cover rounded-lg "
                                              />
                                            </div>
                                            
                                          </div>
                                        :
                                        <>
                                          {
                                          !selectedPhotoFile ?
                                            <button
                                              onClick={handlePhotoButtonClick}
                                              type='button'
                                              className=" w-full h-full flex flex-col items-center justify-center border border-gray-200 gap-1 bg-white text-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                              <span className=' bg-blue-800 text-white font-bold px-2 py-2 rounded-lg '> <Upload size={20} /> </span>
                                              <div>
                                                <p className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger la photo )</p>
                                                
                                              </div>
                                              
                                            </button>
                                            :
                                            <div className=" rounded-lg h-full flex justify-center ">
                                              {/* Aperçu de l'image */}
                                              { selectedPhotoFile && (
                                                <div className=" h-full rounded-lg  ">
                                                  <img 
                                                    src={selectedPhotoFile.preview?selectedPhotoFile.preview:""} 
                                                    alt="Aperçu"
                                                    className="w-full h-full object-cover rounded-lg "
                                                  />
                                                </div>
                                              )}
                                              
                                            </div>
                                          }
                                    
                                        </>
                                    }
                                    
                                  </div>
                                  {
                                    ( utilisateurConnecte.photocandidat && modifierInformations ) &&
                                    <div onClick={()=>retirerFichierPhoto("Supprimer votre photo", "votre photo",utilisateurConnecte.photocandidat.code)} className=' absolute -top-2 -right-2 w-[20px] h-[20px] bg-red-600 rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg '>
                                      <X size={18} />
                                    </div>
                                  }
                                  {
                                    ( selectedPhotoFile && !utilisateurConnecte.photocandidat ) &&
                                    <div onClick={()=>retirerFichierPhoto_avant()} className=' absolute -top-2 -right-2 w-[20px] h-[20px] bg-red-600 rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg '>
                                      <X size={18} />
                                    </div>
                                  }
                                  
                            </div>
                          </div>
                          <div className=' flex flex-col gap-1 mt-6 '>
                              <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Choisir une photo à fond blanc</p>   
                              <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500' size={12} /> Taille de l'image : 500 Ko au maximum</p> 
                              <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500' size={12} /> Dimensions autorisée : 500 x 500 pixels au maximum </p>  
                              <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500' size={12} /> Résolution de l'image : 200 dpi au minimum </p>   
                              <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500' size={12} /> Formats acceptés : JPG, JPEG, PNG </p>   
                              <p className=' text-xs text-gray-800 font-bold  flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500' size={12} /> NB : Une mauvaise image pourrait vous pénaliser pour le concours </p>   
                              
                          </div>
                          
                        </div>
                        
                      </div>

                      <div className=' flex flex-row items-center justify-center '>
                        <div className='mt-8 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '>Demande manuscrite de candidaure <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={demandecandidaturemanuscriteFileInputRef}
                                    type="file"
                                    onChange={handleDemandecandidauremanuscriteFileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                      {/* Bouton personnalisé */}
                                      {
                                        utilisateurConnecte.demandemanuscritecandidature?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.demandemanuscritecandidature.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selectedDemandecandidauremanuscriteFile ?
                                            <button
                                              onClick={handleDemandecandidauremanuscriteButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selectedDemandecandidauremanuscriteFile.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                      }
                                      
                                    <div>
                                      {
                                        utilisateurConnecte.demandemanuscritecandidature?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.demandemanuscritecandidature.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.demandemanuscritecandidature.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichierDemandecandidauremanuscrite("Supprimer la demande manuscrite de candidature", "la demande manuscrite de candidature",utilisateurConnecte.demandemanuscritecandidature.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                               
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.demandemanuscritecandidature.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selectedDemandecandidauremanuscriteFile ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selectedDemandecandidauremanuscriteFile && selectedDemandecandidauremanuscriteFile.file.name} </p>
                                              
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichierDemandecandidauremanuscrite_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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

  
                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Extrait d'acte de naissance ou jugement supplétif <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={extraitactenaissance_fileInputRef}
                                    type="file"
                                    onChange={handle_extraitactenaissance_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.extraitactenaissance?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.extraitactenaissance.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_extraitactenaissance_File ?
                                            <button
                                              onClick={handle_extraitactenaissance_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_extraitactenaissance_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                      
                                    <div>
                                      {
                                        utilisateurConnecte.extraitactenaissance?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.extraitactenaissance.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.extraitactenaissance.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '>
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_extraitactenaissance("Supprimer l'extrait d'acte de naissance ou jugement supplétif", "l'extrait d'acte de naissance ou jugement supplétif",utilisateurConnecte.extraitactenaissance.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              } 
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.extraitactenaissance.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_extraitactenaissance_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_extraitactenaissance_File && selected_extraitactenaissance_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_extraitactenaissance_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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

                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Certificat de nationalité <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={certificatnationalite_fileInputRef}
                                    type="file"
                                    onChange={handle_certificatnationalite_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.certificatnationalite?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.certificatnationalite.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_certificatnationalite_File ?
                                            <button
                                              onClick={handle_certificatnationalite_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_certificatnationalite_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.certificatnationalite?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.certificatnationalite.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.certificatnationalite.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_certificatnationalite("Supprimer le certificat de nationalité", "le certificat de nationalité",utilisateurConnecte.certificatnationalite.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                               
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.certificatnationalite.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_certificatnationalite_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_certificatnationalite_File && selected_certificatnationalite_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_certificatnationalite_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Carte CMU ou Récépissé d'enrôlement ou attestation de droit délivré par le CNAM <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={cartecmu_fileInputRef}
                                    type="file"
                                    onChange={handle_cartecmu_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.cartecmu?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.cartecmu.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_cartecmu_File ?
                                            <button
                                              onClick={handle_cartecmu_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_cartecmu_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.cartecmu?
                                          <div className=' '>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.cartecmu.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer text-wrap '> {utilisateurConnecte.cartecmu.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_cartecmu("Supprimer la Carte CMU ou Récépissé d'enrôlement ou attestation de droit délivré par le CNAM", "la Carte CMU ou Récépissé d'enrôlement ou attestation de droit délivré par le CNAM",utilisateurConnecte.cartecmu.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.cartecmu.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_cartecmu_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_cartecmu_File && selected_cartecmu_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_cartecmu_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Acte d'individualité (Le cas échéant) <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={acteindividualite_fileInputRef}
                                    type="file"
                                    onChange={handle_acteindividualite_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.acteindividualite?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.acteindividualite.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_acteindividualite_File ?
                                            <button
                                              onClick={handle_acteindividualite_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                              <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                              <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                            </button>
                                            :
                                            <button
                                              type='button'
                                              className="cursor-default w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                              <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                              <span className=' underline '> ({(selected_acteindividualite_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.acteindividualite?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.acteindividualite.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.acteindividualite.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_acteindividualite("Supprimer l'acte d'individualité", "l'acte individualité",utilisateurConnecte.acteindividualite.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.acteindividualite.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_acteindividualite_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_acteindividualite_File && selected_acteindividualite_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_acteindividualite_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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

                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Casier judiciaire (datant de moins de (03) mois) <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={casierjudiciaire_fileInputRef}
                                    type="file"
                                    onChange={handle_casierjudiciaire_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.casierjudiciaire?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.casierjudiciaire.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_casierjudiciaire_File ?
                                            <button
                                              onClick={handle_casierjudiciaire_ButtonClick}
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
                                              <span className=' underline '> ({(selected_casierjudiciaire_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.casierjudiciaire?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.casierjudiciaire.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.casierjudiciaire.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_casierjudiciaire("Supprimer le casier judiciaire", "le casier judiciaire",utilisateurConnecte.casierjudiciaire.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.casierjudiciaire.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_casierjudiciaire_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_casierjudiciaire_File && selected_casierjudiciaire_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_casierjudiciaire_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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

                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Certificat de non bégaiement <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={certificatdenonbegaiement_fileInputRef}
                                    type="file"
                                    onChange={handle_certificatdenonbegaiement_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.certificatdenonbegaiement?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.certificatdenonbegaiement.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_certificatdenonbegaiement_File ?
                                            <button
                                              onClick={handle_certificatdenonbegaiement_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                              <span className=' bg-blue-800 text-white font-bold p-2 rounded-lg '> <Upload size={20} /> </span>
                                              <span className=' text-[10px] font-normal text-gray-900 '>( Cliquer pour charger le fichier )</span>
                                            </button>
                                            :
                                            <button
                                              type='button'
                                              className="cursor-default w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                            >
                                              <span className=' bg-white text-black font-bold p-1 rounded-lg '> <FaFileImport size={30} /> </span>
                                              <span className=' underline '> ({(selected_certificatdenonbegaiement_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.certificatdenonbegaiement?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.certificatdenonbegaiement.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.certificatdenonbegaiement.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_certificatdenonbegaiement("Supprimer le certificat de non bégaiement", "le certificat de non bégaiement",utilisateurConnecte.certificatdenonbegaiement.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.certificatdenonbegaiement.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_certificatdenonbegaiement_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_certificatdenonbegaiement_File && selected_certificatdenonbegaiement_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_certificatdenonbegaiement_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Curriculum vitae <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={curriculumvitae_fileInputRef}
                                    type="file"
                                    onChange={handle_curriculumvitae_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.curriculumvitae?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.curriculumvitae.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_curriculumvitae_File ?
                                            <button
                                              onClick={handle_curriculumvitae_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_curriculumvitae_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.curriculumvitae?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.curriculumvitae.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.curriculumvitae.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_curriculumvitae("Supprimer curriculum vitae", "le curriculum vitae",utilisateurConnecte.curriculumvitae.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.curriculumvitae.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu</a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_curriculumvitae_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_curriculumvitae_File && selected_curriculumvitae_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_curriculumvitae_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Photocopie légalisée du BAC ou diplôme équivalent au BAC <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={photocopielegalisebac_fileInputRef}
                                    type="file"
                                    onChange={handle_photocopielegalisebac_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.photocopielegalisebac?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.photocopielegalisebac.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_photocopielegalisebac_File ?
                                            <button
                                              onClick={handle_photocopielegalisebac_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_photocopielegalisebac_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    <div>
                                      {
                                        utilisateurConnecte.photocopielegalisebac?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.photocopielegalisebac.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.photocopielegalisebac.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_photocopielegalisebac("Supprimer la photocopie légalisée du BAC ou diplôme équivalent au BAC", "la Photocopie légalisée du BAC ou diplôme équivalent au BAC",utilisateurConnecte.photocopielegalisebac.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                               
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.photocopielegalisebac.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_photocopielegalisebac_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_photocopielegalisebac_File && selected_photocopielegalisebac_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_photocopielegalisebac_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Photocopie légalisée des diplômes obtenus après BAC ou diplôme équivalent<span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={photocopielegalisediplome_post_bac_fileInputRef}
                                    type="file"
                                    onChange={handle_photocopielegalisediplome_post_bac_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.photocopielegalisediplomepostbac?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.photocopielegalisediplomepostbac.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_photocopielegalisediplome_post_bac_File ?
                                            <button
                                              onClick={handle_photocopielegalisediplome_post_bac_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_photocopielegalisediplome_post_bac_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.photocopielegalisediplomepostbac?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.photocopielegalisediplomepostbac.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.photocopielegalisediplomepostbac.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_photocopielegalisediplome_post_bac("Supprimer la photocopie légalisée du BAC ou diplôme équivalent au BAC", "la Photocopie légalisée du BAC ou diplôme équivalent au BAC",utilisateurConnecte.photocopielegalisediplomepostbac.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.photocopielegalisediplomepostbac.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_photocopielegalisediplome_post_bac_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_photocopielegalisediplome_post_bac_File && selected_photocopielegalisediplome_post_bac_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_photocopielegalissdiplome_post_bac_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Attestation d'equivalence pour tout diplôme obtenu à l'étranger <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={attestationequivalence_diplome_obtenu_etranger_fileInputRef}
                                    type="file"
                                    onChange={handle_attestationequivalence_diplome_obtenu_etranger_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.attestationequivalencediplomeobtenuetranger?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.attestationequivalencediplomeobtenuetranger.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_attestationequivalence_diplome_obtenu_etranger_File ?
                                            <button
                                              onClick={handle_attestationequivalence_diplome_obtenu_etranger_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_attestationequivalence_diplome_obtenu_etranger_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      
                                      {
                                        utilisateurConnecte.attestationequivalencediplomeobtenuetranger?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.attestationequivalencediplomeobtenuetranger.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.attestationequivalencediplomeobtenuetranger.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_attestationequivalence_diplome_obtenu_etranger("Supprimer la photocopie légalisée du BAC ou diplôme équivalent au BAC", "la Photocopie légalisée du BAC ou diplôme équivalent au BAC",utilisateurConnecte.attestationequivalencediplomeobtenuetranger.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                    
                                              }
                                               
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.attestationequivalencediplomeobtenuetranger.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_attestationequivalence_diplome_obtenu_etranger_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_attestationequivalence_diplome_obtenu_etranger_File && selected_attestationequivalence_diplome_obtenu_etranger_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_attestationequivalence_diplome_obtenu_etranger_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Attestation d'homologation pour tous les diplômes obtenus dans un établissement privé d'enseignement supérieur en Côte d'Ivoire et ceux obtenus en formation continue    <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={attestation_homogation_diplome_obtenu_etablissementprive_fileInputRef}
                                    type="file"
                                    onChange={handle_attestation_homogation_diplome_obtenu_etablissementprive_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                      {
                                        utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_attestation_homogation_diplome_obtenu_etablissementprive_File ?
                                            <button
                                              onClick={handle_attestation_homogation_diplome_obtenu_etablissementprive_ButtonClick}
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
                                              <span className=' underline '> ({(selected_attestation_homogation_diplome_obtenu_etablissementprive_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      
                                      {
                                        utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_attestation_homogation_diplome_obtenu_etablissementprive("Supprimer l'attestation d'homologation", "l'attestation d'homologation",utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                               
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.attestationhomologationdiplomeobtenuetablissementprive.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_attestation_homogation_diplome_obtenu_etablissementprive_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_attestation_homogation_diplome_obtenu_etablissementprive_File && selected_attestation_homogation_diplome_obtenu_etablissementprive_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_attestation_homogation_diplome_obtenu_etablissementprive_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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

                      
                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Photocopie de la CNI  <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={photocopie_cni_fileInputRef}
                                    type="file"
                                    onChange={handle_photocopie_cni_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.photocopiecni?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.photocopiecni.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_photocopie_cni_File ?
                                            <button
                                              onClick={handle_photocopie_cni_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_photocopie_cni_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      
                                      {
                                        utilisateurConnecte.photocopiecni?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.photocopiecni.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.photocopiecni.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations &&
                                                <Button onClick={()=>retirerFichier_photocopie_cni("Supprimer la photocopie de la CNI", "la photocopie de la CNI",utilisateurConnecte.photocopiecni.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.photocopiecni.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_photocopie_cni_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_photocopie_cni_File && selected_photocopie_cni_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_photocopie_cni_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Extrait d'acte de mariage  <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={extrait_acte_mariage_fileInputRef}
                                    type="file"
                                    onChange={handle_extrait_acte_mariage_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.extraitactemariage?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.extraitactemariage.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_extrait_acte_mariage_File ?
                                            <button
                                              onClick={handle_extrait_acte_mariage_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_extrait_acte_mariage_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                    
                                    <div>
                                      {
                                        utilisateurConnecte.extraitactemariage?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.extraitactemariage.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.extraitactemariage.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_extraitactemariage("Supprimer l'extraite d'acte de mariage", "l'extraite d'acte de mariage",utilisateurConnecte.extraitactemariage.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.extraitactemariage.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_extrait_acte_mariage_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_extrait_acte_mariage_File && selected_extrait_acte_mariage_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_extraitactemariage_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Exemplaire de la thèse ou du mémoire  <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={exemplaire_these_fileInputRef}
                                    type="file"
                                    onChange={handle_exemplaire_these_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    {
                                        utilisateurConnecte.exemplairethese?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.exemplairethese.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_exemplaire_these_File ?
                                            <button
                                              onClick={handle_exemplaire_these_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_exemplaire_these_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                    }
                                                                        
                                    <div>
                                      
                                      {
                                        utilisateurConnecte.exemplairethese?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.exemplairethese.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.exemplairethese.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                 modifierInformations && 
                                                <Button onClick={()=>retirerFichier_exemplaire_these("Supprimer l'exemplaire de la thèse ou du mémoire ", "l'exemplaire de la thèse ou du mémoire ",utilisateurConnecte.exemplairethese.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.exemplairethese.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_exemplaire_these_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_exemplaire_these_File && selected_exemplaire_these_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_exemplairethese_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Résumé en français (Exemplaire de la thèse ou du mémoire) <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={resume_en_francais_fileInputRef}
                                    type="file"
                                    onChange={handle_resume_en_francais_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                      {/* Bouton personnalisé */} 
                                      {
                                        utilisateurConnecte.resumeenfrancais?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.resumeenfrancais.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_resume_en_francais_File ?
                                            <button
                                              onClick={handle_resume_en_francais_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_resume_en_francais_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                      }
                                    
                                    <div>
                                        {
                                        utilisateurConnecte.resumeenfrancais?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.resumeenfrancais.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.resumeenfrancais.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_resumeenfrancais("Supprimer le résumé en français (Exemplaire de la thèse ou du mémoire) ", " le résumé en français (Exemplaire de la thèse ou du mémoire) ",utilisateurConnecte.resumeenfrancais.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.resumeenfrancais.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_resume_en_francais_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_resume_en_francais_File && selected_resume_en_francais_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_resumeenfrancais_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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


                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Copie de chaque publication scientifique (le cas échéant) <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={copie_chaque_publication_scientifique_fileInputRef}
                                    type="file"
                                    onChange={handle_copie_chaque_publication_scientifique_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                      {
                                        utilisateurConnecte.copiechaquepublicationscientifique?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.copiechaquepublicationscientifique.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_copie_chaque_publication_scientifique_File ?
                                            <button
                                              onClick={handle_copie_chaque_publication_scientifique_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_copie_chaque_publication_scientifique_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                      }
                                    
                                    <div>
                                      { 
                                        utilisateurConnecte.copiechaquepublicationscientifique?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.copiechaquepublicationscientifique.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.copiechaquepublicationscientifique.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_copie_chaque_publication_scientifique("Supprimer la copie de chaque publication scientifique ", " la copie de chaque publication scientifique ",utilisateurConnecte.copiechaquepublicationscientifique.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.copiechaquepublicationscientifique.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_copie_chaque_publication_scientifique_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_copie_chaque_publication_scientifique_File && selected_copie_chaque_publication_scientifique_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_copie_chaque_publication_scientifique_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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
    
                      
                      <div className=' flex flex-row items-center justify-center '>
                        <div className=' mt-4 w-full md:w-3/4 '>
                          <div className=' grid grid-cols-1 py-0 '>
                              <div className=' mb-0'>
                                <label className=' text-sm font-semibold text-gray-600 '> Les titres et travaux (le cas échéant) <span className=' text-red-500 '>*</span></label>
                                <div className=' w-full p-1 '>
                                  {/* Input file caché */}
                                  <input
                                    ref={titre_travaux_fileInputRef}
                                    type="file"
                                    onChange={handle_titre_travaux_FileChange}
                                    className="hidden"
                                    accept=".pdf"
                                  />
                                  <div className=' flex flex-col sm:flex-row items-center justify-start gap-4 w-full '>
                                    {/* Bouton personnalisé */}
                                    
                                      {
                                        utilisateurConnecte.titretravaux?
                                          <button
                                            type='button'
                                            className="cursor-default w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
                                          >
                                            <span className=' bg-white text-orange-400 font-bold p-0 rounded-lg '> <AiFillFilePdf size={40} /> </span>
                                            <span className=' underline '> ({(utilisateurConnecte.titretravaux.taille / 1024).toFixed(2)} Ko) </span>
                                          </button>
                                        :
                                        <>
                                          {
                                          !selected_titre_travaux_File ?
                                            <button
                                              onClick={handle_titre_travaux_ButtonClick}
                                              type='button'
                                              className=" w-[8rem] min-w-[8rem] flex flex-col items-center justify-center gap-1 bg-white text-gray-800 border border-gray-800 font-semibold py-1 px-1 rounded-lg transition-colors duration-200 shadow-md hover:shadow-md "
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
                                              <span className=' underline '> ({(selected_titre_travaux_File.file.size / 1024).toFixed(2)} Ko) </span>
                                            </button>
                                          }
                                        </>
                                      }
                                    
                                    <div>
                                      { 
                                        utilisateurConnecte.titretravaux?
                                          <div>
                                            <a href={`/apercu-fichier/${utilisateurConnecte.titretravaux.url}`} target='_blank' className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {utilisateurConnecte.titretravaux.thumb_url} </a>
                                            <p className=' flex flex-row gap-2 '> 
                                              {
                                                modifierInformations && 
                                                <Button onClick={()=>retirerFichier_titre_travaux("Supprimer les titres et travaux ", " les titres et travaux ",utilisateurConnecte.titretravaux.code)} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
                                              }
                                              
                                              <a  href={`/apercu-fichier/${utilisateurConnecte.titretravaux.url}`} target="_blank" className={' bg-green-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-green-600 '}>Voir aperçu </a>
                                            </p>
                                          </div>
                                        :
                                        <>
                                          {
                                          !selected_titre_travaux_File ?
                                            <div className=' flex flex-col gap-1 mt-0 '>  
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Taille du fichier : 10 Mo au maximum</p>   
                                                <p className=' text-xs text-gray-600 font-normal flex flex-row items-center justify-start gap-2 '> <BsInfoCircle className='text-blue-500 font-bold ' size={12} /> Format accepté : PDF </p>   
                                               
                                            </div>
                                            :
                                            <div>
                                              <p className=' text-sm text-gray-900 underline mb-1 font-semibold cursor-pointer '> {selected_titre_travaux_File && selected_titre_travaux_File.file.name} </p>
                                              <p className=' flex flex-row gap-2 '> 
                                                <Button onClick={()=>retirerFichier_titre_travaux_avant()} className={' bg-red-700 text-white px-4 py-1 rounded-full text-xs shadow-md hover:bg-red-600 '}>Retirer</Button>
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
                      
                      {
                        modifierInformations && 
                        <div className=' flex flex-row items-center justify-center '>
                          <div className=' grid grid-cols-1 pb-4 pt-6 w-full md:w-3/4  '>
                            <button 
                              type="submit" 
                              disabled={isLoading}
                              className="text-white flex flex-row items-center justify-center uppercase w-full mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-lg text-center py-2.5  mb-2"
                            >
                              {isLoading ? (
                                <div className=' flex flex-row items-center justify-center gap-4'>
                                  <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                  Enregistrement en cours
                                </div>                 
                              ) : (
                              <>
                                <BiSolidSave size={20} className=" mr-4 " />
                                Enregistrer
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      }
                      
                    </form>


                  </div>
                  

                </div>
               
              </div>
              
            </div>
            <FootermainEspacecompte />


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
        </main>
      </div>
    </div>
  );
}