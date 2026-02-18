import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronUp, ChevronDown, CircleCheckBig } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, useForm, usePage } from '@inertiajs/react';
import { FaCheck, FaFolder, FaUndo, FaUsers } from 'react-icons/fa';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import { HiCheck, HiHome, HiOutlineBan } from 'react-icons/hi';
import { formatDate, formatDateString, formatFrenchDate } from '@/utils/FonctionUtils';
import { BsArrowDown, BsArrowUp, BsCheck, BsFileEarmarkPdf } from 'react-icons/bs';
import Modal from '@/Components/Modal';
import toast, { Toaster } from 'react-hot-toast';
import ModalCandidat from '@/Layouts/ModalCandidatLayout';
import BlueSpinner from '@/Components/BlueSpinner';
import { Textarea } from '@/Components/ui/textarea';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'sweetalert2/dist/sweetalert2.min.css';
import ModalBlocant from '@/Layouts/ModalBlocantLayout';
import { set } from 'date-fns';
import { Button } from '@headlessui/react';


interface PropsListepostulation{
    listepostulations:Postulation[]
}


interface NewsFormData {
  messagerejet: string;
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

interface Situationmatrimoniale{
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
    typesession:Typesession,
    paysresidence:Pays,
}

interface Typesession{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Naturepieceidentite{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Typerecrutement{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Emploi{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Handicap{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Photocandidat{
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

interface NewsItem {
  id: number;
  nom: string;
  prenoms: string;
  numerocandidat: string;
  email: string;
  telephone: string;
  sexe: string;
  code: string;
  lieuresidence: string;
  datenaissance: string;
  lieunaissance: string;
  numeropiece: string;
  path: string;
  themesoutenance:string;
  ministereinstitutiondorigine:string;
  nationalite:Nationalite;
  naturepieceidentite:Naturepieceidentite,
  typerecrutement:Typerecrutement,
  photocandidat:Photocandidat,
  paysresidence:Pays;
  paysobtentiondiplome:Pays;
  situationmatrimoniale:Situationmatrimoniale;
  emploi:Emploi;
  matricule:string;
  diplome:string;
  dateobtentiondiplome:string;
  datenominationemploiactuel:string;
  ecoledelivrediplome:string;
  nombrepublication:string;
  handicap:Handicap;
  demandemanuscritecandidature:Demandemanuscritecandidature_data;
  extraitactenaissance:Extraitactenaissance_data;
  certificatnationalite:Certificatnationalite_data;
  cartecmu:Cartecmu_data;
  acteindividualite:Acteindividualite_data;
  casierjudiciaire:Casierjudiciaire_data;
  domainereesao:Domainereesao;
  discipline:Discipline;
  specialite:Specialite;
  certificatdenonbegaiement:Certificatdenonbegaiement_data;
  curriculumvitae:Curriculumvitae_data;
  photocopielegalisebac:Photocopielegalisebac_data;
  photocopielegalisediplomepostbac:Photocopielegalisediplome_post_bac_data;
  attestationequivalencediplomeobtenuetranger:Attestationequivalence_diplome_obtenu_etranger_data;
  attestationhomologationdiplomeobtenuetablissementprive:Attestation_homogation_diplome_obtenu_etablissementprive_data;
  extraitactemariage:Extrait_acte_mariage_data;
  exemplairethese:Exemplaire_these_data;
  resumeenfrancais:Resume_en_francais_data;
  copiechaquepublicationscientifique:Copie_chaque_publication_scientifique_data;
  titretravaux:Titre_travaux_data,
  inscription:Inscription_,
  statutcandidature:Statutcandidature,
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

interface Postulation{
    id:number,
    ordre:number,
    code:string,
    specialite:Specialite,
    typeconcours:Typeconcours_,
    domainereesao:Domainereesao_,
    discipline:Discipline_,

    telephone_paiement:string,
    codepaiement:string,
    payspaiement:Pays,
    moyenpaiement:Moyenpaiement,
    montantpaye:number,
    etatpaiement:number
}

interface Statutcandidature{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Typeconcours_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Domainereesao_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Discipline_{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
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

interface DossierData{
  nom_personnalise:string;
  url_dossier:string;
}

const MySwal = withReactContent(Swal);

type SortOrder = 'asc' | 'desc';
type SortField = keyof Postulation | null;

export default function Listepostulations({ listepostulations }:PropsListepostulation) {

  const user = usePage().props.auth.user;


  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage_table, setCurrentPage_table] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(100);

  const { ajouterSidebarOpen , isSidebarOpen }=useStore();

  const [formData, setFormData] = useState<NewsFormData>({
    messagerejet: '',
  });

  const { data, setData, post, errors, processing , reset } = useForm<{
    idCandidat: string,
    typeEnvoi: string, 
    messagerejet: string,
  }>({
    idCandidat: '',
    typeEnvoi: '',
    messagerejet: '', 
  });


