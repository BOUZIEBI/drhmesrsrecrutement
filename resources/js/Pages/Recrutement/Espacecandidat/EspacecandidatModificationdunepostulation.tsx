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

interface ModificationunepostulationProps {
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
  resultat_modification_postulation:string,
  listepostulations:Postulation[],
  postulationtrouvee:Postulation,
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


interface Postulation{
  id:number,
  ordre:number,
  code:string,
  typeconcours:Typeconcours,
  domainereesao:Domainereesao,
  discipline:Discipline,
  specialite:Specialite,
  telephone_paiement:string,
  codepaiement:string,
  payspaiement:Pays,
  moyenpaiement:Moyenpaiement,
  montantpaye:number,
  etatpaiement:number,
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


export default function Index({ utilisateurConnecte , utilisateurData , naturepieceidentites , situationmatrimoniales , typerecrutements , emplois , handicaps , candidatsessionprecedentes , typeconcours , pays , nationalites , typediplomes , currentPage , resultat_modification_postulation , postulationtrouvee , concourslance}:ModificationunepostulationProps) {


    const user = usePage().props.auth.user;
    const [search, setSearch] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const [modifierInformationsPostulation, setModifierInformationsPostulation]=useState<boolean>(true)

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    const [showTooltip, setShowTooltip] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [title_lien, setTitle_lien]=useState('');
    const [disabledbuttonpostuler, setDisabledbuttonpostuler]=useState(false)

    useEffect(()=>{
      if (resultat_modification_postulation=="SUCCES") {
        notify_success_message("Postulation modifiée avec succès")
        setIsLoading(false);
      }
      ajouterSidebarOpen(false)
      setSelectedTypeconcours(postulationtrouvee.typeconcours);
      setDomainereesaos(postulationtrouvee.typeconcours.domainereesaos);
      setSelectedDomainereesao(postulationtrouvee.domainereesao);
      setSelectedDiscipline(postulationtrouvee.discipline);
      setSelectedSpecialite(postulationtrouvee.specialite);
      setData('idpostulation',postulationtrouvee.id.toString());
      setData('typeconcours',postulationtrouvee.typeconcours?postulationtrouvee.typeconcours.id.toString():"");
      setData('domainereesao',postulationtrouvee.domainereesao?postulationtrouvee.domainereesao.id.toString():"")
      setData('discipline',postulationtrouvee.discipline?postulationtrouvee.discipline.id.toString():"");
      setData('specialite',postulationtrouvee.specialite?postulationtrouvee.specialite.id.toString():"")
    },[utilisateurConnecte,resultat_modification_postulation])

    useEffect(()=>{
      if (postulationtrouvee && postulationtrouvee.statutcandidature) {
        if ( postulationtrouvee.statutcandidature.code=="REINITIALISERCONTROLEUR" || postulationtrouvee.statutcandidature.code=="INSCRIT" ) {
          setModifierInformationsPostulation(true)
        }else{
          setModifierInformationsPostulation(false)
        }
      }
    },[postulationtrouvee])

    const handleMouseMove = (e: React.MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY });
    };

    const [isLoading, setIsLoading]=useState(false)
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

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
                type='button'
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

  
      const [searchTyperecrutement, setSearchTyperecrutement] = useState('');
      const [searchTermTyperecrutement, setSearchTermTyperecrutement] = useState('');
      const [selectedTyperecutement, setSelectedTyperecrutement] = useState<Typerecrutement | null>(null);
      const [isOpenTyperecrutements, setIsOpenTyperecrutements] = useState(false);
      const dropdownTyperecrutementRef = React.useRef<HTMLDivElement>(null);
  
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
  
      const handleSelectTypeconcours = (typeconcours: Typeconcours) => {
        setDomainereesaos(typeconcours.domainereesaos)
        setSelectedTypeconcours(typeconcours)
        setData('typeconcours', typeconcours.id.toString())
        setIsOpenTypeconcours(false)
        setSearchTypeconcours('')
        setSearchTermTypeconcours('')
      };

