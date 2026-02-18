import React, { useEffect, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronsLeft, Upload, ArrowRight, CircleCheckBig, Bold } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiFillSave, AiOutlineFilePdf, AiOutlineForm, AiOutlineSave, AiTwotoneSave } from "react-icons/ai";
import { BsBuildingFill, BsFileEarmarkPdf, BsFileEarmarkPdfFill, BsFillInfoCircleFill, BsHouseDoor, BsPencilSquare } from 'react-icons/bs';
import { FaFileImport, FaFolderOpen, FaHome } from 'react-icons/fa';
import { FaFilePen, FaHouse, FaX } from 'react-icons/fa6';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import { BiSolidFilePdf, BiSolidSave } from 'react-icons/bi';
import { Button } from '@headlessui/react';
import toast, { Toaster } from 'react-hot-toast';
import Modal from '@/Components/Modal';
import { Card, CardContent, CardHeader } from '@/Components/ui/card';
import { formatFrenchDate } from '@/utils/FonctionUtils';
import { CgPrinter } from 'react-icons/cg';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import Conditionscandidature from '@/Layouts/ConditionscandidatureLayout';
import Swal from 'sweetalert2'

interface PropsEspacecandidat{
  utilisateurConnecte:User,
  informationsUser:InformationUser,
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


export default function Index({ informationsUser, utilisateurConnecte , currentPage , sessionrecrutement , enregistrement_effectue_avec_succee , concourslance }:PropsEspacecandidat) {
  
  const user = usePage().props.auth.user;

  const { ajouterSidebarOpen , isSidebarOpen }=useStore()

   const [showModal, setShowModal]=useState(false)
    const onCloseModal=()=>{
        setShowModal(false)
        return showModal
    }
    const supprimerFichier=()=>{
        router.get(`/espacecandidat/supprimer-fichier/${nom_fichier_supprime}/${code_fichier_supprime}`);

    }

    const [nom, setNom]=useState('');
    const [prenoms, setPrenoms]=useState('');
    const [email, setEmail]=useState('');
    const [telephone, setTelephone]=useState('');
    const [codecandidat, setCodecandidat]=useState('');
    const [sexe, setSexe]=useState('');
    const [paysresidence, setPaysresidence]=useState('');
    const [lieuresidence, setLieuresidence]=useState('');
    const [datenaissance, setDatenaissance]=useState('');
    const [lieunaissance, setLieunaissance]=useState('');
    const [nationalite, setNationalite]=useState('');
    const [naturepieceidentite, setNaturepieceidentite]=useState('');
    const [numeropiece, setNumeropiece]=useState('');
    const [situationmatrimoniale, setSituationmatrimoniale]=useState('');
    const [typerecrutement, setTyperecrutement]=useState('');
    const [typerecrutementCode, setTyperecrutementCode]=useState('');
    const [emploi, setEmploi]=useState('');
    const [grade, setGrade]=useState('');
    const [datenominationemploiactuel, setDatenominationemploiactuel]=useState('');
    const [matricule, setMatricule]=useState('');
    const [ministere_institutionorigine, setMinistere_institutionorigine]=useState('');
    const [diplome, setDiplome]=useState('');
    const [dateobtentiondiplome, setDateobtentiondiplome]=useState('');
    const [paysobtentiondiplome, setPaysobtentiondiplome]=useState('');
    const [themesoutenance, setThemesoutenance]=useState('');
    const [ecoledilivrediplome, setEcoledelivrediplome]=useState('');
    const [nombrepublication, setNombrepublication]=useState(0);
    const [affirmationhandicap, setAffirmationhandicap]=useState('');
    const [handicap, setHandicap]=useState('');
    const [affirmationpostulation, setaffirmationpostulation]=useState('');
    const [affirmationcandidaturevalidee, setAffirmationcandidaturevalidee]=useState('');
    const [numeroinscriptionsessionprecedente, setNumeroinscriptionsessionprecedente]=useState('');
    const [typeconcours, setTypeconcours]=useState('');
    const [domainereesao, setDomainereesao]=useState('');
    const [discipline, setDiscipline]=useState('');
    const [specialite, setSpecialite]=useState('');
    

  const [isSubmitting,setIsSubmitting]=useState(false)
  const [showTooltip, setShowTooltip] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [title_lien, setTitle_lien]=useState('');

  const [isListedossiercandidat, setIsListedossiercandidat]=useState(false);

  const [liste_postulations , setListe_postulations]=useState<Postulation_[]>([{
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
    statutcandidature:{
      id:"",
      libelle:"",
      code:"",
      cree_par:"",
      cree_le:"",
      modifie_par:"",
    }
  }])

  const [liste_dossier_candidat, setListe_dossier_candidat]=useState<DossierData[]>([{
    nom_personnalise:"",
    url_dossier:""
  }])

  const [titre_modal, setTitre_modal]=useState("");
  const [libelle_supression, setLibelle_supression]=useState("")
  const [nom_fichier_supprime, setNom_fichier_supprime]=useState('')
  const [code_fichier_supprime, setCode_fichier_supprime]=useState("")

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

  const [message_absence_fiche_inscription, setMessage_absence_fiche_inscription]=useState("Veuillez charger votre photo candidat avant de pouvoir télécharger votre fiche d'inscription.")
  const [message_absence_fiche_candidature, setMessage_absence_fiche_candidature]=useState("Veuillez charger votre photo candidat avant de pouvoir télécharger votre fiche de candidature.")
  const [message_absence_fiche_recepisse_depot_dossier, setMessage_absence_fiche_recepisse_depot_dossier]=useState("Veuillez charger votre photo candidat avant de pouvoir télécharger votre récépissé de dépôt de dosiers")
  const [message_absence_fiche_convocation, setMessage_absence_fiche_convocation]=useState("Veuillez charger votre photo candidat avant de pouvoir télécharger votre fiche de convocation")

  const alertabsencephotocandidat=(message:string)=>{
    Swal.fire({
      icon: "error",
      showCloseButton: true,
      showCancelButton: false,
      focusConfirm: true,
      confirmButtonText: `
        <i class="fa fa-thumbs-up"></i> OK
      `,
      confirmButtonColor: "#3085d6",
      text: message,
    });
  }

  const [isLoading, setIsLoading]=useState(false)
  const [errorPhotocandidat, setErrorPhotocandidat]=useState(false)
  const [errorDemandemanuscritecandidature, setErrorDemandemanuscritecandidature]=useState(false);

  //* Ajout de dossiers *//
  useEffect(()=>{
    ajouterSidebarOpen(false)

    let dossiers=[]

    let dossier_element={
      nom_personnalise:"",
      url_dossier:""
    }

    if(informationsUser.photocandidat){
      setPhotocandidat(informationsUser.photocandidat)
    }
    if(informationsUser.demandemanuscritecandidature){
      setDemandemanuscritecandidature_path(informationsUser.demandemanuscritecandidature.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.demandemanuscritecandidature.thumb_path
      dossier_element.url_dossier=informationsUser.demandemanuscritecandidature.url
      dossiers.push(dossier_element)
    }

    
    if(informationsUser.extraitactenaissance){
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.extraitactenaissance.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.extraitactenaissance.thumb_path
      dossier_element.url_dossier=informationsUser.extraitactenaissance.url
      dossiers.push(dossier_element)
    }

    if (informationsUser.certificatnationalite) {
     
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.certificatnationalite.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.certificatnationalite.thumb_path
      dossier_element.url_dossier=informationsUser.certificatnationalite.url
      dossiers.push(dossier_element)

    }

    
    if (informationsUser.cartecmu) {
     
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.cartecmu.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.cartecmu.thumb_path
      dossier_element.url_dossier=informationsUser.cartecmu.url
      dossiers.push(dossier_element)

    }

    if(informationsUser.casierjudiciaire){
     
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.casierjudiciaire.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.casierjudiciaire.thumb_path
      dossier_element.url_dossier=informationsUser.casierjudiciaire.url
      dossiers.push(dossier_element)

    }

    if (informationsUser.certificatdenonbegaiement) {
      
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.certificatdenonbegaiement.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.certificatdenonbegaiement.thumb_path
      dossier_element.url_dossier=informationsUser.certificatdenonbegaiement.url
      dossiers.push(dossier_element)

    }

    if (informationsUser.curriculumvitae) {
     
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.curriculumvitae.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.curriculumvitae.thumb_path
      dossier_element.url_dossier=informationsUser.curriculumvitae.url
      dossiers.push(dossier_element)
      
    }

    if (informationsUser.photocopielegalisebac) {
      
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.photocopielegalisebac.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.photocopielegalisebac.thumb_path
      dossier_element.url_dossier=informationsUser.photocopielegalisebac.url
      dossiers.push(dossier_element)

    }

    if (informationsUser.photocopielegalisediplomepostbac) {
     
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.photocopielegalisediplomepostbac.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.photocopielegalisediplomepostbac.thumb_path
      dossier_element.url_dossier=informationsUser.photocopielegalisediplomepostbac.url
      dossiers.push(dossier_element)

    }

    
    if (informationsUser.photocopiecni) {
      
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.photocopiecni.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.photocopiecni.thumb_path
      dossier_element.url_dossier=informationsUser.photocopiecni.url
      dossiers.push(dossier_element)

    }
    
    if(informationsUser.copiechaquepublicationscientifique){
      
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(informationsUser.copiechaquepublicationscientifique.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=informationsUser.copiechaquepublicationscientifique.thumb_path
      dossier_element.url_dossier=informationsUser.copiechaquepublicationscientifique.url
      dossiers.push(dossier_element)

    }
    
    setListe_dossier_candidat(dossiers)
  },[informationsUser])

      React.useEffect(() => {

        setNom(informationsUser.nom?informationsUser.nom:"")
        setPrenoms(informationsUser.prenoms?informationsUser.prenoms:"")
        setEmail(informationsUser.email?informationsUser.email:"")
        setTelephone(informationsUser.telephone?informationsUser.telephone:"");
        setSexe(informationsUser.sexe?informationsUser.sexe:"");
        setPaysresidence(informationsUser.paysresidence?informationsUser.paysresidence.libelle:"")
        setLieuresidence(informationsUser.lieunaissance);
        setDatenaissance(informationsUser.datenaissance);
        setLieunaissance(informationsUser.lieunaissance);
        setNationalite(informationsUser.nationalite?informationsUser.nationalite.libelle:"");
        setNaturepieceidentite(informationsUser.naturepieceidentite?informationsUser.naturepieceidentite.libelle:"");
        setNumeropiece(informationsUser.numeropiece)
        setSituationmatrimoniale(informationsUser.situationmatrimoniale?informationsUser.situationmatrimoniale.libelle:"");
        setTyperecrutement(informationsUser.typerecrutement?informationsUser.typerecrutement.libelle:"");
        setEmploi(informationsUser.emploi?informationsUser.emploi.libelle:"");
        setDatenominationemploiactuel(informationsUser.datenominationemploiactuel);
        setMatricule(informationsUser.matricule);
        setMinistere_institutionorigine(informationsUser.ministereinstitutiondorigine);
        setDiplome(informationsUser.typediplome?informationsUser.typediplome.libelle:"");
        setDateobtentiondiplome(informationsUser.dateobtentiondiplome);
        setPaysobtentiondiplome(informationsUser.paysobtentiondiplome?informationsUser.paysobtentiondiplome.libelle:"");
        setGrade(informationsUser.grade?informationsUser.grade.libelle:"")
        setThemesoutenance(informationsUser.themesoutenance);
        setEcoledelivrediplome(informationsUser.ecoledelivrediplome);
        setNombrepublication(informationsUser.nombrepublication)
        setAffirmationhandicap(informationsUser.affirmationcandidaturevalidee)
        setHandicap(informationsUser.handicap?informationsUser.handicap.libelle:"")
        setaffirmationpostulation(informationsUser.affirmationpostulation);
        setAffirmationcandidaturevalidee(informationsUser.affirmationcandidaturevalidee);
        setNumeroinscriptionsessionprecedente(informationsUser.numeroinscriptionsessionprecedente);
        setTypeconcours(informationsUser.typeconcours?informationsUser.typeconcours.libelle:"");
        setDomainereesao(informationsUser.domainereesao?informationsUser.domainereesao.libelle:"");
        setDiscipline(informationsUser.discipline?informationsUser.discipline.libelle:"");
        setSpecialite(informationsUser.specialite?informationsUser.specialite.libelle:"")
        setCodecandidat(informationsUser.code);
        setTyperecrutementCode(informationsUser.typerecrutement?informationsUser.typerecrutement.code:"")
        setListe_postulations(informationsUser.inscription.postulations)
      
      }, [informationsUser]);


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

  const retourner=()=>{
    history.back()
  }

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
              
              <div className="grid grid-cols-1 mb-8">
                <Conditionscandidature bg_color='bg-slate-50' concourslance={concourslance} />
              </div>

              <div className="grid grid-cols-1 mb-8" >
                  
                <div className='px-4 rounded-sm shadow-card border border-gray-100 bg-white'>
                  <div className=' px-4 flex flex-row items-center justify-between '>
                    <a onClick={retourner} className=' text-red-500 font-bold font-arial mt-3 flex flex-row items-center justify-start text-[10px] cursor-pointer hover:text-red-600'> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={15} className=' -ml-2 ' /><ChevronsLeft size={15} className=' -ml-1.5 '/></span> Retour</a>
                  </div>
                  <div className=' border-b border-b-gray-300 px-0'>
                    <h1 className=' uppercase text-xl font-arial font-bold text-gray-600 my-3 text-center  '>Mes informations</h1>
                  </div>
                  <div className=' w-full mt-0 mb-4 '>

                                        <div className=' grid grid-cols-1 md:grid-cols-2  gap-4 gap-md-5 md:gap-8 pt-4 px-2 md:px-8 lg:px-16 py-2 '>
                        
                                            <div className=' '>
                                                <h2 className=' text-lg md:text-xl text-green-700 uppercase text-start font-bold font-arial mb-3 '>Informations genarales</h2>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Nom TEST : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {nom} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Prenoms : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {prenoms} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> email : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {email} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> telephone : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {telephone} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> genre : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {sexe=="MASCULIN" && "Masculin"} {sexe=="FEMININ" && "Feminin"}</span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Pays de residence : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {paysresidence} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Lieu de residence : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {lieuresidence} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Date de naissance : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {datenaissance && formatFrenchDate(datenaissance)} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Lieu de naissance : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {lieunaissance} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Nationalite : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {nationalite} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Nature de la piece : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {naturepieceidentite} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Numero de la piece : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {numeropiece} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Situation matrimoniale : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {situationmatrimoniale} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Type de recrutement : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {typerecrutement} </span>
                                                </div>
                                                { typerecrutementCode=="GC" &&
                                                  <>
                                                    <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> emploi : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {emploi} </span>
                                                    </div>
                                                    <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Date d'effet de la nomination dans l'emploi actuel  : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {datenominationemploiactuel ? formatFrenchDate(datenominationemploiactuel):""}  </span>
                                                    </div>
                                                    <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> matricule : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {matricule} </span>
                                                    </div>
                                                    <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> grade : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {grade} </span>
                                                    </div>
                                                    <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> ministere ou institution d'orinine : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {ministere_institutionorigine} </span>
                                                    </div>
                                                  </>
                                                }
                                                
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Diplôme : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {diplome} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Date d'obtention du diplôme : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {dateobtentiondiplome && formatFrenchDate(dateobtentiondiplome)} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Pays d'obtention du diplôme : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {paysobtentiondiplome} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Theme de Soutenance : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {themesoutenance} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Ecole ou Université ayant Délivré Le Diplôme: </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {ecoledilivrediplome} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                    <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Nombre de publication : </label>
                                                    <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {nombrepublication} </span>
                                                </div>
                                                {
                                                  affirmationhandicap=="OUI" &&
                                                  <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Handicap : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {handicap} </span>
                                                  </div>
                                                }
                                                {
                                                  affirmationhandicap=="NON" &&
                                                  <div className=' mb-3 '>
                                                      <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Handicap : </label>
                                                      <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {affirmationhandicap} </span>
                                                  </div>
                                                }
                        
                                          </div>          
                                            <div className=' '>
                                               
                                                <div className=''>

                                                  <div className=" rounded-lg flex justify-center ">
                                                    {/* Aperçu de l'image */}
                                                    {
                                                      photocandidat.path ?
                                                      <div className=" h-[12rem] w-[11rem]  rounded-lg  ">
                                                        <img 
                                                          src={`/storage/${photocandidat.path}`}
                                                          alt="Aperçu"
                                                          className="w-full h-full object-fill rounded-lg "
                                                        />
                                                      </div>
                                                      :
                                                      <div className=" h-[12rem] w-[11rem]  rounded-lg  ">
                                                        
                                                      </div>
                                                    }
                                                    
                                                  </div>
                                                  
                                                  <h2 className=' text-lg md:text-xl text-green-700 uppercase text-start font-bold font-arial mb-1 mt-8 '>Liste des dossiers du candidat</h2>
                                                  {
                                                    isListedossiercandidat &&
                                                    <table className=' border border-gray-300 mt-2 rounded-lg '>
                                                      <thead className=' text-left text-gray-600 font-normal '>
                                                        <tr className=' border-gray-300 border-b-2 '>
                                                          <th style={{ width: '8%' }} className=' text-center border border-gray-300 px-2 py-1 font-semibold text-gray-800 '>N°</th>
                                                          <th className=' px-2 py-1 border border-gray-300 font-semibold text-gray-800 '>Libellé du dossier</th>
                                                        </tr>
                                                      </thead>
                                                      <tbody>
                                                        {
                                                          liste_dossier_candidat.map((item, index)=>(
                                                            <tr className=' bg-gray-100 even:bg-white rounded-bl-lg rounded-br-lg '>
                                                              <td className=' py-1 px-2 w-[4rem] text-center border border-gray-300 '> {index+1} </td>
                                                              <td className=' py-1 px-2 text-red-400 hover:text-red-500 hover:underline text-sm font-medium cursor-pointer border border-gray-300 ' > 
                                                                <a href={`/apercu-fichier/${item.url_dossier}`} target='_blank' className=' text-sm text-red-500 hover:text-red-600 hover:underline mb-1 font-semibold cursor-pointer '> {item.nom_personnalise} </a>

                                                              </td>
                                                            </tr>
                                                          ))
                                                        }
                                                       
                                                      </tbody>
                                                    </table>
                                                  
                                                  }
                                                    
                                                </div>
                                              
                        
                                            </div>
                                            
                                        </div>
                                        
                                        <div className=' grid grid-cols-1 md:grid-cols-2  gap-4 gap-md-5 md:gap-8 md:px-8 lg:px-16 py-2 '>
                                            {
                                              liste_postulations.map((postulation,index)=>(
                                              <div key={index} className=' border border-gray-800 shadow-sm px-4 py-2 rounded-md '>
                                                <div className=' mb-3 mt-0 '>
                                                  <h2 className=' text-[14px] md:text-xl text-green-700 uppercase text-start font-bold font-arial mb-3 '>postulation {postulation.ordre}</h2>
                                                </div>
                                                <div className=' flex flex-row items-center justify-start flex-wrap gap-2 mb-6 '>
                                                  {
                                                    ( postulation.statutcandidature.code=="INSCRIT" || postulation.statutcandidature.code=="VALIDERCONTROLEUR" || postulation.statutcandidature.code=="VALIDERADMIN" ) && 
                                                    <>
                                                      {
                                                        !utilisateurConnecte.photocandidat ?
                                                        <button onClick={()=>alertabsencephotocandidat(message_absence_fiche_inscription)} className={" bg-orange-600 border border-orange-500 hover:border-orange-600 text-xs max-w-40 text-white px-1 py-2 rounded-lg font-bold focus:ring-2 focus:ring-orange-400 inline-flex items-center justify-center gap-1 "} > <span><BsFileEarmarkPdfFill size={15} /></span> Fiche d'inscription </button>
                                                        :
                                                        <a href={`/espacecandidat/imprimerFicheinscription/${postulation.id}`} className={" bg-orange-600 border border-orange-500 hover:border-orange-600 text-xs max-w-40 text-white px-1 py-2 rounded-lg font-bold focus:ring-2 focus:ring-orange-400 inline-flex items-center justify-center gap-1 "}> <span><BsFileEarmarkPdfFill size={15} /></span> Fiche d'inscription</a>
                                                      }
                                                    </>
                                                    
                                                  }
                                                  {
                                                    ( postulation.statutcandidature.code=="VALIDERCONTROLEUR" || postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                                                    <>
                                                      {
                                                        !utilisateurConnecte.photocandidat ?
                                                        <button onClick={()=>alertabsencephotocandidat(message_absence_fiche_recepisse_depot_dossier)} className={" bg-blue-600 text-xs max-w-40 text-white px-1 py-2 rounded-lg font-bold focus:ring-2 focus:ring-blue-400 inline-flex items-center justify-center gap-1  "} > <span><BsFileEarmarkPdfFill size={15} /></span> Récépissé de depôt </button>:
                                                        <a href={`/espacecandidat/imprimer_recepissededepot/${postulation.id}`} className={" bg-blue-600 text-xs max-w-40 text-white px-1 py-2 rounded-lg font-bold focus:ring-2 focus:ring-blue-400 inline-flex items-center justify-center gap-1 "} > <span><BsFileEarmarkPdfFill size={15} /></span> Récépissé de depôt</a>
                                                      }
                                                    </>
                                                  }
                                                  {
                                                    ( postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                                                    <>
                                                      {
                                                        !utilisateurConnecte.photocandidat ?
                                                        <button onClick={()=>alertabsencephotocandidat(message_absence_fiche_candidature)} className={" bg-green-600 text-xs max-w-40 text-white px-1 py-2 rounded-lg font-bold focus:ring-2 focus:ring-green-400 inline-flex items-center justify-center gap-1  "} > <span><BsFileEarmarkPdfFill size={15} /></span> Fiche de candidature </button>
                                                        :
                                                        <a href={`/espacecandidat/imprimerFichecandidature/${postulation.id}`} className={" bg-green-600 text-xs max-w-40 text-white px-1 py-2 rounded-lg font-bold focus:ring-2 focus:ring-green-400 inline-flex items-center justify-center gap-1  "}> <span><BsFileEarmarkPdfFill size={15} /></span> Fiche de candidature</a>
                                                      }
                                                    </>
                                                    
                                                  }
                                                  {
                                                    ( postulation.statutcandidature.code=="FINALISE" ) &&
                                                    <>
                                                      {
                                                        !utilisateurConnecte.photocandidat ?
                                                        <button onClick={()=>alertabsencephotocandidat(message_absence_fiche_convocation)} className={" bg-gray-800 text-xs max-w-40 text-white px-3 py-2 rounded-lg font-bold focus:ring-2 focus:ring-gray-400 inline-flex items-center justify-center gap-1  "} ><span><BsFileEarmarkPdfFill size={15} /></span> Convocation</button>:
                                                        <a href={`/espacecandidat/imprimerConvocation/${postulation.id}`} className={" bg-gray-800 text-xs max-w-40 text-white px-3 py-2 rounded-lg font-bold focus:ring-2 focus:ring-gray-400 inline-flex items-center justify-center gap-1  "}> <span><BsFileEarmarkPdfFill size={15} /></span> Convocation</a>
                                                      }
                                                    </>
                                                  }
                                                  
                                                </div>
                                                <div className=' mb-3 '>
                                                  <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Type de recrutement : </label>
                                                  <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {typerecrutement} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                  <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Type de concours : </label>
                                                  <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {postulation.typeconcours.libelle} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                  <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Domaine reesao : </label>
                                                  <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {postulation.domainereesao.libelle} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                  <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Discipline : </label>
                                                  <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {postulation.discipline.libelle} </span>
                                                </div>
                                                <div className=' mb-3 '>
                                                  <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Specialite : </label>
                                                  <span className=' text-sm md:text-lg text-[#FFAC1C] font-medium '> {postulation.specialite?postulation.specialite.libelle:''} </span>
                                                </div>

                                              </div>
                                              ))
                                            }

                                        </div>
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