  const [liste_postulations , setListe_postulations]=useState<Postulation[]>([{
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
     
    telephone_paiement:"",
    codepaiement:"",
    payspaiement:{
        id:0,
        libelle:"",
        code:"",
        cree_par:"",
        cree_le:"",
        modifie_par:"",
    },
    moyenpaiement:{
        id:0,
        libelle:"",
        code:"",
        cree_par:"",
        cree_le:"",
        modifie_par:"",
    },
    montantpaye:0,
    etatpaiement:0,
  }])


  // Filtrage des données
  const filteredData = useMemo(() => {
    return  listepostulations.filter(item => 
      ( item.typeconcours && item.typeconcours.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
      ( item.domainereesao && item.domainereesao.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ) || 
      ( item.discipline && item.discipline.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
      ( item.specialite && item.specialite.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ) 
    );
  }, [listepostulations, searchTerm]);
 
  // Tri des données
  const sortedData = useMemo(() => {
    if (!sortField) 
      return filteredData;
  
    return [...filteredData].sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];
  
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  }, [filteredData, sortField, sortOrder]);
  
  // Pagination
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const startIndex = (currentPage_table - 1) * itemsPerPage;
  const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage);
  
  const handleSort = (field: keyof Postulation) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage_table(1); // Reset à la première page lors du tri
  };
  
  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage_table(1); // Reset à la première page
  };

  const getSortIcon = (field: keyof Postulation) => {
    if (sortField !== field) return null;
        return sortOrder === 'asc' ? (
            <span> <BsArrowUp className="w-4 h-4 ml-0 text-gray-600 font-[900] " /> </span>
        ) : (
            <span><BsArrowDown className="w-4 h-4 ml-0 text-gray-600 font-[900] " /></span>
        );
  };

  const [isModalOpenblocant, setIsModalOpenblocant] = useState(false);
  
  return (
    <div className=" ">
     
     
                    <div className="grid grid-cols-1 " >
                        <div className=' shadow-lg bg-white p-8 '>
                            <h3 className=" text-[10px] md:text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                                LISTE DES POSTULATIONS - <span className=' text-red-500 font-extrabold '> {listepostulations.length} POSTULATIONS </span>
                            </h3>
                        
                        <div className=" ">
                            <h1 className="text-xl font-bold text-gray-900 mb-8">  </h1>
                                            
                            <style >{`
                                .line-clamp-3 {
                                display: -webkit-box;
                                -webkit-line-clamp: 3;
                                -webkit-box-orient: vertical;
                                overflow: hidden;
                                }
                            `}</style>

                            {/* Barre de recherche */}
                            <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
                                <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="search"
                                    placeholder={"Rechercher une postulation"}
                                    className="w-full bg-gray-100 pl-10 pr-4 py-1.5 placeholder:text-sm placeholder:text-gray-400 text-[14px] font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-300 focus:border-transparent"
                                    value={searchTerm}
                                    onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage_table(1);
                                    }}
                                />
                                </div>
                                                
                                {/* Sélecteur nombre d'éléments par page */}
                                <div className="flex items-center gap-2">
                                <label className="text-sm font-medium text-gray-700">
                                    Afficher :
                                </label>
                                <select
                                    className="border border-gray-300 rounded-md px-4 py-1 focus:ring-4 focus:ring-blue-300 "
                                    value={itemsPerPage}
                                    onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                                >
                                    <option value={100}>100</option>
                                    <option value={200}>200</option>
                                    <option value={500}>500</option>
                                    <option value={1000}>1000</option>
                                </select>

                                <span className="text-sm text-gray-700"> {'par'} page</span>
                                </div>

                            </div>

                            {/* Statistiques */}
                            <div className="mb-4 text-sm text-gray-400">
                                {'Affichage de'} {startIndex + 1} à {Math.min(startIndex + itemsPerPage, sortedData.length)} sur {sortedData.length} {'Postulations'}
                                {searchTerm && ` (filtrées sur ${listepostulations.length} au total)`}
                            </div>

                            {/* Table */}
                            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                                <div className=" md:overflow-x-auto overflow-x-scroll ">
                                <table className=" table-fixed text-xs border-collapse ">
                                
                                    <thead className=" w-full ">
                                    <tr className=' bg-gray-50 text-gray-800 border-gray-200 border border-b-2 '>
                                        <th
                                            className="px-3 py-2 w-4 border border-gray-200 text-center font-[900] text-sm text-gray-800 uppercase tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                            style={{ width: '4%' }}
                                        >
                                        <div className=" ">
                                            {'#'}
                                        </div>
                                        </th>
                                        <th
                                            className="px-2 py-2 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 hover:bg-gray-200 tracking-wider cursor-pointer "
                                            style={{ width: '10%' }}
                                            onClick={() => handleSort('typeconcours')}
                                            >
                                                <div className="flex items-center ">
                                                    <span>{'Type concours'}</span>
                                                    {getSortIcon('typeconcours')}
                                                </div>
                                            
                                        </th>