      const handleSelectDomainereesao = (domainereesao: Domainereesao) => {
        setDisciplines(domainereesao.disciplines)
        setSelectedDomainereesao(domainereesao)
        setData('domainereesao', domainereesao.id.toString())
        setIsOpenDomainereesaos(false)
        setSearchDomainereesao('')
        setSearchTermDomainereesao('')
      };

      const handleSelectDiscipline = (discipline: Discipline) => {
        setSelectedDiscipline(discipline);
        setSpecialites(discipline.specialites);
        setData('discipline', discipline.id.toString());
        setIsOpenDisciplines(false);
        setSearchDiscipline('');
        setSearchTermDiscipline('');
      };

      const handleSelectSpecialite = (specialite: Specialite) => {
        setSelectedSpecialite(specialite)
        setData('specialite', specialite.id.toString())
        setIsOpenSpecialites(false)
        setSearchSpecialite('')
        setSearchTermSpecialite('')
      };


      const handleClearTypeconcours = () => {
      setSelectedTypeconcours(null);
      setSearchTermTypeconcours('');
      setData('typeconcours','')
    };

    const handleClearDomainereesao = () => {
      setSelectedDomainereesao(null);
      setSearchTermDomainereesao('');
      setData('domainereesao','')
    };

    const handleClearDiscipline = () => {
      setSelectedDiscipline(null);
      setSearchTermDiscipline('');
      setData('discipline','')
    };

