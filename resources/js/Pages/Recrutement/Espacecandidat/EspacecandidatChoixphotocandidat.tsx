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

interface PropsEspaceChoixphotocandidat{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  enregistrement_effectue_avec_succee:string,
  concourslance:Concourslance,
  codedocument:string,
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


export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , enregistrement_effectue_avec_succee , concourslance , codedocument }:PropsEspaceChoixphotocandidat) {
  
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
  },[enregistrement_effectue_avec_succee,utilisateurConnecte])

    const [errors_, setErrors_] = useState<Partial<ChargerdocumentData>>({});
    const { data, setData, post, errors, processing , reset } = useForm<{
        codedocument:string;
        fichierselectionne: File | null;
          
    }>({
        codedocument:codedocument,
        fichierselectionne:null,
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
    setData('fichierselectionne',null);
    setShowModal(true)
  }
  const retirerFichierPhoto_avant=()=>{
    setSelectedPhotoFile(null);
    setData('fichierselectionne',null);
    setIsUpload_photocandidat(false);
  }

  const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
    
      if (file) {
        if ( (file.size/1000)<=500 && file.type.startsWith('image/')  ) {

          if ( file.type.split('/')[1]=="jpeg" || file.type.split('/')[1]=="jpg" || file.type.split('/')[1]=="png" ) {
              setData('fichierselectionne',file)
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
       
      }else{
        notify_message(" Les dimensions de l'image depassent les dimensions autorisée : 500 x 500")
        retirerFichierPhoto_avant()
      }
    }
  },[selectedPhotoFile])


  const validateForm = (): boolean => {
    if ( !isUpload_photocandidat ) {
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
    post(route('espace.candidat.changerdocumentsstore'), {});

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

                            <div className=' w-[140px] min-w-[140px] h-[140px] min-h-[140px] '>
                                <label className=' text-sm font-semibold text-gray-600 mb-1 '> Photo <span className=' text-red-500 '></span></label>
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
                      
                        <div className=' flex flex-row items-center justify-center mt-6 '>
                            <div className=' grid grid-cols-1 pb-4 pt-6 w-full md:w-3/4  '>
                                <button 
                                type="submit" 
                                disabled={processing}
                                className="text-white flex flex-row items-center justify-center uppercase w-full mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-sm lg:text-lg text-center py-2  mb-2"
                                >
                                {processing ? (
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