                                        <th
                                        className="px-2 py-2 w-25 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider hover:bg-gray-200 cursor-pointer "
                                        onClick={() => handleSort('domainereesao')}
                                        style={{ width: '13%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Domaine REESAO'}
                                            {getSortIcon('domainereesao')}
                                        </div>
                                        </th>

                                        <th
                                        className="px-2 py-1 w-20 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        onClick={() => handleSort('discipline')}
                                        style={{ width: '13%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Discipline'}
                                            {getSortIcon('discipline')}
                                        </div>
                                        </th>

                                        <th 
                                        className="px-2 py-1 w-16 border border-gray-200 text-center font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        onClick={() => handleSort('specialite')}
                                        style={{ width: '13%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Spécialité'}
                                            {getSortIcon('specialite')}
                                        </div>
                                        </th>

                                        <th 
                                        className="px-2 py-1 w-20 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        style={{ width: '12%' }}
                                        >
                                        <div className="flex items-left">
                                            {'Ordre préférence - Structure(s)'}
                                        </div>
                                        </th>
                                        <th 
                                        className="px-2 py-2 border border-gray-200 text-left font-arial text-[11px] font-[700] w-22 text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        style={{ width: '6%' }}
                                        >
                                        <div className="flex items-left">
                                            {'Montant'}
                                        </div>
                                        </th>
                                        <th
                                        className="px-2 py-1 text-left border border-gray-200 font-arial text-[11px] font-[700] w-22 text-gray-900 tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                        style={{ width: '10%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Code Paiement'}
                                        </div>
                                        </th>
                                        <th
                                        className="px-2 py-1 text-left border border-gray-200 text-[11px] w-20 font-arial font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                        style={{ width: '6%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Etat Paiement'}
                                        </div>
                                        </th>
                                        
                                    </tr>

                                    </thead>

                                    <tbody className="bg-white divide-y divide-gray-200">
                                    {paginatedData.map((item, index) => (
                                    <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-center font-medium text-gray-900 text-wrap " >
                                                {index+1}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border uppercase ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal" >
                                           
                                                {item.typeconcours?item.typeconcours.libelle:""}
                                            
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal uppercase ">
                                                {item.domainereesao?item.domainereesao.libelle:""}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border uppercase ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal uppercase ">
                                                {item.discipline?item.discipline.libelle:""}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal uppercase ">
                                                {item.specialite?item.specialite.libelle:""}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <Button className={' bg-red-600 text-white px-2 py-1 rounded-sm text-[8px] font-bold uppercase inline-flex '}>Aucune structure</Button>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal uppercase ">
                                                {item.montantpaye}
                                            </div>
                                        </td>
                                        <td className="px-2 py-2 border-gray-200 border ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal uppercase ">
                                                {item.codepaiement}
                                            </div>
                                        </td>
                                        
                                        <td className="px-2 py-1 border-gray-200 border uppercase ">
                                            <div className="text-sm text-gray-900  overflow-hidden font-normal uppercase ">
                                                {item.etatpaiement==0 && "ECHEC"}
                                                {item.etatpaiement==1 && "SUCCES"}
                                                {item.etatpaiement==2 && "ECHEC"}
                                            </div>
                                        </td>
                                                        
                                    </tr>
                                    ))}
                                    </tbody>
                                </table>
                                </div>

                                {/* Pagination */}
                                {totalPages > 0 && (
                                <div className="bg-white px-6 py-4 border-t border-gray-200">
                                    <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <button
                                        onClick={() => setCurrentPage_table(Math.max(1, currentPage_table - 1))}
                                        disabled={currentPage_table === 1}
                                        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                        {"precedent"}
                                        </button>
                                                            
                                        <div className="flex space-x-1">
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let pageNum;
                                            if (totalPages <= 5) {
                                            pageNum = i + 1;
                                            } else if (currentPage_table <= 3) {
                                            pageNum = i + 1;
                                            } else if (currentPage_table >= totalPages - 2) {
                                            pageNum = totalPages - 4 + i;
                                            } else {
                                            pageNum = currentPage_table - 2 + i;
                                            }
                                                                
                                            return (
                                            <button
                                                key={pageNum}
                                                onClick={() => setCurrentPage_table(pageNum)}
                                                className={`px-3 py-2 text-sm font-medium rounded-md ${
                                                currentPage_table === pageNum
                                                ? 'bg-blue-600 text-white'
                                                : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                            );
                                        })}
                                        </div>
                                                            
                                        <button
                                        onClick={() => setCurrentPage_table(Math.min(totalPages, currentPage_table + 1))}
                                        disabled={currentPage_table === totalPages}
                                        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                        {"suivant"}
                                        </button>

                                    </div>
                                                    
                                    <div className="text-sm text-gray-700">
                                        Page {currentPage_table} sur {totalPages}
                                    </div>
                                                        
                                    </div>
                                </div>
                                )}
                            </div>
                                            
                            {/* Message si aucun résultat */}
                            {sortedData.length === 0 && (
                            <div className="text-center py-12">
                            <div className="text-gray-500 text-lg">
                                Aucune postulation trouvée pour "{searchTerm}"
                            </div>
                            </div>
                            )}

                        </div>

                        </div>

                        
                    </div>
      
    </div>
  );
}