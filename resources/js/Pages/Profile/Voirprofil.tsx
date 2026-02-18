import React, { useEffect, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronsLeft, Upload, ArrowRight, CircleCheckBig, Bold } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { BsFileEarmarkPdfFill, BsFillInfoCircleFill, BsHouseDoor, BsPencilSquare } from 'react-icons/bs';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import { formatDateString, formatFrenchDate } from '@/utils/FonctionUtils';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import Conditionscandidature from '@/Layouts/ConditionscandidatureLayout';
import Swal from 'sweetalert2'
import TextInput from '@/Components/TextInput';
import DangerButton from '@/Components/DangerButton';
import PrimaryButton from '@/Components/PrimaryButton';
import { FaUsers } from 'react-icons/fa6';

interface PropsEspaceprofil{
  utilisateurConnecte:User,
  informationsUser:InformationUser,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  enregistrement_effectue_avec_succee:string,
  concourslance:Concourslance,
  message_modification_email:string,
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
    nationalite:Nationalite,
    naturepieceidentite:Naturepieceidentite,
    situationmatrimoniale:Situationmatrimoniale,
    photocandidat:Photocandidat_data;

    demandemanuscritecandidature:Demandemanuscritecandidature_data;
    extraitactenaissance:Extraitactenaissance_data;
    certificatnationalite:Certificatnationalite_data;
    cartecmu:Cartecmu_data;
    acteindividualite:Acteindividualite_data;
    casierjudiciaire:Casierjudiciaire_data;

    typerecrutement:Typerecrutement;
    emploi:Emploi;
    handicap:Handicap,
    domainereesao:Domainereesao;
    discipline:Discipline;
    specialite:Specialite;
    certificatdenonbegaiement:Certificatdenonbegaiement_data;
    curriculumvitae:Curriculumvitae_data;
    photocopielegalisebac:Photocopielegalisebac_data;
    photocopielegalisediplomepostbac:Photocopielegalisediplome_post_bac_data;
    attestationequivalencediplomeobtenuetranger:Attestationequivalence_diplome_obtenu_etranger_data;
    attestationhomologationdiplomeobtenuetablissementprive:Attestation_homogation_diplome_obtenu_etablissementprive_data;
    photocopiecni:Photocandidat_data;
    extraitactemariage:Extrait_acte_mariage_data;
    exemplairethese:Exemplaire_these_data;
    resumeenfrancais:Resume_en_francais_data;
    copiechaquepublicationscientifique:Copie_chaque_publication_scientifique_data;
    titretravaux:Titre_travaux_data
}