      const handleClearSpecialite = () => {
        setSelectedSpecialite(null);
        setSearchTermSpecialite('');
        setData('specialite','')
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
      
                       
      const { data, setData, post, errors, processing , reset } = useForm<{
          idpostulation:string,
          typeconcours:string,
          domainereesao:string,
          discipline:string,
          specialite:string,
      }>({
          idpostulation:'',
          typeconcours:'',
          domainereesao:'',
          discipline:'',
          specialite:'',
      });

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoading(true);
      post(route('enregistre.modification.dunepostulation'));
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
                    <div className=" md:mb-8 2xl:mb-16 h-full ">
                        <div className=" m-auto px-8 py-8 ">
                            
                            <div className="grid grid-cols-1 mb-8">
                              <Conditionscandidature bg_color='bg-slate-50' concourslance={concourslance} />
                            </div>

                            <div className="grid grid-cols-1 mb-8" >
                                
                            <div className='px-0 bg-white shadow-lg '>
                                
                                <div className=' flex flex-row items-center justify-center mt-0 mb-4 '>

                                <form onSubmit={handleSubmit} className=" mt-8 mb-8 w-full mx-0 lg:mx-0 ">
                                    <div><Toaster position="top-center" reverseOrder={false} /></div>                
                                    <div className=" mx-8 border-b border-b-gray-300 mb-4 ">
                                
                                    <div className=' py-4 border-b-2 border-b-gray-200 text-[14px] text-gray-700 font-bold font-arial '>
                                        <p className=' mb-2 font-arial font-extrabold text-gray-600 uppercase '>Modifier une postulation</p>
                                        <div className=' flex flex-row items-center justify-between '>
                                        <a onClick={retourner} className=' hover:cursor-pointer text-red-500 font-bold font-arial mt-3 flex flex-row items-center justify-start text-[10px] '> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={20} className=' -ml-2.5 ' /><ChevronsLeft size={20} className=' -ml-2 '/></span> Retour</a>
                                        <div className=' text-red-500 text-[10px] '> ( * ) Champ obligatoire</div>
                                        </div>            
                                    </div>

                                    </div>

                                    <div className=' py-2 mt-8 mx-8 border-b-2 border-b-gray-200 text-[14px] text-gray-700 font-bold font-arial '>
                                    <p className=' mb-2 '>POSTULATION</p>
                                    </div>
                                                                                
                                    <div className=' px-8 py-4 '>
                                    <div className=' grid grid-cols-1 pb-4  '>
                                        <div>
                                        <label htmlFor='typeconcours' className=' text-sm font-semibold text-gray-700 '> Type de Concours <span className=' text-red-500 '>*</span> </label>
                                        <div className="relative mt-1" ref={dropdownTypeconcoursRef} >
                                            {/* Input principal */}
                                            <input
                                            type="text"
                                            id='typeconcours'
                                            disabled={true}
                                            value={selectedTypeconcours?.libelle?selectedTypeconcours?.libelle:""}
                                            onClick={() => setIsOpenTypeconcours(!isOpen)}
                                            placeholder="Sélectionnez un type de concours"    
                                            required={true}
                                            className={`w-full ${selectedTypeconcours?.libelle?'bg-blue-50':'bg-white'} ${ isOpenTypeconcours?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                            />
                                            {selectedTypeconcours && (
                                            <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                onClick={(e) => {
                                                e.stopPropagation();
                                                handleClearTypeconcours();
                                                }}
                                            />
                                            )}
                                                                                                                                    
                                            <ChevronDown 
                                            className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                            />
                                                                                                
                                            {/* Dropdown */}
                                            {isOpenTypeconcours && (
                                            <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                              {/* Champ de recherche */}
                                              <div className="px-3 py-1 border-b border-gray-200">
                                                  <div className="relative">
                                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        value={searchTermTypeconcours}
                                                        onChange={(e) => setSearchTermTypeconcours(e.target.value)}
                                                        placeholder=""
                                                        className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                        autoFocus
                                                        autoComplete='off'
                                                    />
                                                  </div>
                                              </div>
                                                        
                                              {/* Liste des pays */}
                                              <div className="max-h-64 overflow-y-auto">
                                                {filteredTypeconcours.length > 0 ? (
                                                    filteredTypeconcours.map((type) => (
                                                    <button
                                                        key={type.code}
                                                        onClick={() => handleSelectTypeconcours(type)}
                                                        className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                    >
                                                        <span className="text-gray-800">{type.libelle}</span>
                                                    </button>
                                                    ))
                                                ) : (
                                                    <div className="px-4 py-8 text-center text-gray-500">
                                                    Aucun type de concours trouvé
                                                    </div>
                                                )}
                                              </div>
                                            </div>
                                            )}
                                        </div>
                                        </div>
                                    </div>

                                                                                    <div className=' grid grid-cols-1 pb-4  '>
                                                                                        <div>
                                                                                            <label className=' text-sm font-semibold text-gray-700 '> Domaine REESAO <span className=' text-red-500 '>*</span> </label>
                                                                                            <div className="relative mt-1" ref={dropdownDomainereesaoRef} >
                                                                                                {/* Input principal */}
                                                                                                <input
                                                                                                    type="text"
                                                                                                    value={selectedDomainereesao?.libelle?selectedDomainereesao?.libelle:""}
                                                                                                    onClick={() => setIsOpenDomainereesaos(!isOpen)}
                                                                                                    placeholder="Sélectionnez un domaine reesao"    
                                                                                                    //required={true}
                                                                                                    className={`w-full ${selectedDomainereesao?.libelle?'bg-blue-50':'bg-white'} ${ isOpenDomainereesaos?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                        
                                                                                                />
                                                                                                    {selectedDomainereesao && (
                                                                                                        <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                                                            onClick={(e) => {
                                                                                                                e.stopPropagation();
                                                                                                                handleClearDomainereesao();
                                                                                                            }}
                                                                                                        />
                                                                                                    )}
                                                                                                                                    
                                                                                                <ChevronDown 
                                                                                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                                                                />
                                                        
                                                                                                {/* Dropdown */}
                                                                                                {isOpenDomainereesaos && (
                                                                                                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                                                                    {/* Champ de recherche */}
                                                                                                    <div className="px-3 py-1 border-b border-gray-200">
                                                                                                    <div className="relative">
                                                                                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                                                        <input
                                                                                                        type="text"
                                                                                                        value={searchTermDomainereesao}
                                                                                                        onChange={(e) => setSearchTermDomainereesao(e.target.value)}
                                                                                                        placeholder=""
                                                                                                        className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                                                        autoFocus
                                                                                                        autoComplete='off'
                                                                                                        />
                                                                                                    </div>
                                                                                                    </div>
                                                        
                                                                                                    {/* Liste des pays */}
                                                                                                    <div className="max-h-64 overflow-y-auto">
                                                                                                    {filteredDomainereesaos.length > 0 ? (
                                                                                                        filteredDomainereesaos.map((domainereesao) => (
                                                                                                        <button
                                                                                                            key={domainereesao.code}
                                                                                                            onClick={() => handleSelectDomainereesao(domainereesao)}
                                                                                                            className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                                                        >
                                                                                                            <span className="text-gray-800">{domainereesao.libelle}</span>
                                                                                                        </button>
                                                                                                        ))
                                                                                                    ) : (
                                                                                                        <div className="px-4 py-8 text-center text-gray-500">
                                                                                                        Aucun domaine reesao trouvé
                                                                                                        </div>
                                                                                                    )}
                                                                                                    </div>
                                                                                                </div>
                                                                                                )}
                                                                                            </div>
                                                        
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className=' grid grid-cols-1 pb-4  '>
                                                                                        <div>
                                                                                            <label className=' text-sm font-semibold text-gray-700 '> Votre Discipline <span className=' text-red-500 '>*</span> </label>
                                                                                            <div className="relative" ref={dropdownDisciplineRef} >
                                                                                                {/* Bouton principal */}
                                                                                                <input
                                                                                                    type="text"
                                                                                                    value={selectedDiscipline?.libelle?selectedDiscipline?.libelle:""}
                                                                                                    onClick={() => setIsOpenDisciplines(!isOpen)}
                                                                                                    placeholder="Sélectionnez une discipline"    
                                                                                                    required={true}
                                                                                                    className={`w-full ${selectedDiscipline?.libelle?'bg-blue-50':'bg-white'} ${ isOpenDisciplines?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                        
                                                                                                />
                                                                                                    {selectedDiscipline && (
                                                                                                        <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                                                            onClick={(e) => {
                                                                                                                e.stopPropagation();
                                                                                                                handleClearDiscipline();
                                                                                                            }}
                                                                                                        />
                                                                                                    )}
                                                                                                                                    
                                                                                                <ChevronDown 
                                                                                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                                                                />
                                                        
                                                                                                {/* Dropdown */}
                                                                                                {isOpenDisciplines && (
                                                                                                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                                                                    {/* Champ de recherche */}
                                                                                                    <div className="px-3 py-1 border-b border-gray-200">
                                                                                                    <div className="relative">
                                                                                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                                                        <input
                                                                                                        type="text"
                                                                                                        value={searchTermDiscipline}
                                                                                                        onChange={(e) => setSearchTermDiscipline(e.target.value)}
                                                                                                        placeholder=""
                                                                                                        className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                                                        autoFocus
                                                                                                        autoComplete='off'
                                                                                                        />
                                                                                                    </div>
                                                                                                    </div>
                                                        
                                                                                                    {/* Liste des pays */}
                                                                                                    <div className="max-h-64 overflow-y-auto">
                                                                                                    {filteredDisciplines.length > 0 ? (
                                                                                                        filteredDisciplines.map((discipline) => (
                                                                                                        <button
                                                                                                            key={discipline.code}
                                                                                                            onClick={() => handleSelectDiscipline(discipline)}
                                                                                                            className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                                                        >
                                                                                                            <span className="text-gray-800">{discipline.libelle}</span>
                                                                                                        </button>
                                                                                                        ))
                                                                                                    ) : (
                                                                                                        <div className="px-4 py-8 text-center text-gray-500">
                                                                                                        Aucune discipline trouvée
                                                                                                        </div>
                                                                                                    )}
                                                                                                    </div>
                                                                                                </div>
                                                                                                )}
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className=' grid grid-cols-1 pb-4  '>
                                                                                        <div>
                                                                                            <label className=' text-sm font-semibold text-gray-700 '> Choisir une spécialité <span className=' text-red-500 '>*</span> </label>
                                                                                            <div className="relative" ref={dropdownSpecialiteRef} >
                                                                                                {/* Bouton principal */}
                                                                                                <input
                                                                                                    type="text"
                                                                                                    value={selectedSpecialite?.libelle?selectedSpecialite?.libelle:""}
                                                                                                    onClick={() => setIsOpenSpecialites(!isOpen)}
                                                                                                    placeholder="Sélectionnez une specialité"    
                                                                                                    //required={true}
                                                                                                    className={`w-full ${selectedSpecialite?.libelle?'bg-blue-50':'bg-white'} ${ isOpenSpecialites?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                                                                                />
                                                                                                    {selectedSpecialite && (
                                                                                                        <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                                                                                            onClick={(e) => {
                                                                                                                e.stopPropagation();
                                                                                                                handleClearSpecialite();
                                                                                                            }}
                                                                                                        />
                                                                                                    )}
                                                                                                                                    
                                                                                                <ChevronDown 
                                                                                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpen ? 'rotate-180' : '' }`}
                                                                                                />
                                                        
                                                                                                {/* Dropdown */}
                                                                                                {isOpenSpecialites && (
                                                                                                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                                                                                    {/* Champ de recherche */}
                                                                                                    <div className="px-3 py-1 border-b border-gray-200">
                                                                                                    <div className="relative">
                                                                                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                                                                        <input
                                                                                                        type="text"
                                                                                                        value={searchTermSpecialite}
                                                                                                        onChange={(e) => setSearchTermSpecialite(e.target.value)}
                                                                                                        placeholder=""
                                                                                                        className="w-full text-sm text-gray-800 font-medium pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                                                                        autoFocus
                                                                                                        autoComplete='off'
                                                                                                        />
                                                                                                    </div>
                                                                                                    </div>
                                                        
                                                                                                    {/* Liste des pays */}
                                                                                                    <div className="max-h-64 overflow-y-auto">
                                                                                                    {filteredSpecialites.length > 0 ? (
                                                                                                        filteredSpecialites.map((specialite) => (
                                                                                                        <button
                                                                                                            key={specialite.code}
                                                                                                            onClick={() => handleSelectSpecialite(specialite)}
                                                                                                            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                                                                        >
                                                                                                            <span className="text-gray-800">{specialite.libelle}</span>
                                                                                                        </button>
                                                                                                        ))
                                                                                                    ) : (
                                                                                                        <div className="px-4 py-8 text-center text-gray-500">
                                                                                                        Aucune specialité trouvée
                                                                                                        </div>
                                                                                                    )}
                                                                                                    </div>
                                                                                                </div>
                                                                                                )}
                                                                                            </div>
                                                        
                                                        
                                                                                        </div>
                                                                                    </div>
                                                        
                                                                    </div>
                                
                                                        {
                                                          modifierInformationsPostulation && 
                                                          <div className=' px-8 py-1 '>

                                                            <div className=' grid grid-cols-1 pb-0  '>
                                                                <button 
                                                                type="submit" 
                                                                disabled={disabledbuttonpostuler}
                                                                className={` text-white flex flex-row items-center justify-center uppercase w-full mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-xl text-center py-2.5  mb-2 ${disabledbuttonpostuler?' cursor-not-allowed ':' cursor-pointer '} `} 
                                                                >
                                                                {isLoading ? (
                                                                    <div className=' flex flex-row items-center justify-center gap-4'>
                                                                    <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                                                    ENREGISTRER
                                                                    </div>
                                                                    
                                                                ) : (
                                                                    <>
                                                                    ENREGISTRER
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