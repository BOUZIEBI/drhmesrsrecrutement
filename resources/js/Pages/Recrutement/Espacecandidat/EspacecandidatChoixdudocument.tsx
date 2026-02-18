import React, { useEffect, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronsLeft, Upload, ArrowRight, CircleCheckBig, Bold } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import { BiSolidFilePdf, BiSolidSave } from 'react-icons/bi';
import { Button } from '@headlessui/react';
import toast, { Toaster } from 'react-hot-toast';
import { Card, CardContent, CardHeader } from '@/Components/ui/card';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import Conditionscandidature from '@/Layouts/ConditionscandidatureLayout';
import PDFUpload from '@/Layouts/PDFUploadLayout';
import { CODEDOCUMENT } from '@/constants/ListeConstants';

interface PropsEspacecandidatchoixcandidat{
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


export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , enregistrement_effectue_avec_succee , concourslance , codedocument }:PropsEspacecandidatchoixcandidat) {
  
  
    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    const [showModal, setShowModal]=useState(false)
    const onCloseModal=()=>{
        setShowModal(false)
        return showModal
    }

    const [showTooltip, setShowTooltip] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [title_lien, setTitle_lien]=useState('');

    const [isLoading, setIsLoading]=useState(false)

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

    const retourner=()=>{
        history.back()
    }

    const [uploadedFile, setUploadedFile] = useState<File | null>(null);

    useEffect(()=>{
        if (uploadedFile) {
            //selected_File(uploadedFile) 
            setData('fichierselectionne',uploadedFile)
        }else{

        }
    },[uploadedFile])

    const validateForm = (): boolean => {
        if ( !uploadedFile ) {
        return false
        }
        return true;
        
    };

      useEffect(()=>{
        ajouterSidebarOpen(false)
      },[utilisateurConnecte])


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      notify_message("Aucun fichier sélectionné")
      return;
    }
    post(route('espace.candidat.changerdocumentsstore'), {});
  };

  
    const handleFileSelect = (file: File | null) => {
      setUploadedFile(file);
      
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
                    <h1 className=' uppercase text-xl font-arial font-bold text-gray-600 my-3 text-center  '>Charger le document</h1>
                    
                  </div>
                  <div className=' flex flex-row items-center justify-center mt-0 mb-4 '>

                    <form onSubmit={handleSubmit} className=' w-full md:w-3/4 '>

                        <div className=' mb-0 mt-8 '>
                            {
                                codedocument===CODEDOCUMENT.demandemanuscrite &&
                                <label className=' text-sm font-semibold text-gray-600 '>Demande manuscrite de candidaure </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.acteindividualite &&
                                <label className=' text-sm font-semibold text-gray-600 '> Acte d'individualité (Le cas échéant) </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.titre_travaux &&
                                <label className=' text-sm font-semibold text-gray-600 '> Les titres et travaux (le cas échéant) </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.copie_chaque_publication_scientifique &&
                                <label className=' text-sm font-semibold text-gray-600 '> Copie de chaque publication scientifique (le cas échéant) </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.resume_en_francais &&
                                <label className=' text-sm font-semibold text-gray-600 '> Résumé en français (Exemplaire de la thèse ou du mémoire) </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.exemplaire_these &&
                                <label className=' text-sm font-semibold text-gray-600 '> Exemplaire de la thèse ou du mémoire </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.certificatdenonbegaiement &&
                                <label className=' text-sm font-semibold text-gray-600 '> Certificat de non bégaiement </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.extrait_acte_mariage &&
                                <label className=' text-sm font-semibold text-gray-600 '> Extrait d'acte de mariage </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.photocopie_cni &&
                                <label className=' text-sm font-semibold text-gray-600 '> Photocopie de la CNI </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.attestation_homogation_diplome_obtenu_etablissementprive &&
                                <label className=' text-sm font-semibold text-gray-600 '> Attestation d'homologation pour tous les diplômes obtenus dans un établissement privé d'enseignement supérieur en Côte d'Ivoire et ceux obtenus en formation continue </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.attestationequivalence_diplome_obtenu_etranger &&
                                <label className=' text-sm font-semibold text-gray-600 '> Attestation d'equivalence pour tout diplôme obtenu à l'étranger </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.photocopielegalisediplome_post_bac &&
                                <label className=' text-sm font-semibold text-gray-600 '> Photocopie légalisée des diplômes obtenus après BAC ou diplôme équivalent </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.photocopielegalisebac &&
                                <label className=' text-sm font-semibold text-gray-600 '> Photocopie légalisée du BAC ou diplôme équivalent au BAC  </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.curriculumvitae &&
                                <label className=' text-sm font-semibold text-gray-600 '> Curriculum vitae  </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.casierjudiciaire &&
                                <label className=' text-sm font-semibold text-gray-600 '> Casier judiciaire (datant de moins de (03) mois) </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.extraitactenaissance &&
                                <label className=' text-sm font-semibold text-gray-600 '> Extrait d'acte de naissance ou jugement supplétif </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.certificatnationalite &&
                                <label className=' text-sm font-semibold text-gray-600 '> Certificat de nationalité  </label>
                            }
                            {
                                codedocument===CODEDOCUMENT.cartecmu &&
                                <label className=' text-sm font-semibold text-gray-600 '> Carte CMU ou Récépissé d'enrôlement ou attestation de droit délivré par le CNAM  </label>
                            }
                            
                        </div>

                        <div className="flex justify-center">
                            <PDFUpload onFileSelect={handleFileSelect} maxSizeMB={10} />
                        </div>

                        <div className=' flex flex-row items-center justify-center '>
                            <div className=' grid grid-cols-1 pb-4 pt-6 w-full  '>
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="text-white flex flex-row items-center justify-center uppercase w-full mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-lg text-center py-2.5  mb-2"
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


          </div>
        </main>
      </div>
    </div>
  );
}