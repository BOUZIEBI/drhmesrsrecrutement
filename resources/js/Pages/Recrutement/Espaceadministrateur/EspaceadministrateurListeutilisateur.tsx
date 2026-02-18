import React, { useEffect, useMemo, useState } from 'react';
import { Users, Search, Bell, User, X, LucidePencilLine, ChevronUp, ChevronDown, CircleCheckBig, Eye, Trash2, Edit, FileDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { FaUserFriends, FaUserPlus, FaUsers } from 'react-icons/fa';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import { BsArrowDown, BsArrowUp, } from 'react-icons/bs';
import toast, { Toaster } from 'react-hot-toast';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'sweetalert2/dist/sweetalert2.min.css';
import ModalBlocant from '@/Layouts/ModalBlocantLayout';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import { Utilisateur } from '@/types/utilisateur';
import { exportToExcel_utilisateur } from '@/utils/ExcelExport';



interface PropsEspaceListeutilisateur{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  candidatsinscrits:User[],
  resultatactionmodificationcandidature:string,
  periode:string,
  resultat_enregistrement_utilisateur_systeme:string,
  resultat_suppression_utilisateur_systeme:string,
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

interface NewsFormData {
  messagerejet: string;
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
    nationalite:Nationalite;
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
    photocandidat:Photocandidat_data,
    situationmatrimoniale:Situationmatrimoniale,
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
  email: string;
  telephone: string;
  sexe: string;
  code: string;
  photocandidat:Photocandidat,
  matricule:string;
}


interface Postulation{
  id:number,
  ordre:number,
  code:string,
  specialite:Specialite,
  typeconcours:Typeconcours_,
  domainereesao:Domainereesao_,
  discipline:Discipline_,

  datevalidationcontroleur:string,
  datevalidationadministrateur:string,
  datereinitialisationcontroleur:string,
  datereinitialisationadministrateur:string,
  daterejetcontroleur:string,
  daterejetadministrateur:string,

  validercontroleur:Uservalidation,
  valideradministrateur:Uservalidation,
  reinitialisercontroleur:Uservalidation,
  reinitialiseradministrateur:Uservalidation,
  rejetcontroleur:Uservalidation,
  rejetadministrateur:Uservalidation,
  statutcandidature:Statutcandidature

}

interface Uservalidation{
  id:string,
  nom:string,
  prenoms:string,
  code:string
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
  abreviation:string;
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
type SortField = keyof NewsItem | null;

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , candidatsinscrits , periode , resultat_enregistrement_utilisateur_systeme , resultat_suppression_utilisateur_systeme}:PropsEspaceListeutilisateur) {

  const user = usePage().props.auth.user;

  const [utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([]);

  const [nom, setNom]=useState('');
  const [prenoms, setPrenoms]=useState('');
  const [email, setEmail]=useState('');
  const [telephone, setTelephone]=useState('');
  const [codecandidat, setCodecandidat]=useState('');
  const [sexe, setSexe]=useState('');

  const [idUtilisateur, setIdUtilisateur]=useState('')
  const [libelleSuppression,setLibelleSuppression]=useState('')

  const [isListedossiercandidat, setIsListedossiercandidat]=useState(false);

  const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
  const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
  const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);

  const [liste_dossier_candidat, setListe_dossier_candidat]=useState<DossierData[]>([{
    nom_personnalise:"",
    url_dossier:""
  }])

  const [photocandidat, setPhotocandidat]=useState('');

  const [showModal, setShowModal]=useState(false)
  const onCloseModal=()=>{
    setShowModal(false)
    return showModal
  }

  const [isLoadingValider, setIsLoadingValider]=useState(false);
  const [isLoadingReinitialiser , setIsLoadingReinitialiser]=useState(false)
  const [isLoadingRejeter, setIsLoadingRejeter]=useState(false);
  const [disabledButton, setDisabledButton]=useState(false);

  const [isLoadingData, setIsLoadingData]=useState(false)

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage_table, setCurrentPage_table] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(100);

  const [titremodal, setTitremodal]=useState("");
  const [textemodal, setTextemodal]=useState("");

  const { ajouterSidebarOpen , isSidebarOpen }=useStore();

  const [formData, setFormData] = useState<NewsFormData>({
    messagerejet: '',
  });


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

  const { data, setData, post, errors, processing , reset } = useForm<{
    idUtilisateur: string,
  }>({
    idUtilisateur: '',
  });


  const envoiOK=()=>{
    setIsLoadingValider(true);
    setDisabledButton(true);
    post(route('espace.candidat.administrateur.supprimerutilisateur'));
  }

  useEffect(()=>{
    ajouterSidebarOpen(true)
  },[utilisateurConnecte])

  // Filtrage des données
  const filteredData = useMemo(() => {
    return  candidatsinscrits.filter(item =>
      ( item.nom && item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
      ( item.prenoms && item.prenoms.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
      ( item.matricule && item.matricule.toLowerCase().includes(searchTerm.toLowerCase()) )
    );
  }, [candidatsinscrits, searchTerm]);

  useEffect(()=>{
                 
    if(filteredData){
          
      let utilisateursTampon=[]
      let utilisateur_tampon={
        numero:'',
        nom:'',
        prenoms:'',
        matricule:'',
        email:'',
        telephone:'',
        role:""
      }
    
      for (let index = 0; index < filteredData.length; index++) {
        utilisateur_tampon.numero=(index + 1).toString();
        utilisateur_tampon.nom=filteredData[index].nom;
        utilisateur_tampon.prenoms=filteredData[index].prenoms;
        utilisateur_tampon.matricule=filteredData[index].matricule;
        utilisateur_tampon.email=filteredData[index].email;
        utilisateur_tampon.telephone=filteredData[index].telephone;
        utilisateur_tampon.role=filteredData[index].role?filteredData[index].role.libelle:"";   

        utilisateursTampon.push(utilisateur_tampon)
    
        utilisateur_tampon={
          numero:'',
          nom:'',
          prenoms:'',
          matricule:'',
          email:'',
          telephone:'',
          role:""
        }

      }

      setUtilisateurs(utilisateursTampon)

    }
    
  },[filteredData])
  
  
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
 
  const handleSort = (field: keyof NewsItem) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage_table(1); // Reset à la première page lors du tri
  };

  // delete 
  function supprimer(item:User) {
      setIsModalOpenblocant(true)
      setLibelleSuppression(item.matricule)
      setIdUtilisateur(item.id.toString())
      setData('idUtilisateur',item.id.toString())
  }
  
  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage_table(1); // Reset à la première page
  };

  const getSortIcon = (field: keyof NewsItem) => {
    if (sortField !== field) return null;
      return sortOrder === 'asc' ? (
        <span> <BsArrowUp className="w-4 h-4 ml-1 text-gray-600 font-[900] " /> </span>
    ) : (
      <span><BsArrowDown className="w-4 h-4 ml-1 text-gray-600 font-[900] " /></span>
    );
  };

  const showAlertSuccess = () => {
    MySwal.fire({
      title: <p className='text-lg'>
        {
          " Voulez-vous vraiment valider ?"
        }
        
      </p>,
      showCancelButton: true,
      confirmButtonColor: "#2382DBFF",
      cancelButtonColor: "#C0C0C0",
      confirmButtonText:`
        OK
      `,
      cancelButtonText: `
        Annuler
      `,
      backdrop: true, 
      allowOutsideClick: false,
      draggable: true
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Saved!", "", "success");
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });
  };

  useEffect(()=>{
    if (resultat_enregistrement_utilisateur_systeme=="SUCCES") {
      notify_success_message("Utilisateur ajouté avec succès")
    }
    if (resultat_enregistrement_utilisateur_systeme=="ECHEC") {
      notify_error_message("Echec d'enregistrement")
    }
  },[utilisateurConnecte, resultat_enregistrement_utilisateur_systeme])

  useEffect(()=>{
    if (resultat_suppression_utilisateur_systeme=="SUCCES") {
      notify_success_message("Utilisateur supprimé avec succès")
      setIsModalOpenblocant(false)
      setIsModalOpen(false)
      setDisabledButton(false);
    }
    if (resultat_suppression_utilisateur_systeme=="ECHEC") {
      notify_error_message("Echec de suppression")
      setIsModalOpenblocant(false)
      setIsModalOpen(false)
      setDisabledButton(false);
    }
  },[utilisateurConnecte, resultat_suppression_utilisateur_systeme])
  
  const handleExport = () => {
    if (utilisateurs.length === 0) {
      alert('Aucun utilisateur à exporter');
      return;
    }
    exportToExcel_utilisateur(utilisateurs)
  };
  
  const [isModalOpenblocant, setIsModalOpenblocant] = useState(false);

  const notify_error_message= (errorMessage:string) =>toast.error(errorMessage, {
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
        <HeadermainEspacecompte  utilisateurConnecte={utilisateurConnecte} titrerecrutement='CONCOURS DE RECRUTEMENT' soustitrerecrutement='Session Complémentaire 2025' />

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
                    <div className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4" >
                        <div className=" bg-white p-2 shadow-card rounded-lg flex items-center justify-center mb-4">
                        <FaUserFriends className="w-6 h-6 md:w-12 md:h-12 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                            RECRUTEMENT DU MESRS
                            </h3>
                            <p className="text-gray-400 text-sm">
                            Liste des utilisateurs
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className="grid grid-cols-1 mb-8" >
                    <div className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                      <h3 className=" text-[10px] md:text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                          LISTE DES UTILISATEURS - <span className=' text-red-500 font-extrabold '> {candidatsinscrits.length} UTILISATEURS </span>
                      </h3>

                      <div className=' flex flex-row items-center justify-end '>
                        <a href='/recrutementsuperieur/espace-administrateur/ajouter-utilisateur' className=' bg-blue-600 text-white flex flex-row items-center gap-2 font-bold py-1 px-4 rounded-md hover:bg-blue-700 '> <span> <FaUserPlus size={20} /> </span> Ajouter un utilisateur </a>
                      </div>
                      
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
                                placeholder={"Rechercher par Matricule ou Nom ou Prénoms"}
                                className="w-full bg-gray-100 pl-10 pr-4 py-1.5 placeholder:text-sm placeholder:text-gray-400 text-[14px] font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-200 focus:border-transparent"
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
                          <div className=' flex flex-col lg:flex-row items-start mb-4 lg:items-center justify-start lg:justify-between '>
                            <div className="mb-4 text-sm text-gray-400">
                              {'Affichage de'} {startIndex + 1} à {Math.min(startIndex + itemsPerPage, sortedData.length)} sur {sortedData.length} {'Candidats'}
                              {searchTerm && ` (filtrées sur ${candidatsinscrits.length} au total)`}
                            </div>
                            <div>
                                <button
                                  onClick={handleExport}
                                  type='button'
                                  className="flex items-center gap-2 px-4 py-1.5 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors focus:ring-2 focus:ring-gray-100 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                  disabled={utilisateurs.length === 0}
                                >
                                  <FileDown size={20} />
                                  Exporter Excel
                                </button>
                            </div>
                            
                          </div>


                          {/* Table */}
                          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                            <div className=" md:overflow-x-auto overflow-x-scroll ">
                              <table className=" table-fixed text-xs border-collapse ">
                               
                                <thead className=" w-full ">
                                  <tr className=' bg-gray-50 text-gray-800 border-gray-200 border border-b-2 '>
                                    <th
                                      className="px-3 py-2 w-4 border border-gray-200 text-left font-[900] text-sm text-gray-800 uppercase tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                      style={{ width: '4%' }}
                                    >
                                      <div className="flex items-center">
                                        {'#'}
                                      </div>
                                    </th>
                                    <th
                                      className="px-2 py-2 w-25 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider hover:bg-gray-200 cursor-pointer "
                                      onClick={() => handleSort('nom')}
                                      style={{ width: '12%' }}
                                    >
                                      <div className="flex items-center uppercase">
                                        {'Nom'}
                                        {getSortIcon('nom')}
                                      </div>
                                    </th>

                                    <th
                                      className="px-2 py-2 w-25 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider hover:bg-gray-200 cursor-pointer "
                                      onClick={() => handleSort('prenoms')}
                                      style={{ width: '20%' }}
                                    >
                                      <div className="flex items-center uppercase">
                                        {'Prenoms'}
                                        {getSortIcon('prenoms')}
                                      </div>
                                    </th>

                                    <th
                                      className="px-2 py-1 w-20 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                      onClick={() => handleSort('matricule')}
                                      style={{ width: '10%' }}
                                    >
                                      <div className="flex items-center uppercase">
                                        {'Matricule'}
                                        {getSortIcon('matricule')}
                                      </div>
                                    </th>

                                    <th 
                                      className="px-2 py-1 w-16 border border-gray-200 text-center font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                      onClick={() => handleSort('email')}
                                      style={{ width: '15%' }}
                                    >
                                      <div className="flex items-center uppercase">
                                        {'Email'}
                                        {getSortIcon('email')}
                                      </div>
                                    </th>

                                    <th 
                                      className="px-2 py-1 w-20 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                      style={{ width: '10%' }}
                                    >
                                      <div className="flex items-left uppercase">
                                        {'Role'}
                                      </div>
                                    </th>
                                    
                                    
                                    <th
                                      className="px-2 py-1 text-left border border-gray-200 text-[11px] w-20 font-arial font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                      style={{ width: '23%' }}
                                    >
                                      <div className="flex items-center uppercase">
                                        {'Actions'}
                                      </div>
                                    </th>
                                    
                                  </tr>

                                </thead>

                                <tbody className="bg-white divide-y divide-gray-200">
                                  {paginatedData.map((item, index) => (
                                    <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                      <td className="px-2 py-1 border-gray-200 border ">
                                        <div className="text-sm text-center font-medium text-gray-900 text-wrap " title={item.nom}>
                                          {index+1}
                                        </div>
                                      </td>
                                      <td className="px-2 py-1 border-gray-200 border uppercase ">
                                        <div className="text-sm text-gray-800 whitespace-break-spaces font-normal ">
                                          {item.nom}
                                        </div>
                                      </td>
                                      <td className="px-2 py-1 border-gray-200 border uppercase ">
                                        <div className="text-sm text-gray-800 whitespace-break-spaces font-normal ">
                                          {item.prenoms}
                                        </div>
                                      </td>
                                      <td className="px-2 py-1 border-gray-200 border uppercase ">
                                        <div className="text-sm text-gray-800 whitespace-break-spaces font-normal ">
                                          {item.matricule}
                                        </div>
                                      </td>
                                      <td className="px-2 py-1 border-gray-200 border ">
                                        <div className="text-sm text-gray-900 whitespace-nowrap font-normal ">
                                          {item.email}
                                        </div>
                                      </td>
                                      <td className="px-2 py-1 border-gray-200 border ">
                                        <div className="text-sm text-gray-900 whitespace-break-spaces font-normal ">
                                          {item.role && item.role.libelle}
                                        </div>
                                      </td>
                                      <td className="px-2 py-1 border-gray-200 border ">
                                        <div className="flex items-center space-x-2">
                                          <Link href={`/recrutementsuperieur/espace-administrateur/voir-utilisateur/${item.code}`} className="p-1 inline-flex flex-row gap-1 text-gray-500 hover:text-green-600 transition-colors duration-200">
                                            <Eye className="w-4 h-4" /> Voir
                                          </Link>
                                          <Link href={`/recrutementsuperieur/espace-administrateur/modifier-utilisateur/${item.code}`} className="p-1 inline-flex flex-row gap-1 text-gray-500 hover:text-yellow-600 transition-colors duration-200">
                                            <Edit className="w-4 h-4" /> Modifier
                                          </Link>
                                          <button onClick={() => supprimer(item as any)} className="p-1 inline-flex flex-row gap-1 text-gray-500 hover:text-red-600 transition-colors duration-200">
                                            <Trash2 className="w-4 h-4" /> Supprimer
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                              </div>

                              {/* Pagination */}
                              {totalPages >= 1 && (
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
                            Aucun Candidat trouvé pour "{searchTerm}"
                          </div>
                        </div>
                        )}

                      </div>

                    </div>

                    
                </div>
              
            </div>
            <FootermainEspacecompte />

            <ModalBlocant
              isOpen={isModalOpenblocant}
              onClose={() => setIsModalOpenblocant(false)}
              title={titremodal}
            >
              <p className="mb-4 text-lg text-gray-700 font-medium text-start mt-3 px-2">
                Supprimer un utilisateur
              </p>
              <h2 className=' px-2 mb-4 text-md text-gray-500 font-normal '>
                Etes-vous sur de vouloir l'utilisateur de matricule : <span className=' font-bold text-gray-900 '> {libelleSuppression} </span>
              </h2>
              <div className=' flex flex-row items-center justify-center gap-3 mb-3 '>
                <button
                  onClick={()=>envoiOK()} 
                  className=" bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-400 text-white font-medium px-8 py-1.5 rounded-sm transition-colors"
                  disabled={disabledButton}
                >
                  {
                    disabledButton ? 
                    <div className=' flex flex-row items-center justify-start '>
                      <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                      Ensregistrement en cours   
                    </div>
                      : 
                      'OK'
                  }
                </button>
                {
                  disabledButton ? " " :
                  <button
                    onClick={() => setIsModalOpenblocant(false)}
                    disabled={disabledButton}
                    className=" bg-white border border-gray-500 focus:ring-4 focus:ring-gray-300 hover:bg-gray-100 text-gray-700 font-medium px-4 py-1.5 rounded-sm transition-colors"
                  >
                    Annuler
                  </button>
                }
                
              </div>
              
            </ModalBlocant>
            
          </div>
        </main>
      </div>
    </div>
  );
}