interface InformationUser{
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
    inscription:Inscription_;
    role:Role,
    grade:Grade,
    nationalite:Nationalite,
    naturepieceidentite:Naturepieceidentite,
    situationmatrimoniale:Situationmatrimoniale,
    photocandidat:Photocandidat_data;
    demandemanuscritecandidature:Demandemanuscritecandidature_data;
    extraitactenaissance:Extraitactenaissance_data;
    certificatnationalite:Certificatnationalite_data;
    cartecmu:Cartecmu_data;
    acteindividualite:Acteindividualite_data;
    casierjudiciaire:Casierjudiciaire_data;
    typerecrutement:Typerecrutement;
    emploi:Emploi;
    handicap:Handicap,
    domainereesao:Domainereesao;
    discipline:Discipline;
    specialite:Specialite;
    certificatdenonbegaiement:Certificatdenonbegaiement_data;
    curriculumvitae:Curriculumvitae_data;
    photocopielegalisebac:Photocopielegalisebac_data;
    photocopielegalisediplomepostbac:Photocopielegalisediplome_post_bac_data;
    attestationequivalencediplomeobtenuetranger:Attestationequivalence_diplome_obtenu_etranger_data;
    attestationhomologationdiplomeobtenuetablissementprive:Attestation_homogation_diplome_obtenu_etablissementprive_data;
    photocopiecni:Photocandidat_data;
    extraitactemariage:Extrait_acte_mariage_data;
    exemplairethese:Exemplaire_these_data;
    resumeenfrancais:Resume_en_francais_data;
    copiechaquepublicationscientifique:Copie_chaque_publication_scientifique_data;
    titretravaux:Titre_travaux_data,
    typediplome:Diplome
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

interface Grade{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Diplome{
    id:number,
    libelle:string,
    code:string,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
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

interface Discipline_{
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

interface Typerecrutement{
  id:number;
  code: string;
  libelle: string;
}

interface Situationmatrimoniale{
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

interface Typeconcours_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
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

interface Domainereesao_{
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

interface Emploi{
  id:number;
  code: string;
  libelle: string;
  grade: string;
}

interface Handicap{
  id:number;
  code: string;
  libelle: string;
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

interface Naturepieceidentite{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}

interface ChargerdocumentData {
  photocandidat: File | null | string;
  demandemanuscritecandidature: File | null | string;
}

interface DossierData{
  nom_personnalise:string;
  url_dossier:string;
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
  postulations:Postulation_[]
}

interface Postulation{
  id:number,
  ordre:number,
  code:string,
  specialite:Specialite,
  typeconcours:Typeconcours_,
  domainereesao:Domainereesao_,
  discipline:Discipline_,
}

interface Postulation_{
  id:number,
  ordre:number,
  code:string,
  specialite:Specialite,
  typeconcours:Typeconcours_,
  domainereesao:Domainereesao_,
  discipline:Discipline_,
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


export default function Index({ informationsUser, utilisateurConnecte , currentPage , concourslance , message_modification_email }:PropsEspaceprofil) {
  
    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    const [showModal, setShowModal]=useState(false)
    const onCloseModal=()=>{
        setShowModal(false)
        return showModal
    }
  
    const [nom, setNom]=useState('');
    const [prenoms, setPrenoms]=useState('');
    const [email, setEmail]=useState('');
    const [telephone, setTelephone]=useState('');
    const [datenaissance, setDatenaissance]=useState('');
    const [lieunaissance, setLieunaissance]=useState('');
    const [matricule, setMatricule]=useState('');

    const [showTooltip, setShowTooltip] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [title_lien, setTitle_lien]=useState('');

    const [lien, setLien]=useState("");
  
    React.useEffect(() => {

        setNom(informationsUser.nom?informationsUser.nom:"")
        setPrenoms(informationsUser.prenoms?informationsUser.prenoms:"")
        setEmail(informationsUser.email?informationsUser.email:"")
        setTelephone(informationsUser.telephone?informationsUser.telephone:"");
        setDatenaissance(informationsUser.datenaissance);
        setLieunaissance(informationsUser.lieunaissance);
        setMatricule(informationsUser.matricule);
  
    }, [informationsUser]);


  useEffect(()=>{
      ajouterSidebarOpen(false)
      if (utilisateurConnecte.role.code=="CANDIDAT") {
        setLien("espace-candidat")
      }else if (utilisateurConnecte.role.code=="CONTROLEUR") {
        setLien("espace-controleur")
      }else if (utilisateurConnecte.role.code=="ADMINISTRATEUR") {
        setLien("espace-administrateur")
      }else if (utilisateurConnecte.role.code=="SUPERADMINISTRATEUR") {
        setLien("espace-administrateur")
      }
    },[utilisateurConnecte])

    useEffect(()=>{
        if (message_modification_email) {
            notify_success_message(message_modification_email);
        }
    },[utilisateurConnecte , message_modification_email])

    const retourner=()=>{
        history.back()
    }

    const modifieremail=()=>{
        router.visit(`/recrutementsuperieur/${lien}/profil/modifier-email` , {
            method: 'get',
        })
    }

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

      {/* Tooltip personnalisé avec fond noir */}
      {( showTooltip && !isSidebarOpen) && (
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
          className={`flex-1 lg:ml-16 overflow-auto transition-all bg-slate-100 duration-300 ${
            isSidebarOpen ? " lg:ml-[18rem] " : " lg:ml-16"
          }`}
        >
          <div className="  h-full ">
            <div className=" mx-auto px-8 py-8 ">
              
              {
                utilisateurConnecte.role.code=="CANDIDAT"?
                <div className="grid grid-cols-1 mb-8">
                  <Conditionscandidature bg_color='bg-slate-50' concourslance={concourslance} />
                </div>
                :
                <div className="grid grid-cols-1 mb-8">
                  <div className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4" >
                    <div className=" bg-white p-2 shadow-card rounded-lg flex items-center justify-center mb-4">
                      <FaUsers className="w-6 h-6 md:w-12 md:h-12 text-yellow-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-600 mb-2"> Profil </h3>
                      <p className="text-gray-400 text-sm"> Voir les informations </p>
                    </div>
                                        
                  </div>
                </div>
              }
              
              <div className="grid grid-cols-1 mb-8" >
                  
                <div className=' px-4 rounded-sm shadow-card border border-gray-100 bg-white'>
                  <div className=' px-4 flex flex-row items-center justify-between '>
                    <a onClick={retourner} className=' text-red-500 font-bold font-arial mt-3 flex flex-row items-center justify-start text-[10px] cursor-pointer hover:text-red-600'> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={15} className=' -ml-2 ' /><ChevronsLeft size={15} className=' -ml-1.5 '/></span> Retour</a>
                  </div>
                  <div className=' border-b border-b-gray-300 px-0'>
                    <h1 className=' uppercase text-xl font-arial font-bold text-gray-600 my-3 text-center  '>Informations de mon profil</h1>
                  </div>

                  <div className=' w-full mt-0 mb-4 '>

                    <div className=' grid grid-cols-1 pt-4 px-2 md:px-8 lg:px-16 py-2 '>
                        
                        <div className=' py-4 '>
                                
                                <div className=' mb-3  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div className=' flex flex-row items-center justify-end '>
                                        <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Nom : </label>
                                    </div>
                                    
                                    <TextInput
                                        id="name"
                                        className="mt-1 col-span-2 block w-full border-1 border-gray-100 "
                                        value={nom}
                                        //onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                        autoComplete="name"
                                    />
                                </div>

                                <div className=' mb-3  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div className=' flex flex-row items-center justify-end '>
                                        <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Prenoms : </label>
                                    </div>
                                    
                                    <TextInput
                                        id="name"
                                        className="mt-1 col-span-2 block w-full border-1 border-gray-100 "
                                        value={prenoms}
                                        //onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                        autoComplete="name"
                                    />
                                </div>

                                <div className=' mb-3  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div className=' flex flex-row items-center justify-end '>
                                        <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Email : </label>
                                    </div>
                                    
                                    <TextInput
                                        id="name"
                                        className="mt-1 col-span-2 block w-full border-1 border-gray-100 "
                                        value={email}
                                        //onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                        autoComplete="name"
                                    />
                                </div>

                                <div className=' mb-3  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div className=' flex flex-row items-center justify-end '>
                                        <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Telephone : </label>
                                    </div>
                                    
                                    <TextInput
                                        id="name"
                                        className="mt-1 col-span-2 block w-full border-1 border-gray-100 "
                                        value={telephone}
                                        //onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                        autoComplete="name"
                                    />
                                </div>

                                <div className=' mb-3  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div className=' flex flex-row items-center justify-end '>
                                        <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Date de naissance : </label>
                                    </div>
                                    
                                    <TextInput
                                        id="name"
                                        className="mt-1 col-span-2 block w-full border-1 border-gray-100 "
                                        value={datenaissance && formatDateString(datenaissance)}
                                        //onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                        type='date'
                                    />
                                </div>
                                <div className=' mb-3  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div className=' flex flex-row items-center justify-end '>
                                        <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Lieu de naissance : </label>
                                    </div>
                                    
                                    <TextInput
                                        id="name"
                                        className="mt-1 col-span-2 block w-full border-1 border-gray-100 "
                                        value={lieunaissance}
                                        //onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                        autoComplete="name"
                                    />
                                </div>

                                <div className=' pt-4  grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                                    <div></div>
                                    
                                    <button 
                                        type="button" 
                                        onClick={()=>modifieremail()}
                                        className="text-white flex flex-row items-center justify-center uppercase w-full mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-lg text-center py-1.5  mb-2"
                                    >
                                        Modifier email
                                    </button>
                                </div>
                                

                            </div>          
                                                        
                        </div>
                                        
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