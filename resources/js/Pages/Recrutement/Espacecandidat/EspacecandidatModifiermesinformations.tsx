import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronsLeft, Upload, ArrowRight, CircleCheckBig, Bold, TriangleAlert, EyeOff, Eye, ChevronDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { BsBuildingFill, BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaFileImport, FaFolderOpen, FaHome, FaPencilAlt } from 'react-icons/fa';
import { FaFilePen, FaHouse, FaX } from 'react-icons/fa6';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import { BiSolidFilePdf, BiSolidSave } from 'react-icons/bi';
import { Button } from '@headlessui/react';
import toast, { Toaster } from 'react-hot-toast';
import TextInput from '@/Components/TextInput';
import { formatDateString, formatFrenchDate } from '@/utils/FonctionUtils';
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
  grade?:string,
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
  grade:Grade,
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
}

interface InformationsgeneralesaurecrutementProps {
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
  concourslance:Concourslance,
  grades:Grade[]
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
    grade:string,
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


export default function Index({ utilisateurConnecte , utilisateurData , naturepieceidentites , situationmatrimoniales , typerecrutements , emplois , handicaps , candidatsessionprecedentes , typeconcours , pays , nationalites , typediplomes , currentPage , resultat_modification_informations , concourslance , grades }:InformationsgeneralesaurecrutementProps) {
  
  const user = usePage().props.auth.user;

  const [search, setSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [modifierInformations, setModifierInformations]=useState(true)

  const { ajouterSidebarOpen , isSidebarOpen }=useStore()

   const [selectedPaysresidence, setSelectedPaysresidence] = useState<Pays | null>(null);

  const [showModal, setShowModal]=useState(false)
  const onCloseModal=()=>{
    setShowModal(false)
    return showModal
  }

  const [isConditionsconcoursChecked, setIsConditionsconcoursChecked]=useState(false)
  const [isSubmitting,setIsSubmitting]=useState(false)
  const [showTooltip, setShowTooltip] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [title_lien, setTitle_lien]=useState('');

  const mouseEnterChange=(text_lien:string)=>{
    setShowTooltip(true)
    setTitle_lien(text_lien)
  }

    useEffect(()=>{
      ajouterSidebarOpen(false)
      let affirmationhandicap_tampon="NON"
      if(utilisateurData.handicap){
        affirmationhandicap_tampon="OUI"
      }
      if (utilisateurData.affirmationcandidaturevalidee=="OUI") {
        setIs_affirmation_candidature_validee(true)
        if (utilisateurData.numeroinscriptionsessionprecedente) {
          setIs_matriculeinscription_trouve(true)
        }
      }
      setFormData({
        id:utilisateurData.id.toString(),
        nom: utilisateurData.nom,
        prenoms: utilisateurData.prenoms,
        email: utilisateurData.email,
        role: utilisateurData.role?utilisateurData.role.id.toString():"",
        sexe: utilisateurData.sexe,
        paysresidence: utilisateurData.paysresidence?utilisateurData.paysresidence.id.toString():'',
        lieuresidence:utilisateurData.lieuresidence,
        datenaissance:formatDateString(utilisateurData.datenaissance),
        lieunaissance:utilisateurData.lieunaissance,
        nationalite:utilisateurData.nationalite?utilisateurData.nationalite.id.toString():'',
        naturepieceidentite:utilisateurData.naturepieceidentite?utilisateurData.naturepieceidentite.id.toString():'',
        numeropiece:utilisateurData.numeropiece,
        situationmatrimoniale:utilisateurData.situationmatrimoniale?utilisateurData.situationmatrimoniale.id.toString():"",
        typerecrutement:utilisateurData.typerecrutement?utilisateurData.typerecrutement.id.toString():'',
        emploi:utilisateurData.emploi?utilisateurData.emploi.id.toString():'',
        fonction:utilisateurData.fonction,
        grade:utilisateurData.grade?utilisateurData.grade.id.toString():"",
        datenomination:formatDateString(utilisateurData.datenomination),
        matricule:utilisateurData.matricule,
        ministereinstitutiondorigine:utilisateurData.ministereinstitutiondorigine,
        diplome:utilisateurData.diplome,
        dateobtentiondiplome:formatDateString(utilisateurData.dateobtentiondiplome),
        paysobtentiondiplome: utilisateurData.paysobtentiondiplome?utilisateurData.paysobtentiondiplome.id.toString():"",
        themesoutenance:utilisateurData.themesoutenance,
        ecoledelivrediplome:utilisateurData.ecoledelivrediplome,
        nombrepublication:utilisateurData.nombrepublication,
        affirmationhandicap:affirmationhandicap_tampon,
        handicap:utilisateurData.handicap?utilisateurData.handicap.id.toString():"",
        affirmationpostulationprecedente:utilisateurData.affirmationpostulation,
        affirmationcandidaturevalidee:utilisateurData.affirmationcandidaturevalidee,
        numeroinscriptionsessionprecedente:utilisateurData.numeroinscriptionsessionprecedente,
        telephone: utilisateurData.telephone,
        typeconcours:utilisateurData.typeconcours?utilisateurData.typeconcours.id.toString():"",
        domainereesao:utilisateurData.domainereesao?utilisateurData.domainereesao.id.toString():'',
        discipline:utilisateurData.discipline?utilisateurData.discipline.id.toString():'',
        specialite:utilisateurData.specialite?utilisateurData.specialite.id.toString():'',
        
      })
      setSelectedPaysresidence(utilisateurData.paysresidence)
      setSelectedNationalite(utilisateurData.nationalite)
      setSelectedNaturepiece(utilisateurData.naturepieceidentite)
      setSelectedSituationmatrimoniale(utilisateurData.situationmatrimoniale)
      setSelectedTyperecrutement(utilisateurData.typerecrutement)
      setSelectedEmploi(utilisateurData.emploi)
      setSelectedTypediplome(utilisateurData.typediplome)
      setSelectedPaysobtentiondiplome(utilisateurData.paysobtentiondiplome)
      setSelectedHandicap(utilisateurData.handicap)
      setSelectedTypeconcours(utilisateurData.typeconcours);
      setSelectedDomainereesao(utilisateurData.domainereesao)
      setSelectedDiscipline(utilisateurData.discipline);
      setSelectedSpecialite(utilisateurData.specialite);
      setSelectedGrade(utilisateurData.grade)
      setIsConditionsconcoursChecked(true)

      setData('id',utilisateurData.id)
      setData('nom',utilisateurData.nom);
      setData('prenoms',utilisateurData.prenoms);
      setData('email',utilisateurData.email);
      setData('telephone',utilisateurData.telephone)
      setData('sexe',utilisateurData.sexe)
      setData('paysresidence',utilisateurData.paysresidence?utilisateurData.paysresidence.id.toString():"");
      setData('lieuresidence',utilisateurData.lieuresidence);
      setData('datenaissance',utilisateurData.datenaissance);
      setData('lieunaissance',utilisateurData.lieunaissance);
      setData('datenaissance',utilisateurData.datenaissance);
      setData('nationalite',utilisateurData.nationalite?utilisateurData.nationalite.id.toString():"");
      setData('naturepieceidentite',utilisateurData.naturepieceidentite?utilisateurData.naturepieceidentite.id.toString():"");
      setData('numeropiece',utilisateurData.numeropiece);
      setData('situationmatrimoniale',utilisateurData.situationmatrimoniale?utilisateurData.situationmatrimoniale.id.toString():"");
      setData('typerecrutement',utilisateurData.typerecrutement?utilisateurData.typerecrutement.id.toString():'');
      setData('emploi',utilisateurData.emploi?utilisateurData.emploi.id.toString():"");
      setData('grade',utilisateurData.grade?utilisateurData.emploi.id.toString():"")
      setData('datenomination',utilisateurData.datenomination);
      setData('matricule',utilisateurData.matricule);
      setData('ministereinstitutiondorigine',utilisateurData.ministereinstitutiondorigine);
      setData('typediplome',utilisateurData.typediplome?utilisateurData.typediplome.id.toString():"");
      setData('dateobtentiondiplome',utilisateurData.dateobtentiondiplome);
      setData('paysobtentiondiplome',utilisateurData.paysobtentiondiplome?utilisateurData.paysobtentiondiplome.id.toString():"");
      setData('themesoutenance',utilisateurData.themesoutenance);
      setData('ecoledelivrediplome',utilisateurData.ecoledelivrediplome);
      setData('nombrepublication',utilisateurData.nombrepublication);
      setData('affirmationhandicap',utilisateurData.affirmationhandicap);
      setData('handicap',utilisateurData.handicap?utilisateurData.handicap.id.toString():"");
      setData('affirmationpostulationprecedente',utilisateurData.affirmationpostulation);
      setData('affirmationcandidaturevalidee',utilisateurData.affirmationcandidaturevalidee);
      setData('numeroinscriptionsessionprecedente',utilisateurData.numeroinscriptionsessionprecedente);
      setData('typeconcours',utilisateurData.typeconcours?utilisateurData.typeconcours.id.toString():"")
      setData('domainereesao',utilisateurData.domainereesao?utilisateurData.domainereesao.id.toString():'');
      setData('discipline',utilisateurData.discipline?utilisateurData.discipline.id.toString():"");
      setData('specialite',utilisateurData.specialite?utilisateurData.specialite.id.toString():"")
      setData('typediplome',utilisateurData.typediplome?utilisateurData.typediplome.id.toString():"")
    },[utilisateurConnecte])

    useEffect(()=>{
      if (resultat_modification_informations=="SUCCESS") {
        notify_success_message("Mise à jour effectuée avec succès")
        setIsLoading(false);
      }
    },[utilisateurConnecte,resultat_modification_informations])

    useEffect(()=>{
       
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
    

  const [isLoading, setIsLoading]=useState(false)
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const [errorPhotocandidat, setErrorPhotocandidat]=useState(false)
  const [errorDemandemanuscritecandidature, setErrorDemandemanuscritecandidature]=useState(false);


  const [errorMessagePhotocandidat, setErrorMessagePhotocandidat]=useState('');
  const [errorMessageDemandemanuscritecandidature, setErrorMessageDemandemanuscritecandidature]=useState('');


  const [errors_, setErrors_] = useState<Partial<FormErrors>>({});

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

  
      const [is_matriculeinscription_trouve , setIs_matriculeinscription_trouve]=useState(false)
      const [is_matriculeinscription_nontrouve , setIs_matriculeinscription_nontrouve]=useState(false)
      const [is_affirmation_candidature_validee , setIs_affirmation_candidature_validee]=useState(false)
      const [recherche_matricule, setRecherche_matricule]=useState(false);

      const [candidat_session_precedente_trouve, setCandidat_session_precedente_trouve]=useState<Candidatsessionprecedente >({
        id: 0,
        nom: '',
        prenoms: '',
        code: '',
        matricule: '',
        telephone:'',
        email: '',
        datenaissance:'',
        lieunaissance: '',
        sexe: '',
        statut:0
      })
  
      const [domainereesaos, setDomainereesaos]=useState<Domainereesao[]>([
        {
          id:0,
          libelle:"",
          code:"",
          cree_par:"",
          cree_le:"",
          modifie_par:"",
          disciplines:[{
            id:0,
            libelle:"",
            code:"",
            cree_par:"",
            cree_le:"",
            modifie_par:"",
            specialites:[{
              id:0,
              libelle:"",
              code:"",
              cree_par:"",
              cree_le:"",
              modifie_par:"",
            }]
          }]
        }
      ])
  
      const [disciplines, setDisciplines]=useState<Discipline[]>([
        {
          id:0,
          libelle:"",
          code:"",
          cree_par:"",
          cree_le:"",
          modifie_par:"",
          specialites:[{
            id:0,
            libelle:"",
            code:"",
            cree_par:"",
            cree_le:"",
            modifie_par:"",
          }]
        }
      ])
  
      const [specialites, setSpecialites]=useState<Specialite[]>([
        {
          id:0,
          libelle:"",
          code:"",
          cree_par:"",
          cree_le:"",
          modifie_par:"",
        }
      ])
  
      const [searchNaturepiece, setSearchNaturepiece] = useState('');
      const [searchTermNaturepiece, setSearchTermNaturepiece] = useState('');
      const [selectedNaturepiece, setSelectedNaturepiece] = useState<Naturepiece | null>(null);
      const [isOpenNaturepieces, setIsOpenNaturepieces] = useState(false);
      const dropdownNaturepieceRef = React.useRef<HTMLDivElement>(null);
  
      const [searchSituationmatrimoniale, setSearchSituationmatrimoniale] = useState('');
      const [searchTermSituationmatrimoniale, setSearchTermSituationmatrimoniale] = useState('');
      const [selectedSituationmatrimoniale, setSelectedSituationmatrimoniale] = useState<Situationmatrimoniale | null>(null);
      const [isOpenSituationmatrimoniales, setIsOpenSituationmatrimoniales] = useState(false);
      const dropdownSituationmatrimonialeRef = React.useRef<HTMLDivElement>(null);
  
      const [searchTyperecrutement, setSearchTyperecrutement] = useState('');
      const [searchTermTyperecrutement, setSearchTermTyperecrutement] = useState('');
      const [selectedTyperecutement, setSelectedTyperecrutement] = useState<Typerecrutement | null>(null);
      const [isOpenTyperecrutements, setIsOpenTyperecrutements] = useState(false);
      const dropdownTyperecrutementRef = React.useRef<HTMLDivElement>(null);
  
      const [searchEmploi, setSearchEmploi] = useState('');
      const [searchTermEmploi, setSearchTermEmploi] = useState('');
      const [selectedEmploi, setSelectedEmploi] = useState<Emploi | null>(null);
      const [isOpenEmplois, setIsOpenEmplois] = useState(false);
      const dropdownEmploiRef = React.useRef<HTMLDivElement>(null);
  
      const [searchPaysobtentiondiplome, setSearchPaysobtentiondiplome] = useState('');
      const [searchTermPaysobtentiondiplome, setSearchTermPaysobtentiondiplome] = useState('');
      const [selectedPaysobtentiondiplome, setSelectedPaysobtentiondiplome] = useState<Pays | null>(null);
      const [isOpenPaysobtentiondiplomes, setIsOpenPaysobtentiondiplomes] = useState(false);
      const dropdownPaysobtentiondiplomeRef = React.useRef<HTMLDivElement>(null);
  
      const [searchHandicap, setSearchHandicap] = useState('');
      const [searchTermHandicap, setSearchTermHandicap] = useState('');
      const [selectedHandicap, setSelectedHandicap] = useState<Handicap | null>(null);
      const [isOpenHandicaps, setIsOpenHandicaps] = useState(false);
      const dropdownHandicapRef = React.useRef<HTMLDivElement>(null);
  
      const [searchTypeconcours, setSearchTypeconcours] = useState('');
      const [searchTermTypeconcours, setSearchTermTypeconcours] = useState('');
      const [selectedTypeconcours, setSelectedTypeconcours] = useState<Typeconcours | null>(null);
      const [isOpenTypeconcours, setIsOpenTypeconcours] = useState(false);
      const dropdownTypeconcoursRef = React.useRef<HTMLDivElement>(null);
  
      const [searchDomainereesao, setSearchDomainereesao] = useState('');
      const [searchTermDomainereesao, setSearchTermDomainereesao] = useState('');
      const [selectedDomainereesao, setSelectedDomainereesao] = useState<Domainereesao | null>(null);
      const [isOpenDomainereesaos, setIsOpenDomainereesaos] = useState(false);
      const dropdownDomainereesaoRef = React.useRef<HTMLDivElement>(null);
  
      const [searchDiscipline, setSearchDiscipline] = useState('');
      const [searchTermDiscipline, setSearchTermDiscipline] = useState('');
      const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | null>(null);
      const [isOpenDisciplines, setIsOpenDisciplines] = useState(false);
      const dropdownDisciplineRef = React.useRef<HTMLDivElement>(null);
  
      const [searchSpecialite, setSearchSpecialite] = useState('');
      const [searchTermSpecialite, setSearchTermSpecialite] = useState('');
      const [selectedSpecialite, setSelectedSpecialite] = useState<Specialite | null>(null);
      const [isOpenSpecialites, setIsOpenSpecialites] = useState(false);
      const dropdownSpecialiteRef = React.useRef<HTMLDivElement>(null);
  
      const [searchPays, setSearchPays] = useState('');
      const [searchTermPays, setSearchTermPays] = useState('');
      const [selectedPays, setSelectedPays] = useState<Pays | null>(null);
      const [isOpenPays, setIsOpenPays] = useState(false);
      const dropdownPaysRef = React.useRef<HTMLDivElement>(null);
  
      const [searchNationalite, setSearchNationalite] = useState('');
      const [searchTermNationalite, setSearchTermNationalite] = useState('');
      const [selectedNationalite, setSelectedNationalite] = useState<Nationalite | null>(null);
      const [isOpenNationalites, setIsOpenNationalites] = useState(false);
      const dropdownNationaliteRef = React.useRef<HTMLDivElement>(null);
  
      const [searchTypediplome, setSearchTypediplome] = useState('');
      const [searchTermTypediplome, setSearchTermTypediplome] = useState('');
      const [selectedTypediplome, setSelectedTypediplome] = useState<Typediplome | null>(null);
      const [isOpenTypediplomes, setIsOpenTypediplomes] = useState(false);
      const dropdownTypediplomeRef = React.useRef<HTMLDivElement>(null);
  
      const [searchGrade, setSearchGrade] = useState('');
      const [searchTermGrade, setSearchTermGrade] = useState('');
      const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
      const [isOpenGrades, setIsOpenGrades] = useState(false);
      const dropdownGradeRef = React.useRef<HTMLDivElement>(null);
  
      const filteredCountries = useMemo(() => {
        return pays.filter(country =>
          country.libelle.toLowerCase().includes(searchTermPays.toLowerCase())
        );
      }, [searchTermPays]);
  
      const filteredNaturepiece = useMemo(() => {
        return naturepieceidentites.filter(piece =>
          piece.libelle.toLowerCase().includes(searchTermNaturepiece.toLowerCase()) 
        );
      }, [searchTermNaturepiece]);
  
      const filteredSituationmatrimoniale = useMemo(() => {
        return situationmatrimoniales.filter(situation =>
          situation.libelle.toLowerCase().includes(searchTermSituationmatrimoniale.toLowerCase()) 
        );
      }, [searchTermSituationmatrimoniale]);
  
      const filteredTyperecrutement = useMemo(() => {
        return typerecrutements.filter( typerecrutement =>
          typerecrutement.libelle.toLowerCase().includes(searchTermTyperecrutement.toLowerCase()) 
        );
      }, [searchTermTyperecrutement]);
  
      const filteredEmploi = useMemo(() => {
        return emplois.filter( emploi =>
          emploi.libelle.toLowerCase().includes(searchTermEmploi.toLowerCase()) 
        );
      }, [searchTermEmploi]);
  
      const filteredNationalite = useMemo(() => {
        return nationalites.filter( nationalite =>
          nationalite.libelle.toLowerCase().includes(searchTermNationalite.toLowerCase()) 
        );
      }, [searchTermNationalite]);
  
      const filteredPaysobtention = useMemo(() => {
        return pays.filter(country =>
          country.libelle.toLowerCase().includes(searchTermPaysobtentiondiplome.toLowerCase())
        );
      }, [searchTermPaysobtentiondiplome]);
  
      const filteredHandicap = useMemo(() => {
        return handicaps.filter( handicap =>
          handicap.libelle.toLowerCase().includes(searchTermHandicap.toLowerCase()) 
        );
      }, [searchTermHandicap]);
  
      const filteredTypeconcours = useMemo(() => {
        return typeconcours.filter(type =>
          type.libelle.toLowerCase().includes(searchTermTypeconcours.toLowerCase()) 
        );
      }, [searchTermTypeconcours]);
  
      const filteredDomainereesaos = useMemo(() => {
        return domainereesaos.filter(domainereesao =>
          domainereesao.libelle.toLowerCase().includes(searchTermDomainereesao.toLowerCase()) 
        );
      }, [searchTermDomainereesao,domainereesaos]);
  
      const filteredDisciplines = useMemo(() => {
        return disciplines.filter(discipline =>
          discipline.libelle.toLowerCase().includes(searchTermDiscipline.toLowerCase()) 
        );
      }, [searchTermDiscipline,disciplines]);
  
      const filteredSpecialites = useMemo(() => {
        return specialites.filter(specialite =>
          specialite.libelle.toLowerCase().includes(searchTermSpecialite.toLowerCase()) 
        );
      }, [searchTermSpecialite,specialites]);
  
      const filteredTypediplome = useMemo(() => {
        return typediplomes.filter( typediplome =>
          typediplome.libelle.toLowerCase().includes(searchTermTypediplome.toLowerCase()) 
        );
      }, [searchTermTypediplome]);
  
      const filteredGrade = useMemo(() => {
        return grades.filter( grade =>
          grade.libelle.toLowerCase().includes(searchTermGrade.toLowerCase()) 
        );
      }, [searchTermGrade]);
  
      const handleSelectPaysresidence = (country: Pays) => {
        setSelectedPaysresidence(country);
        setData('paysresidence',country?country.id.toString():"")
        setIsOpen(false);
        setSearchTerm('');
        setSearch('')
      };

      const handleSelectGrade = (grade:Grade) => {
       
        setSelectedGrade(grade);
        setData('grade',grade?grade.id.toString():"")
        setIsOpenGrades(false);
        setSearchTermGrade('');
        setSearchGrade('')
        
      };
  
      const handleSelectNaturepiece = (piece: Naturepiece) => {
        console.log(piece)
        setSelectedNaturepiece(piece)
        setData('naturepieceidentite',piece?piece.id.toString():"")
        setIsOpenNaturepieces(false)
        setSearchNaturepiece('');
        setSearchTermNaturepiece('')
      };
  
      const handleSelectSituationmatrimoniale = (situation: Situationmatrimoniale) => {
        setSelectedSituationmatrimoniale(situation)
        setData('situationmatrimoniale',situation?situation.id.toString():"")
        setIsOpenSituationmatrimoniales(false)
        setSearchSituationmatrimoniale('');
        setSearchTermSituationmatrimoniale('');
      };
  
      const handleSelectTyperecrutement = (typerecrutement: Typerecrutement) => {
        setSelectedTyperecrutement(typerecrutement)
        setData('typerecrutement', typerecrutement.id.toString())
        setIsOpenTyperecrutements(false)
        setSearchTyperecrutement('')
        setSearchTermTyperecrutement('')
        if (typerecrutement.code!="GC") {
          setData('emploi',"")
          setSelectedEmploi(null);
          setData('datenomination',"");
          setFormData(prev => ({
              ...prev,
              ["datenomination"]: ""
          }));
          setData('matricule',"");
          setFormData(prev => ({
              ...prev,
              ["matricule"]: ""
          }));
          setData('ministereinstitutiondorigine',"")
          setFormData(prev => ({
              ...prev,
              ["ministereinstitutiondorigine"]: ""
          }));
        }
      };
  
      const handleSelectEmploi = (emploi: Emploi) => {
        setSelectedEmploi(emploi)
        setData('emploi', emploi.id.toString())
        setIsOpenEmplois(false)
        setSearchEmploi('')
        setSearchTermEmploi('')
      };
  
      const handleSelectPaysobtentiondiplome = (pays: Pays) => {
        setSelectedPaysobtentiondiplome(pays)
        setData('paysobtentiondiplome', pays.id?pays.id.toString():'')
        setIsOpenPaysobtentiondiplomes(false)
        setSearchPaysobtentiondiplome('')
        setSearchTermPaysobtentiondiplome('')
      };
  
      const handleSelectHandicap = (handicap: Handicap) => {
        setSelectedHandicap(handicap);
        setData('handicap',handicap.id.toString());
        setIsOpenHandicaps(false);
        setSearchTermHandicap('');
        setSearchHandicap('');
      };
  
  
      const handleSelectNationalite = (nationalite: Nationalite) => {
        setSelectedNationalite(nationalite)
        setData('nationalite', nationalite.id?nationalite.id.toString():"")
        setIsOpenNationalites(false)
        setSearchNationalite('')
        setSearchTermNationalite('')
      };
  
      const handleSelectTypediplome = (typediplome: Typediplome) => {
        setSelectedTypediplome(typediplome)
        setData('typediplome',typediplome.id.toString())
        setIsOpenTypediplomes(false)
        setSearchTypediplome('');
        setSearchTermTypediplome('')
      };
  
      const handleClearPaysresidence = () => {
        setSelectedPaysresidence(null);
        setSearchTerm('');
        setData('paysresidence','')
      };
  
      const handleClearNaturepiece = () => {
        setSelectedNaturepiece(null);
        setSearchTermNaturepiece('');
        setData('naturepieceidentite','')
      };
  
      const handleClearSituationmatrimoniale = () => {
        setSelectedSituationmatrimoniale(null);
        setSearchTermSituationmatrimoniale('');
        setData('situationmatrimoniale','')
      };
  
      const handleClearTyperecrutement = () => {
        setSelectedTyperecrutement(null);
        setSearchTermTyperecrutement('');
        setData('typerecrutement','')
      };
  
      const handleClearEmploi = () => {
        setSelectedEmploi(null);
        setSearchTermEmploi('');
        setData('emploi','')
      };

      const handleClearGrade = () => {
        setSelectedGrade(null);
        setSearchTermGrade('');
        setData('grade','')
      };
  
      const handleClearPaysobtentiondiplome = () => {
        setSelectedPaysobtentiondiplome(null);
        setSearchTermPaysobtentiondiplome('');
        setData('paysobtentiondiplome','')
      };
  
      const handleClearHandicap = () => {
        setSelectedHandicap(null);
        setSearchTermHandicap('');
        setData('handicap','')
      };
  
      const handleClearSpecialite = () => {
        setSelectedSpecialite(null);
        setSearchTermSpecialite('');
        setData('specialite','')
      };
  
      const handleClearNationalite = () => {
        setSelectedNationalite(null);
        setSearchTermNationalite('');
        setData('nationalite','')
      };
  
      const handleClearTypediplome = () => {
        setSelectedTypediplome(null);
        setSearchTermTypediplome('');
        setData('typediplome','')
      };
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
            setSearch('');
          }
        };
  
        if (isOpen) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpen]);

      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownGradeRef.current && !dropdownGradeRef.current.contains(event.target as Node)) {
            setIsOpenGrades(false);
            setSearchGrade('');
          }
        };
  
        if (isOpenGrades) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenGrades]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownNaturepieceRef.current && !dropdownNaturepieceRef.current.contains(event.target as Node)) { 
            setIsOpenNaturepieces(false)
            setSearchNaturepiece('')
          }
        };
  
        if (isOpenNaturepieces) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenNaturepieces]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownSituationmatrimonialeRef.current && !dropdownSituationmatrimonialeRef.current.contains(event.target as Node)) { 
            setIsOpenSituationmatrimoniales(false)
            setSearchSituationmatrimoniale('')
          }
        };
  
        if (isOpenSituationmatrimoniales) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenSituationmatrimoniales]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownTyperecrutementRef.current && !dropdownTyperecrutementRef.current.contains(event.target as Node)) { 
            setIsOpenTyperecrutements(false)
            setSearchTyperecrutement('')
          }
        };
  
        if (isOpenTyperecrutements) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenTyperecrutements]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownEmploiRef.current && !dropdownEmploiRef.current.contains(event.target as Node)) { 
            setIsOpenEmplois(false)
            setSearchEmploi('')
          }
        };
  
        if (isOpenEmplois) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenEmplois]);
      
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownPaysobtentiondiplomeRef.current && !dropdownPaysobtentiondiplomeRef.current.contains(event.target as Node)) { 
            setIsOpenPaysobtentiondiplomes(false)
            setSearchPaysobtentiondiplome('')
          }
        };
  
        if (isOpenPaysobtentiondiplomes) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenPaysobtentiondiplomes]);
      
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownHandicapRef.current && !dropdownHandicapRef.current.contains(event.target as Node)) { 
            setIsOpenHandicaps(false)
            setSearchHandicap('')
          }
        };
  
        if (isOpenHandicaps) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenHandicaps]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownTypeconcoursRef.current && !dropdownTypeconcoursRef.current.contains(event.target as Node)) { 
            setIsOpenTypeconcours(false)
            setSearchTypeconcours('')
          }
        };
  
        if (isOpenTypeconcours) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenTypeconcours]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownDomainereesaoRef.current && !dropdownDomainereesaoRef.current.contains(event.target as Node)) { 
            setIsOpenDomainereesaos(false)
            setSearchDomainereesao('')
          }
        };
  
        if (isOpenDomainereesaos) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenDomainereesaos]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownDisciplineRef.current && !dropdownDisciplineRef.current.contains(event.target as Node)) { 
            setIsOpenDisciplines(false)
            setSearchDiscipline('')
          }
        };
  
        if (isOpenDisciplines) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenDisciplines]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownSpecialiteRef.current && !dropdownSpecialiteRef.current.contains(event.target as Node)) { 
            setIsOpenSpecialites(false)
            setSearchSpecialite('')
          }
        };
  
        if (isOpenSpecialites) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenSpecialites]);
      
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownNationaliteRef.current && !dropdownNationaliteRef.current.contains(event.target as Node)) { 
            setIsOpenNationalites(false)
            setSearchNationalite('')
          }
        };
  
        if (isOpenNationalites) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenNationalites]);
  
      React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownTypediplomeRef.current && !dropdownTypediplomeRef.current.contains(event.target as Node)) { 
            setIsOpenTypediplomes(false)
            setSearchTypediplome('')
          }
        };
  
        if (isOpenTypediplomes) {
          document.addEventListener('mousedown', handleClickOutside);
        }
  
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [isOpenTypediplomes]);
  
  
      const [showPassword, setShowPassword] = useState(false);
      const [showConfirmpassword, setShowConfirmpassword] = useState(false);
      const [imageInfo, setImageInfo] = useState<ImageInfo | null>(null);
  
      const [formData, setFormData] = useState<ModifyFormData>({
          id:'',
          nom: '',
          prenoms: '',
          email: '',
          role: '',
          sexe: '',
          paysresidence: '',
          lieuresidence:'',
          datenaissance:'',
          lieunaissance:'',
          nationalite:'',
          naturepieceidentite:'',
          numeropiece:'',
          situationmatrimoniale:'',
          typerecrutement:'',
          emploi:'',
          grade:'',
          fonction:'',
          datenomination:'',
          matricule:'',
          ministereinstitutiondorigine:'',
          diplome:'',
          dateobtentiondiplome:'',
          paysobtentiondiplome: '',
          themesoutenance:'',
          ecoledelivrediplome:'',
          nombrepublication:'',
          affirmationhandicap:'',
          handicap:'',
          affirmationpostulationprecedente:'',
          affirmationcandidaturevalidee:'',
          numeroinscriptionsessionprecedente:'',
          telephone: '',
          typeconcours:'',
          domainereesao:'',
          discipline:'',
          specialite:'',
      });
                       
      const { data, setData, post, errors, processing , reset } = useForm<{
          id:string,
          nom: string,
          prenoms: string,
          email: string,
          role:string,
          sexe: string,
          paysresidence: string,
          fonction:string,
          lieuresidence:string,
          datenaissance:string,
          lieunaissance:string,
          nationalite:string,
          naturepieceidentite:string,
          numeropiece:string,
          situationmatrimoniale:string,
          typerecrutement:string,
          emploi:string,
          grade:string,
          datenomination:string,
          matricule:string,
          ministereinstitutiondorigine:string,
          diplome:string,
          dateobtentiondiplome:string,
          paysobtentiondiplome: string;
          themesoutenance:string;
          ecoledelivrediplome:string;
          nombrepublication:string,
          affirmationhandicap:string,
          handicap:string;
          affirmationpostulationprecedente:string;
          affirmationcandidaturevalidee:string;
          numeroinscriptionsessionprecedente:string;
          password: string,
          confirmpassword: string,
          telephone:string,
          concoursencharge:string[],
          typeconcours:string,
          domainereesao:string,
          discipline:string,
          specialite:string,
          typediplome:string,
          conditionslues:string,
          image: File | null;
      }>({
          id:'',
          nom: '',
          prenoms: '',
          email: '',
          role: '',
          sexe: '',
          paysresidence: '',
          fonction: '',
          lieuresidence:'',
          datenaissance:'',
          lieunaissance:'',
          nationalite: '',
          naturepieceidentite: '',
          numeropiece: '',
          situationmatrimoniale: '',
          typerecrutement:'',
          emploi:'',
          grade:'',
          datenomination:'',
          matricule:'',
          ministereinstitutiondorigine:'',
          paysobtentiondiplome: '',
          diplome:'',
          dateobtentiondiplome:'',
          themesoutenance:'',
          ecoledelivrediplome:'',
          nombrepublication:'',
          affirmationhandicap:'',
          handicap:'',
          affirmationpostulationprecedente:'',
          affirmationcandidaturevalidee:'',
          numeroinscriptionsessionprecedente:'',
          password: '',
          confirmpassword: '',
          telephone:'',
          concoursencharge:[],
          typeconcours:'',
          domainereesao:'',
          discipline:'',
          specialite:'',
          typediplome:'',
          conditionslues:'',
          image:null
      });
  
      React.useEffect(() => {
        if (errors?.email) {
          notify_message(errors?.email?errors?.email:"")
          const newErrors: FormErrors = {};
          newErrors.email = errors?.email;
        }
      }, [errors]);
  
      const statutOptions = [
        { value: "MASCULIN", label: 'MASCULIN' },
        { value: "FEMININ" , label: 'FEMININ' }
      ];
  
      const affirmationhandicapOptions = [
        { value: "OUI", label: 'OUI' },
        { value: "NON" , label: 'NON' }
      ];
  
      const affirmationpostulationprecedenteOptions = [
        { value: "OUI", label: 'OUI' },
        { value: "NON" , label: 'NON' }
      ];
  
      const affirmationcandidaturevalideeOptions = [
        { value: "OUI", label: 'OUI' },
        { value: "NON" , label: 'NON' }
      ];
                    
      const handleNomChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('nom',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleConditionsconcoursChange=(e:any)=>{
        if(e.target.checked){
          setData('conditionslues',e.target.value);
          setIsConditionsconcoursChecked(true)
        }else{
          setIsConditionsconcoursChecked(false)
          setData('conditionslues',"");
        }
      }
  
      const handlePrenomsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('prenoms',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          errors.email=""
          setData('email',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };    

      const handleTelephoneChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('telephone',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleSexeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('sexe',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleLieuresidenceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('lieuresidence',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleDatenaissanceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('datenaissance',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleLieunaissanceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('lieunaissance',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleNumeropieceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('numeropiece',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleDatenominationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('datenomination',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
      
      const handleMatriculeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('matricule',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
      const handleMinistereinstitutiondorigineChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('ministereinstitutiondorigine',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
     
      const handleDiplomeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('diplome',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
      const handleGradeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('grade',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
      const handleAffirmationpostulationprecedenteChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('affirmationpostulationprecedente',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleAffirmationcandidaturevalideeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          
          if (value=="NON") {
            setIs_matriculeinscription_nontrouve(false)
            setIs_matriculeinscription_trouve(false)
            setIs_affirmation_candidature_validee(false)
            setErrors_(prev => ({
              ...prev,
              ['numeroinscriptionsessionprecedente']: undefined
            }));
          }else{
            setIs_affirmation_candidature_validee(true)
          }
  
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('affirmationcandidaturevalidee',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
   
      const handleDateobtentiondiplomeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('dateobtentiondiplome',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleEcoledelivrediplomeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('ecoledelivrediplome',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleThemesoutenanceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('themesoutenance',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
  
      const handleNombrepublicationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('nombrepublication',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
      };
     
      const handleAffirmationhandicapChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          if (value=="NON") {
            handleClearHandicap()
          }
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('affirmationhandicap',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
          
      };

    const verifierNumeroinscription=(numero:string)=>{
      setRecherche_matricule(true)
      const candidatsessionprecedente_ensemble_trouve = candidatsessionprecedentes.filter(candidat =>{
        return candidat.matricule.includes(numero) 
      })
      const candidatsessionprecedente_trouve = candidatsessionprecedentes.filter(candidat =>{
        if (candidat.matricule===numero) {
          setCandidat_session_precedente_trouve(candidat)
          return candidat;
        }  
      })
          
      if(candidatsessionprecedente_ensemble_trouve.length>0){
        setIs_matriculeinscription_nontrouve(false)
       
      }else{
        setIs_matriculeinscription_nontrouve(true)
      }
      if(candidatsessionprecedente_trouve.length>0){
        setIs_matriculeinscription_trouve(true)

        setErrors_(prev => ({
          ...prev,
          ['numeroinscriptionsessionprecedente']: undefined
        }));

      }else{
        setIs_matriculeinscription_trouve(false)
      }

    }
  
    const handleNumeroinscriptionsessionprecedenteChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          
          setData('numeroinscriptionsessionprecedente',e.target.value)
  
          if(e.target.value){
            verifierNumeroinscription(e.target.value)
          }
          
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
    };
  
      const handleTypediplomeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
         
          setFormData(prev => ({
              ...prev,
              [name]: value
          }));
          setData('typediplome',e.target.value)
          // Clear error when user starts typing
          if (errors_[name as keyof ModifyFormData]) {
              setErrors_(prev => ({
                  ...prev,
                  [name]: undefined
              }));
          }
          
      };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
        
    if(is_affirmation_candidature_validee && !is_matriculeinscription_trouve){
      setIs_matriculeinscription_nontrouve(true)
      newErrors.numeroinscriptionsessionprecedente=" Numéro d’inscription de la session précédente est requis "
    }
  
    setErrors_(newErrors);
    return Object.keys(newErrors).length === 0;
  
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    
    if (!validateForm()){
      notify_message("Erreur sur des informations , veuillez corriger et ressayer.")
      return;
    }

    setIsLoading(true);
    post(route('modifiermesinformations'));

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
                  
                <div className='px-0 bg-white shadow-lg'>
                  
                  
                  <div className=' flex flex-row items-center justify-center mt-0 mb-4 '>

                    <form onSubmit={handleSubmit} className=" mt-8 mb-8 bg-white mx-4 lg:mx-0 ">
                            <div><Toaster position="top-center" reverseOrder={false} /></div>                
                            <div className=" mx-8 border-b border-b-gray-300 ">
                    
                              <div className=' py-4 border-b-2 border-b-gray-200 text-[14px] text-gray-700 font-bold font-arial '>
                                <p className=' mb-2 font-arial font-extrabold text-gray-600 '>INFORMATIONS GENERALES</p>
                                <div className=' flex flex-row items-center justify-between '>
                                  <a onClick={retourner} className=' hover:cursor-pointer text-red-500 font-bold font-arial mt-3 flex flex-row items-center justify-start text-[10px] '> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={20} className=' -ml-2.5 ' /><ChevronsLeft size={20} className=' -ml-2 '/></span> Retour</a>
                                  <div className=' text-red-500 text-[10px] '> ( * ) Champ obligatoire</div>
                                </div>            
                              </div>
                    
                                                <div className=' '>
                    
                                                  {
                                                    ( errors_.confirmpassword || errors_.numeroinscriptionsessionprecedente ) && 
                                                    <div className="p-4 mb-4 mt-4 text-sm text-red-800 rounded-lg bg-red-50 flex flex-row items-center justify-start gap-4"  role="alert">
                                                        <div><TriangleAlert size={20} /> </div>
                                                        <div>
                                                          {
                                                            errors_.confirmpassword && 
                                                            <div className="font-medium text-sm ">{errors_.confirmpassword}</div> 
                                                          }
                                                          {
                                                            errors_.numeroinscriptionsessionprecedente && 
                                                            <div className="font-medium text-sm ">{errors_.numeroinscriptionsessionprecedente}</div> 
                                                          }
                                                          
                                                        </div>  
                                                    </div>
                                                  }
                    
                                                  {
                                                  (errors.email) &&
                                                      <div className="p-4 mb-4 mt-4 text-sm text-red-800 font-bold rounded-lg bg-red-50 flex flex-row items-center justify-start" role="alert">
                                                          <span className="font-normal text-lg me-2"><TriangleAlert/> </span> {errors.email}
                                                      </div>
                                                  }
                                                  
                                                  <div className=' grid grid-cols-1 md:grid-cols-3 py-4 '>
                                                   <div className=''>
                                                     <label className=" inline-flex items-baseline flex-row gap-2 ">
                                                       <input
                                                         type="checkbox"
                                                         required={true}
                                                         checked={isConditionsconcoursChecked}
                                                         onChange={handleConditionsconcoursChange}
                                                         className="h-3 w-3 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-2"
                                                       />
                                                       <span className=" text-sm text-gray-600 p-0 m-0 font-medium ">
                                                         COCHER POUR CONFIRMER D'AVOIR LU LES CONDITIONS DE CANDIDATURE ET PIECES A FOURNIR <span className=' text-red-500 '>*</span>
                                                       </span>
                                                     </label>
                                                   </div>
                                                   
                                                    <div className=' col-span-2 '> 
                                                      <div className='flex flex-row items-center justify-start gap-3 mt-1 text-red-600 text-sm font-bold '>
                                                        {
                                                          ( concourslance.assistant_condition_candidature && concourslance.assistant_piece_fournir ) && 
                                                            <div className=' flex flex-col md:flex-row gap-2 md:gap-0 ' >
                                                              <div className=' flex flex-row items-center ' >
                                                                <div className=' flex flex-row items-center justify-start gap-1 mr-2 '> <span className=' text-sm '> <BiSolidFilePdf size={20} /> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_condition_candidature.url}`} target='_blank' className=' hover:underline ' > CONDITIONS ASSISTANTS </a> </div>
                                                                <div> | </div>
                                                              </div>
                                                              <div className=' flex flex-row items-center justify-start gap-1 ml-0 md:ml-2 '> <span className=' text-sm '> <BiSolidFilePdf size={20} /> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_piece_fournir.url}`} target='_blank' className=' hover:underline ' > PIECES A FOURNIR ASSISTANTS </a> </div> 
                                                            </div>
                                                        }
                                                      </div>
                                                      <div className='flex flex-row items-center justify-start gap-3 mt-1 text-red-600 text-sm font-bold '>
                                                        {
                                                          ( concourslance.attache_recherche_condition_candidature && concourslance.attache_recherche_piece_fournir ) && 
                                                            <div className=' flex flex-col md:flex-row gap-2 md:gap-0 ' >
                                                              <div className=' flex flex-row items-center ' >
                                                                <div className=' flex flex-row items-center justify-start gap-1 mr-2 '> <span className=' text-sm '> <BiSolidFilePdf size={20} /> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.attache_recherche_condition_candidature.url}`} target='_blank' className=' hover:underline ' > CONDITIONS ATTACHE DE RECHERCHE </a> </div>
                                                                <div> | </div>
                                                              </div>
                                                              <div className=' flex flex-row items-center justify-start gap-1 ml-0 md:ml-2 '> <span className=' text-sm '> <BiSolidFilePdf size={20} /> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.attache_recherche_piece_fournir.url}`} target='_blank' className=' hover:underline ' > PIECES A FOURNIR ATTACHE DE RECHERCHE </a> </div> 
                                                            </div>
                                                        }
                                                      </div>
                                                      <div className='flex flex-row items-center justify-start gap-3 mt-1 text-red-600 text-sm font-bold '>
                                                        {
                                                          ( concourslance.assistant_chef_clinique_condition_candidature && concourslance.assistant_chef_clinique_piece_fournir ) && 
                                                            <div className=' flex flex-col md:flex-row gap-2 md:gap-0 '>
                                                              <div className=' flex flex-row items-center '>
                                                                <div className=' flex flex-row items-center justify-start gap-1 mr-2 '> <span className=' text-sm '> <BiSolidFilePdf size={20} /> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_chef_clinique_condition_candidature.url}`} target='_blank' className=' hover:underline ' > CONDITIONS ASSISTANT CHEF CLINIQUE </a> </div>
                                                                <div> | </div>
                                                              </div>                     
                                                              <div className=' flex flex-row items-center justify-start gap-1 ml-0 md:ml-2 '> <span className=' text-sm '> <BiSolidFilePdf size={20} /> </span> <a href={`/recrutementsuperieur/documents-du-concours/${concourslance.assistant_chef_clinique_piece_fournir.url}`} target='_blank' className=' hover:underline ' > PIECES A FOURNIR ASSISTANT CHEF CLINIQUE </a> </div> 
                                                            </div>
                                                        }
                                                      </div>
                                                    </div>
                                                     
                                                  </div>
                                             
                                                </div>
                                             </div>
                                       
                                              <div className=' px-8 pb-8 pt-6'>
                    
                                                 <div className=' grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 py-1 '>
                                                   <div>
                                                     <label className=' text-sm font-semibold text-gray-700 '>Nom <span className=' text-red-500 '>*</span></label>
                                                     <TextInput
                                                       id="nom"
                                                       type="text"
                                                       name="nom"
                                                       value={formData.nom}
                                                       className={` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start ${formData.nom?' bg-blue-50 ':''} col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 `}
                                                       placeholder='Entrer votre nom'
                                                       autoComplete='off'
                                                       maxLength={255}
                                                       onChange={handleNomChange}
                                                       required={true}
                                                     />
                                                   </div>
                                                   <div>
                                                     <label className=' text-sm font-semibold text-gray-700 '>Prénoms <span className=' text-red-500 '>*</span> </label>
                                                     <TextInput
                                                       id="prenoms"
                                                       type="text"
                                                       name="prenoms"
                                                       maxLength={255}
                                                       value={formData.prenoms}
                                                       className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.nom?' bg-blue-50 ':''} `} 
                                                       placeholder='Entrer vos prénoms'
                                                       autoComplete='off'
                                                       onChange={handlePrenomsChange}
                                                       required={true}
                                                     />
                                                   </div>
                                                 </div>
                                       
                                                 <div className=' grid grid-cols-1 py-4 pb-4 '>
                                                   <div>
                                                     <label className=' text-sm font-semibold text-gray-700 '>Email - utilisez votre email personnel valide <span className=' text-red-500 '>*</span> </label>
                                                     <TextInput
                                                       id="email"
                                                       type="email"
                                                       name="email"
                                                       maxLength={255}
                                                       value={formData.email}
                                                       disabled={true}
                                                       className={` mt-1 file:mt-1 placeholder:text-gray-400 ${formData.email?'bg-blue-50':''}  placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full  
                                                          ${
                                                            errors.email
                                                            ? 'border-red-500 focus:ring-1 ' 
                                                            : 'border-gray-500 focus:ring-1 border-1 focus:ring-blue-300 '
                                                          }
                                                       `}
                                                       placeholder='Entrer votre adresse Email'
                                                       autoComplete='off'
                                                       onChange={handleEmailChange}
                                                       required={true}
                                                     />
                                                     {
                                                      errors.email &&
                                                      <p className="text-xs text-red-500 font-normal mt-1">
                                                        {errors.email}
                                                      </p>
                                                     }
                                                     
                                                   </div>
                                                 </div>
                                       
                                                 <div className=' grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-2 '>
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '>Téléphone <span className=' text-red-500 '>*</span></label>
                                                      <TextInput
                                                        id="telephone"
                                                        type="text"
                                                        name="telephone"
                                                        maxLength={255}
                                                        value={formData.telephone}
                                                        className={` mt-1 ${formData.telephone?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 `} 
                                                        placeholder='Entrer votre téléphone'
                                                        autoComplete='off'
                                                        required={true}
                                                        onChange={handleTelephoneChange}
                                                      />
                                                    </div>
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '>Sexe <span className=' text-red-500 '>*</span> </label>
                                                      <select
                                                        id="sexe"
                                                        value={formData.sexe}
                                                        name='sexe'
                                                        onChange={handleSexeChange}
                                                        required={true}
                                                        className={` mt-1 ${formData.sexe?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}
                                                      >
                                                        <option value={""}> <span className=' text-gray-100 text-sm' > -- Veuillez sélectionner -- </span> </option>
                                                        {statutOptions.map(statut => (
                                                          <option key={statut.value} value={statut.value}>
                                                            {statut.label}
                                                          </option>
                                                        ))}
                                                      </select>
                                                    </div>
                                                    
                                                    <div className=" ">
                                                      <div className="w-full max-full bg-white rounded-xl shadow-sm ">
                                                        
                                                        <label htmlFor='paysresidence' className=' text-sm font-semibold text-gray-700 '> Pays de résidence <span className=' text-red-500 '>*</span> </label> 
                    
                                                        <div className="relative mt-1" ref={dropdownRef} >
                                                                                   
                                                          <input
                                                            type="text"
                                                            id='paysresidence'
                                                            value={selectedPaysresidence?.libelle?selectedPaysresidence.libelle:""}
                                                            onClick={() => setIsOpen(!isOpen)}
                                                            name='paysresidence'
                                                            placeholder="Sélectionnez votre pays de residence"
                                                            autoComplete={'off'}
                                                            required={true}
                                                            className={`w-full ${selectedPaysresidence?.libelle?'bg-blue-50':'bg-white'} ${ isOpen?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                          />
                                                          {selectedPaysresidence && (
                                                              <X
                                                                className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                onClick={(e) => {
                                                                  e.stopPropagation();
                                                                  handleClearPaysresidence();
                                                                }}
                                                              />
                                                          )}
                                                          
                                                          <ChevronDown 
                                                            className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${
                                                              isOpen ? 'rotate-180' : ''
                                                            }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpen && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermPays}
                                                                    onChange={(e) => setSearchTermPays(e.target.value)}
                                                                    placeholder=""
                                                                    className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredCountries.length > 0 ? (
                                                                  filteredCountries.map((country) => (
                                                                    <button
                                                                      key={country.code}
                                                                      type='button'
                                                                      onClick={() => handleSelectPaysresidence(country)}
                                                                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{country.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucun pays trouvé
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                        </div>
                    
                    
                                                      </div>
                                                      
                                                    </div>
                    
                                                   
                                                  </div>
                    
                    
                                                  <div className=' grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 py-1 pt-4 '>
                                                    <div>
                                                        <label htmlFor='lieuresidence' className=' text-sm font-semibold text-gray-700 '> Lieu de résidence <span className=' text-red-500 '>*</span></label>
                                                        <TextInput
                                                          id="lieuresidence"
                                                          type="text"
                                                          name="lieuresidence"
                                                          maxLength={255}
                                                          value={formData.lieuresidence}
                                                          className= {` mt-1 ${formData.lieuresidence?'bg-blue-50':''} placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border-1 focus:border-blue-100 focus:ring-1 focus:ring-blue-300  `}
                                                          placeholder='Entrer votre lieu derésidence'
                                                          autoComplete='off'
                                                          onChange={handleLieuresidenceChange}
                                                          required={true}
                                                        />
                                                    </div>
                                                   <div>
                                                      <label htmlFor='datenaissance' className=' text-sm font-semibold text-gray-700 '> Date de naissance <span className=' text-red-500 '>*</span> </label>
                                                      <TextInput
                                                          id="datenaissance"
                                                          type="date"
                                                          name="datenaissance"
                                                          value={formData.datenaissance}
                                                          className={` mt-1 ${formData.datenaissance?'bg-blue-50':''} placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border-1 focus:border-blue-100 focus:ring-1 focus:ring-blue-300  `}
                                                          placeholder='Entrer votre date de naissance'
                                                          autoComplete='off'
                                                          required={true}
                                                          onChange={handleDatenaissanceChange}
                                                        />
                                                    </div>
                                                    <div> 
                                                      <label htmlFor='lieunaissance' className=' text-sm font-semibold text-gray-700 '> Lieu de naissance <span className=' text-red-500 '>*</span> </label>
                                                      <TextInput
                                                        id="lieunaissance"
                                                        type="text"
                                                        name="lieunaissance"
                                                        maxLength={255}
                                                        value={formData.lieunaissance}
                                                        className= {` mt-1 ${formData.lieunaissance?'bg-blue-50':''} placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-400 block w-full outline-none focus:outline-none focus:border-1 focus:border-blue-400 focus:ring-1 focus:ring-blue-300  `} 
                                                        placeholder='Entrer votre lieu de naissance'
                                                        autoComplete='off'
                                                        required={true}
                                                        onChange={handleLieunaissanceChange}
                                                      />
                                                    </div>
                                                 </div>
                                                  
                                                  <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 gap-md-5 lg:gap-8 py-1 pt-4 '>
                                                   <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Nationalité <span className=' text-red-500 '>*</span></label>
                                                      <div className="relative mt-1" ref={dropdownNationaliteRef} >
                                                                                   
                                                          <input
                                                            type="text"
                                                            value={selectedNationalite?.libelle?selectedNationalite.libelle:""}
                                                            onClick={() => setIsOpenNationalites(!isOpen)}
                                                            placeholder="Sélectionnez une nationalité"
                                                            required={true}
                                                            className={`w-full ${selectedNationalite?.libelle?'bg-blue-50':'bg-white'} ${ isOpenNationalites?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                          />
                                                          {selectedNationalite && (
                                                              <X
                                                                className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                onClick={(e) => {
                                                                  e.stopPropagation();
                                                                  handleClearNationalite();
                                                                }}
                                                              />
                                                          )}
                                                          
                                                          <ChevronDown
                                                            className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${
                                                              isOpenNationalites ? 'rotate-180' : ''
                                                            }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpenNationalites && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermNationalite}
                                                                    onChange={(e) => setSearchTermNationalite(e.target.value)}
                                                                    placeholder=""
                                                                    className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des nationalites */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredNationalite.length > 0 ? (
                                                                  filteredNationalite.map((natioonalite) => (
                                                                    <button
                                                                      key={natioonalite.code}
                                                                      onClick={() => handleSelectNationalite(natioonalite)}
                                                                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{natioonalite.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucune nationalité trouvée
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                        </div>
                    
                                                   </div>
                    
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Nature de la pièce d'identité <span className=' text-red-500 '>*</span> </label>
                                                      <div className="relative mt-1" ref={dropdownNaturepieceRef} >
                                                          
                                                          {/* Bouton principal */}
                                                          <input
                                                              type="text"
                                                              value={selectedNaturepiece?.libelle?selectedNaturepiece.libelle:""}
                                                              onClick={() => setIsOpenNaturepieces(!isOpen)}
                                                              placeholder="Sélectionnez une nature de pièce"    
                                                              required={true}
                                                              className={`w-full ${selectedNaturepiece?.libelle?'bg-blue-50':'bg-white'} ${ isOpenNaturepieces?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                          />
                                                          {selectedNaturepiece && (
                                                            <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleClearNaturepiece();
                                                              }}
                                                            />
                                                          )}
                                                                                                
                                                          <ChevronDown 
                                                              className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenNaturepieces ? 'rotate-180' : '' }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpenNaturepieces && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermNaturepiece}
                                                                    onChange={(e) => setSearchTermNaturepiece(e.target.value)}
                                                                    placeholder=""
                                                                    className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredNaturepiece.length > 0 ? (
                                                                  filteredNaturepiece.map((nature) => (
                                                                    <button
                                                                      key={nature.code}
                                                                      onClick={() => handleSelectNaturepiece(nature)}
                                                                      className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{nature.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucune pièce trouvée 
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                        </div>
                                                   </div>
                    
                                                   <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Numéro de la Pièce <span className=' text-red-500 '>*</span> </label>
                                                      <TextInput
                                                          id="numeropiece"
                                                          type="text"
                                                          name="numeropiece"
                                                          value={formData.numeropiece}
                                                          className={` mt-1 ${formData.numeropiece?'bg-blue-50':''} placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border-1 focus:border-blue-400 focus:ring-1 focus:ring-blue-300 `}  
                                                          placeholder='Entrer votre numéro de la pièce'
                                                          autoComplete='off'
                                                          required={true}
                                                          onChange={handleNumeropieceChange}
                                                        />
                                                   </div>
                                                   <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Situation Matrimoniale <span className=' text-red-500 '>*</span> </label>
                                                      <div className="relative mt-1" ref={dropdownSituationmatrimonialeRef} >
                                                          {/* Input principal */}
                                                          <input
                                                              type="text"
                                                              value={selectedSituationmatrimoniale?.libelle?selectedSituationmatrimoniale.libelle:""}
                                                              onClick={() => setIsOpenSituationmatrimoniales(!isOpen)}
                                                              placeholder="Sélectionnez une situation"    
                                                              required={true}
                                                              className={`w-full ${selectedSituationmatrimoniale?.libelle?'bg-blue-50':'bg-white'} ${ isOpenSituationmatrimoniales?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                          />
                                                              {selectedSituationmatrimoniale && (
                                                                  <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                      onClick={(e) => {
                                                                          e.stopPropagation();
                                                                          handleClearSituationmatrimoniale();
                                                                      }}
                                                                  />
                                                              )}
                                                                                                
                                                          <ChevronDown 
                                                              className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenSituationmatrimoniales ? 'rotate-180' : '' }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpenSituationmatrimoniales && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermSituationmatrimoniale}
                                                                    onChange={(e) => setSearchTermSituationmatrimoniale(e.target.value)}
                                                                    placeholder="Rechercher ..."
                                                                    className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredSituationmatrimoniale.length > 0 ? (
                                                                  filteredSituationmatrimoniale.map((situationmatrimoniale) => (
                                                                    <button
                                                                      key={situationmatrimoniale.code}
                                                                      onClick={() => handleSelectSituationmatrimoniale(situationmatrimoniale)}
                                                                      className="w-full font-medium flex items-center gap-3 px-4 py-2 text-sm hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{situationmatrimoniale.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucune situation matrimoniale trouvée 
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                        </div>
                    
                                                   </div>
                                                 </div>
                    
                                                  <div className=' grid grid-cols-1 py-4 pb-4 '>
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '>Type de recrutement <span className=' text-red-500 '>*</span> </label>
                                                      <div className="relative mt-1" ref={dropdownTyperecrutementRef} >
                                                          {/* Input principal */}
                                                          <input
                                                              type="text"
                                                              value={selectedTyperecutement?.libelle?selectedTyperecutement.libelle:""}
                                                              onClick={() => setIsOpenTyperecrutements(!isOpen)}
                                                              placeholder="Sélectionnez un type de concours"    
                                                              required={true}
                                                              className={`w-full ${selectedTyperecutement?.libelle?'bg-blue-50':'bg-white'} ${ isOpenTyperecrutements?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                          />
                                                          {selectedTyperecutement && (
                                                            <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleClearTyperecrutement();
                                                              }}
                                                            />
                                                          )}                               
                                                          <ChevronDown 
                                                              className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpenTyperecrutements && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermTyperecrutement}
                                                                    onChange={(e) => setSearchTermTyperecrutement(e.target.value)}
                                                                    placeholder=""
                                                                    className="w-full text-sm text-gray-800 pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredTyperecrutement.length > 0 ? (
                                                                  filteredTyperecrutement.map((typerecrutement) => (
                                                                    <button
                                                                      key={typerecrutement.code}
                                                                      onClick={() => handleSelectTyperecrutement(typerecrutement)}
                                                                      className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{typerecrutement.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucun type de recrutement trouvé
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                        </div>
                    
                                                    </div>
                                                  </div>
                                                
                                                  {
                                                    selectedTyperecutement?.code=="GC" && 
                                                    <>
                                                      <div className=' grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 py-1 pt-1 '>
                                                        
                                                        <div>
                                                            <label className=' text-sm font-semibold text-gray-700 '> Emploi <span className=' text-red-500 '>*</span></label>
                                                            <div className="relative mt-1" ref={dropdownEmploiRef} >
                                                              {/* Bouton principal */}
                                                              <input
                                                                type="text"
                                                                value={selectedEmploi?.libelle?selectedEmploi.libelle:""}
                                                                onClick={() => setIsOpenEmplois(!isOpenEmplois)}
                                                                placeholder="Sélectionnez un emploi"    
                                                                required={true}
                                                                className={`w-full ${selectedEmploi?.libelle?'bg-blue-50':'bg-white'} ${ isOpenEmplois?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                    
                                                              />
                                                              {selectedEmploi && (
                                                                  <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                      onClick={(e) => {
                                                                          e.stopPropagation();
                                                                          handleClearEmploi();
                                                                      }}
                                                                  />
                                                              )}
                                                                                                
                                                              <ChevronDown 
                                                                  className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                              />
                    
                                                              {/* Dropdown */}
                                                              {isOpenEmplois && (
                                                                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                                  {/* Champ de recherche */}
                                                                  <div className="px-3 py-1 border-b border-gray-200">
                                                                    <div className="relative">
                                                                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                      <input
                                                                        type="text"
                                                                        value={searchTermEmploi}
                                                                        onChange={(e) => setSearchTermEmploi(e.target.value)}
                                                                        placeholder=""
                                                                        className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                        autoFocus
                                                                        autoComplete='off'
                                                                      />
                                                                    </div>
                                                                  </div>
                    
                                                                  {/* Liste des emplois */}
                                                                  <div className="max-h-64 overflow-y-auto">
                                                                    {filteredEmploi.length > 0 ? (
                                                                      filteredEmploi.map((emploi) => (
                                                                        <button
                                                                          key={emploi.code}
                                                                          onClick={() => handleSelectEmploi(emploi)}
                                                                          className="w-full flex items-center text-gray-800 font-medium gap-3 px-4 py-2 text-sm hover:bg-blue-50 transition-colors text-left"
                                                                        >
                                                                          <span className="text-gray-800">{emploi.libelle}</span>
                                                                        </button>
                                                                      ))
                                                                    ) : (
                                                                      <div className="px-4 py-8 text-center text-gray-500">
                                                                        Aucun emploi trouvé
                                                                      </div>
                                                                    )}
                                                                  </div>
                                                                </div>
                                                              )}
                                                            </div>
                    
                                                        </div>
                                                        <div>
                                                            <label className=' text-sm font-semibold text-gray-700 '> Date d'effet de la nomination dans l'emploi actuel <span className=' text-red-500 '>*</span> </label>
                                                            <TextInput
                                                                id="datenomination"
                                                                type="date"
                                                                name="datenomination"
                                                                required={true}
                                                                value={formData.datenomination}
                                                                className={` mt-1 ${formData.datenomination?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}
                                                                placeholder="Entrer votre Date d'effet de la nomination dans l'emploi actuel"
                                                                autoComplete='off'
                                                                onChange={handleDatenominationChange}
                                                              />
                                                        </div>
                                                      </div>
                                                      
                                                      <div className=' grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 py-1 pt-4 '>
                                                        <div>
                                                            <label className=' text-sm font-semibold text-gray-700 '> Matricule <span className=' text-red-500 '>*</span></label>
                                                            <TextInput
                                                              id="matricule"
                                                              type="text"
                                                              name="matricule"
                                                              required={true}
                                                              value={formData.matricule}
                                                              className={` mt-1 ${formData.matricule?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}
                                                              placeholder='Entrer votre matricule'
                                                              autoComplete='off'
                                                              onChange={handleMatriculeChange}
                                                            />
                                                        </div>

                                                        <div>
                                                            <label className=' text-sm font-semibold text-gray-700 '> Grade <span className=' text-red-500 '>*</span></label>
                                                            <div className="relative mt-1" ref={dropdownGradeRef} >
                                                              {/* Bouton principal */}
                                                              <input
                                                                type="text"
                                                                value={selectedGrade?selectedGrade.libelle:""}
                                                                onClick={() => setIsOpenGrades(!isOpenGrades)}
                                                                placeholder="Sélectionnez un grade"    
                                                                required={true}
                                                                className={`w-full ${selectedGrade?.libelle?'bg-blue-50':'bg-white'} ${ isOpenGrades?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                    
                                                              />
                                                              {selectedGrade && (
                                                                  <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                      onClick={(e) => {
                                                                          e.stopPropagation();
                                                                          handleClearGrade();
                                                                      }}
                                                                  />
                                                              )}
                                                                                                
                                                              <ChevronDown 
                                                                  className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                              />
                    
                                                              {/* Dropdown */}
                                                              {isOpenGrades && (
                                                                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                                  {/* Champ de recherche */}
                                                                  <div className="px-3 py-1 border-b border-gray-200">
                                                                    <div className="relative">
                                                                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                      <input
                                                                        type="text"
                                                                        value={searchTermGrade}
                                                                        onChange={(e) => setSearchTermGrade(e.target.value)}
                                                                        placeholder=""
                                                                        className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                        autoFocus
                                                                        autoComplete='off'
                                                                      />
                                                                    </div>
                                                                  </div>
                    
                                                                  {/* Liste des emplois */}
                                                                  <div className="max-h-64 overflow-y-auto">
                                                                    {filteredGrade.length > 0 ? (
                                                                      filteredGrade.map((item) => (
                                                                        <button
                                                                          key={item.code}
                                                                          type='button'
                                                                          onClick={() => handleSelectGrade(item)}
                                                                          className="w-full flex items-center text-gray-800 font-medium gap-3 px-4 py-2 text-sm hover:bg-blue-50 transition-colors text-left"
                                                                        >
                                                                          <span className="text-gray-800">{item.libelle}</span>
                                                                        </button>
                                                                      ))
                                                                    ) : (
                                                                      <div className="px-4 py-4 text-center text-gray-500">
                                                                        Aucun emploi trouvé
                                                                      </div>
                                                                    )}
                                                                  </div>
                                                                </div>
                                                              )}
                                                            </div>
                    
                                                        </div>

                                                        <div>
                                                            <label className=' text-sm font-semibold text-gray-700 '> Ministère ou Instutition d'origine <span className=' text-red-500 '>*</span> </label>
                                                            <TextInput
                                                                id="ministereinstitutiondorigine"
                                                                type="text"
                                                                name="ministereinstitutiondorigine"
                                                                required={true}
                                                                value={formData.ministereinstitutiondorigine} 
                                                                className={` mt-1 ${formData.ministereinstitutiondorigine?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}
                                                                placeholder="Entrer votre Ministère ou Instutition d'origine"
                                                                autoComplete='off'
                                                                onChange={handleMinistereinstitutiondorigineChange}
                                                              />
                                                        </div>
                                                      </div>
                    
                                                    </>
                                                  }
                    
                                                  <div className=' grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-1 pt-4 '>
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Diplôme <span className=' text-red-500 '>*</span></label>
                                                      <div className="relative mt-1" ref={dropdownTypediplomeRef} >
                                                          {/* Input principal */}
                                                          <input
                                                              type="text"
                                                              value={selectedTypediplome?.libelle?selectedTypediplome.libelle:""}
                                                              onClick={() => setIsOpenTypediplomes(!isOpenTypediplomes)}
                                                              placeholder="Sélectionnez un diplôme"    
                                                              required={true}
                                                              className={`w-full uppercase ${selectedTypediplome?.libelle?'bg-blue-50':'bg-white'} ${ isOpenTypediplomes?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                          />
                                                          {selectedTypediplome && (
                                                            <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleClearTypediplome();
                                                              }}
                                                            />
                                                          )}                               
                                                          <ChevronDown 
                                                              className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenTypediplomes ? 'rotate-180' : '' }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpenTypediplomes && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermTypediplome}
                                                                    onChange={(e) => setSearchTermTypediplome(e.target.value)}
                                                                    placeholder=""
                                                                    className="w-full text-sm text-gray-800 pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredTypediplome.length > 0 ? (
                                                                  filteredTypediplome.map((Typediplome) => (
                                                                    <button
                                                                      key={Typediplome.code}
                                                                      onClick={() => handleSelectTypediplome(Typediplome)}
                                                                      className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800 uppercase">{Typediplome.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucun type de diplôme trouvé
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                      </div>
                    
                                                    </div>
                                                    <div>
                                                        <label className=' text-sm font-semibold text-gray-700 '> Date d'obtention du diplôme <span className=' text-red-500 '>*</span> </label>
                                                        <TextInput
                                                            id="dateobtentiondiplome"
                                                            type="date"
                                                            name="dateobtentiondiplome"
                                                            required={true}
                                                            value={formData.dateobtentiondiplome}
                                                            className={` mt-1 ${formData.dateobtentiondiplome?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}  
                                                            placeholder='Entrer date obtention du diplome'
                                                            autoComplete='off'
                                                            onChange={handleDateobtentiondiplomeChange}
                                                          />
                                                    </div>
                                                    <div>
                                                      
                                                      <label className=' text-sm font-semibold text-gray-700 '> Pays d'obtention du diplôme <span className=' text-red-500 '>*</span> </label>
                                                      <div className="relative mt-1" ref={dropdownPaysobtentiondiplomeRef} >
                                                          {/* Bouton principal */}
                                                          <input
                                                              type="text"
                                                              value={selectedPaysobtentiondiplome?.libelle?selectedPaysobtentiondiplome.libelle:""}
                                                              onClick={() => setIsOpenPaysobtentiondiplomes(!isOpen)}
                                                              placeholder="Sélectionnez un pays"    
                                                              required={true}
                                                              className={`w-full ${selectedPaysobtentiondiplome?.libelle?'bg-blue-50':'bg-white'} ${ isOpenPaysobtentiondiplomes?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                    
                                                          />
                                                              {selectedPaysobtentiondiplome && (
                                                                  <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                      onClick={(e) => {
                                                                          e.stopPropagation();
                                                                          handleClearPaysobtentiondiplome();
                                                                      }}
                                                                  />
                                                              )}
                                                                                                
                                                          <ChevronDown 
                                                              className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                          />
                    
                                                          {/* Dropdown */}
                                                          {isOpenPaysobtentiondiplomes && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermPaysobtentiondiplome}
                                                                    onChange={(e) => setSearchTermPaysobtentiondiplome(e.target.value)}
                                                                    placeholder=" "
                                                                    className="w-full pl-10 pr-4 py-1 text-sm text-gray-800 font-medium border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredPaysobtention.length > 0 ? (
                                                                  filteredPaysobtention.map((country) => (
                                                                    <button
                                                                      key={country.code}
                                                                      onClick={() => handleSelectPaysobtentiondiplome(country)}
                                                                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{country.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucun pays trouvé
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                      </div>
                    
                                                    </div>
                                                  </div>
                    
                                                  <div className=' grid grid-cols-1 py-4 pb-4 '>
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Thème de Soutenance <span className=' text-red-500 '>*</span> </label>
                                                      <TextInput
                                                        id="themesoutenance"
                                                        type="text"
                                                        name="themesoutenance"
                                                        required={true}
                                                        value={formData.themesoutenance}
                                                        className={` mt-1 ${formData.themesoutenance?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                        placeholder='Entrer votre thème de soutenance'
                                                        autoComplete='off'
                                                        onChange={handleThemesoutenanceChange}
                                                      />
                                                    </div>
                                                  </div>
                    
                                                  <div className=' grid grid-cols-1 pb-4  '>
                                                    <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Ecole ou Université ayant Délivré Le Diplôme <span className=' text-red-500 '>*</span> </label>
                                                      <TextInput
                                                        id="ecoledelivrediplome"
                                                        type="text"
                                                        name="ecoledelivrediplome"
                                                        value={formData.ecoledelivrediplome}
                                                        required={true}
                                                        placeholder='Entrer votre ecole ou université ayant délivré le diplôme '
                                                        autoComplete='off'
                                                        onChange={handleEcoledelivrediplomeChange}
                                                        className={` mt-1 ${formData.ecoledelivrediplome?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                       
                                                      />
                                                    </div>
                                                  </div>
                    
                                                  <div className=' grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-1 pt-2 '>
                                                    <div>
                                                        <label className=' text-sm font-semibold text-gray-700 '> Nombre de Publications <span className=' text-red-500 '>*</span></label>
                                                        <TextInput
                                                          id="nombrepublication"
                                                          type="text"
                                                          name="nombrepublication"
                                                          value={formData.nombrepublication}
                                                          required={true}
                                                          placeholder='Entrer le nombre de publication'
                                                          autoComplete='off'
                                                          onChange={handleNombrepublicationChange}
                                                          className={` mt-1 ${formData.nombrepublication?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                       
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className=' text-sm font-semibold text-gray-700 '> Avez-vous un handicap ? <span className=' text-red-500 '>*</span> </label>
                                                        <select
                                                          id="affirmationhandicap"
                                                          value={formData.affirmationhandicap}
                                                          name='affirmationhandicap'
                                                          onChange={handleAffirmationhandicapChange}
                                                          required={true}
                                                          className={` mt-1 ${formData.affirmationhandicap?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                       
                                                        >
                                                          <option value={""}> <span className=' text-gray-100 text-xs' > -- Veuillez sélectionner -- </span> </option>
                                                          {affirmationhandicapOptions.map(affirmation => (
                                                            <option key={affirmation.value} value={affirmation.value}>
                                                              {affirmation.label}
                                                            </option>
                                                          ))}
                                                        </select>
                                                    </div>
                                                    {
                                                      formData.affirmationhandicap=="OUI" && 
                                                      <div>
                                                      <label className=' text-sm font-semibold text-gray-700 '> Handicap <span className=' text-red-500 '>*</span> </label>
                                                      <div className="relative mt-1" ref={dropdownHandicapRef} >
                                                        {/* Input principal */}
                                                          <input
                                                              type="text"
                                                              value={selectedHandicap?.libelle?selectedHandicap.libelle:""}
                                                              onClick={() => setIsOpenHandicaps(!isOpen)}
                                                              placeholder="Sélectionnez un handicap"    
                                                              required={true}
                                                              className={`w-full ${selectedHandicap?.libelle?'bg-blue-50':'bg-white'} ${ isOpenHandicaps?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                    
                                                          />
                                                              {selectedHandicap && (
                                                                  <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                      onClick={(e) => {
                                                                          e.stopPropagation();
                                                                          handleClearHandicap();
                                                                      }}
                                                                  />
                                                              )}
                                                                                                
                                                          <ChevronDown 
                                                              className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                          />  
                    
                                                          {/* Dropdown */}
                                                          {isOpenHandicaps && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                              {/* Champ de recherche */}
                                                              <div className="px-3 py-1 border-b border-gray-200">
                                                                <div className="relative">
                                                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                  <input
                                                                    type="text"
                                                                    value={searchTermHandicap}
                                                                    onChange={(e) => setSearchTermHandicap(e.target.value)}
                                                                    placeholder=" "
                                                                    className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                    autoFocus
                                                                    autoComplete='off'
                                                                  />
                                                                </div>
                                                              </div>
                    
                                                              {/* Liste des pays */}
                                                              <div className="max-h-64 overflow-y-auto">
                                                                {filteredHandicap.length > 0 ? (
                                                                  filteredHandicap.map((handicap) => (
                                                                    <button
                                                                      key={handicap.code}
                                                                      onClick={() => handleSelectHandicap(handicap)}
                                                                      className="w-full text-sm text-gray-600 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                    >
                                                                      <span className="text-gray-800">{handicap.libelle}</span>
                                                                    </button>
                                                                  ))
                                                                ) : (
                                                                  <div className="px-4 py-8 text-center text-gray-500">
                                                                    Aucun handicap trouvé
                                                                  </div>
                                                                )}
                                                              </div>
                                                            </div>
                                                          )}
                                                      </div>
                    
                                                    </div>
                                                    }
                    
                                                  </div>
                                                    
                                                  { concourslance.typesession.code=="SC" &&  
                                                  <div>
                                                    <div className=' grid grid-cols-1 md:grid-cols-3 md gap-8 py-1 pt-1 '>
                                                      <div>
                                                          <label className=' text-sm font-semibold text-gray-700 '> Avez-vous postulé au recrutement des Assistants de l’Enseignement Supérieur de la session de juillet 2026 ? <span className=' text-red-500 '>*</span></label>
                                                          <select
                                                            id="affirmationpostulationprecedente"
                                                            value={formData.affirmationpostulationprecedente}
                                                            name='affirmationpostulationprecedente'
                                                            onChange={handleAffirmationpostulationprecedenteChange}
                                                            required={true}
                                                            className={` mt-1 ${formData.affirmationpostulationprecedente?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                        
                                                          >
                                                            <option value={""}> <span className=' text-gray-100 text-xs' > -- Veuillez sélectionner -- </span> </option>
                                                            {affirmationpostulationprecedenteOptions.map(affirmation => (
                                                              <option key={affirmation.value} value={affirmation.value}>
                                                                {affirmation.label}
                                                              </option>
                                                            ))}
                                                          </select>
                      
                                                      </div>
                                                      {
                                                        formData.affirmationpostulationprecedente=="OUI" &&
                                                        <>
                                                          <div className=' flex flex-row items-end justify-start '>
                                                            <div className=' w-full '>
                                                              <label className=' text-sm font-semibold text-gray-700 '> Votre candidature a-t-elle été validée ? <span className=' text-red-500 '>*</span></label>
                                                              <select
                                                                id="affirmationcandidaturevalidee"
                                                                value={formData.affirmationcandidaturevalidee}
                                                                name='affirmationcandidaturevalidee'
                                                                onChange={handleAffirmationcandidaturevalideeChange}
                                                                required={true} 
                                                                className={` mt-1 ${formData.affirmationcandidaturevalidee?'bg-blue-50':''} rounded-lg placeholder:text-gray-400 py-2.5 placeholder:text-sm text-sm font-medium border-1 border-gray-500 block w-full outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                        
                                                              >
                                                                <option value={""}> <span className=' text-gray-100 text-xs' > -- Veuillez sélectionner -- </span> </option>
                                                                {affirmationcandidaturevalideeOptions.map(affirmation => (
                                                                  <option key={affirmation.value} value={affirmation.value}>
                                                                    {affirmation.label}
                                                                  </option>
                                                                ))}
                                                              </select>
                                                            </div>
                                                          </div>
                                                          {
                                                            formData.affirmationcandidaturevalidee=="OUI" && 
                                                            <div className=' flex flex-row items-end justify-start '>
                                                              <div className=' w-full '>
                                                                <label className=' text-sm font-semibold text-gray-700 '> Renseignez votre numéro d’inscription de la première session de juillet 2025 <span className=' text-red-500 '>*</span></label>
                                                                <TextInput
                                                                  id="numeroinscriptionsessionprecedente"
                                                                  type="text"
                                                                  name="numeroinscriptionsessionprecedente"
                                                                  value={formData.numeroinscriptionsessionprecedente}
                                                                  className={`mt-1 ${formData.numeroinscriptionsessionprecedente?'bg-blue-50':''} placeholder:text-gray-400 placeholder:text-sm text-sm text-gray-800 font-medium py-2.5 border-1 border-gray-500 block w-full outline-none
                                                                      ${
                                                                        errors_.numeroinscriptionsessionprecedente
                                                                        ? 'border-red-500 focus:ring-1 ' 
                                                                        : 'border-gray-500 focus:ring-3 focus:ring-blue-300 '
                                                                      }
                                                                    `}
                                                                  placeholder="Entrer votre numéro d'inscription"
                                                                  autoComplete='off'
                                                                  required={true}
                                                                  onChange={handleNumeroinscriptionsessionprecedenteChange}
                                                                />
                                                              </div>
                                                            </div>
                                                          }
                                                          
                                                        </>
                                                      }
                                                      
                                                    </div>
                                                    <div className=' grid grid-cols-1 py-1 pt-1 '>
                                                      {
                                                        ( is_matriculeinscription_trouve && recherche_matricule ) && 
                                                        <p className=' text-[16px] font-arial text-red-600 font-bold '>
                                                          Assurez vous de l'exactitude de vos informations. <br/>
                                                          Nom & Prénoms : {candidat_session_precedente_trouve?.nom} {candidat_session_precedente_trouve?.prenoms}, Date de Naissance : { formatFrenchDate(candidat_session_precedente_trouve.datenaissance?candidat_session_precedente_trouve.datenaissance:"") }, Lieu de naissance : {candidat_session_precedente_trouve?.lieunaissance}.<br/>
                                                          Si vos informations sont correctes poursuivez votre modification. Sinon entrez un autre numéro de candidature !!!
                                                        </p>
                                                      }
                                                      {
                                                        is_matriculeinscription_nontrouve && 
                                                        <p className=' text-[16px] font-arial text-red-600 font-bold ' >Votre numéro d’inscription renseigné ne correspond à aucun numéro des candidatures validées de la première session de juillet 2025, Veuillez donc corriger le numéro renseigné ou répondre non à la première question pour poursuivre votre inscription.</p>
                                                      }
                                                      
                                                    </div>
                                                  </div>
                                                }
                                            </div>
                  
                                            {
                                              modifierInformations &&
                                              <div className=' px-8 py-1 '>

                                                <div className=' grid grid-cols-1 pb-0  '>
                                                  <button 
                                                    type="submit" 
                                                    disabled={isLoading}
                                                    className="text-white flex flex-row items-center justify-center uppercase w-full mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-lg text-center py-2 mb-2"
                                                  >
                                                    {isLoading ? (
                                                      <div className=' flex flex-row items-center justify-center gap-4'>
                                                        <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                                        Mettre a jour
                                                      </div>
                                                      
                                                    ) : (
                                                      <>
                                                        Mettre a jour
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

          </div>
        </main>
      </div>
    </div>
  );
}