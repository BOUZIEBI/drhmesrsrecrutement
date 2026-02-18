import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronUp, ChevronDown, CircleCheckBig, ChevronsLeft, FileDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { FaCheck, FaCheckCircle, FaDatabase, FaFolder, FaHome, FaUndo, FaUsers } from 'react-icons/fa';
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
import { Card, CardContent } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import TextInput from '@/Components/TextInput';
import { FaHouse } from 'react-icons/fa6';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import { Candidat } from '@/types/candidat';
import { exportToExcel } from '@/utils/ExcelExport';


interface PropsEspacecadministrateur{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  candidatsinscrits:NewsItem[],
  resultatactionmodificationcandidature:string,
  periode:string,
  datecourante:string,
  controleurs:User[],
  codecontroleur:string,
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
  messagerejet1: string;
  messagerejet2: string;
  periode:string;
  dureetotale:string;
  controleur:string;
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

interface Statutcandidature{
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

interface Grade{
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
  grade:Grade;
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

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , candidatsinscrits , resultatactionmodificationcandidature , periode , datecourante , controleurs , codecontroleur }:PropsEspacecadministrateur) {

  const user = usePage().props.auth.user;
  const inputElement = React.useRef<HTMLInputElement>(null);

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
  const [datenominationemploiactuel, setDatenominationemploiactuel]=useState('');
  const [matricule, setMatricule]=useState('');
  const [ministere_institutionorigine, setMinistere_institutionorigine]=useState('');
  const [diplome, setDiplome]=useState('');
  const [dateobtentiondiplome, setDateobtentiondiplome]=useState('');
  const [paysobtentiondiplome, setPaysobtentiondiplome]=useState('');
  const [themesoutenance, setThemesoutenance]=useState('');
  const [ecoledilivrediplome, setEcoledelivrediplome]=useState('');
  const [nombrepublication, setNombrepublication]=useState("");
  const [affirmationhandicap, setAffirmationhandicap]=useState('');
  const [handicap, setHandicap]=useState('');
  const [affirmationpostulation, setaffirmationpostulation]=useState('');
  const [affirmationcandidaturevalidee, setAffirmationcandidaturevalidee]=useState('');
  const [numeroinscriptionsessionprecedente, setNumeroinscriptionsessionprecedente]=useState('');
  const [codestatutcandidature, setCodestatutcandidature]=useState('');

  const [isListedossiercandidat, setIsListedossiercandidat]=useState(false);

  const [liste_dossier_candidat, setListe_dossier_candidat]=useState<DossierData[]>([{
    nom_personnalise:"",
    url_dossier:""
  }])

  const [photocandidat, setPhotocandidat]=useState('');
  const [demandemanuscritecandidature_path , setDemandemanuscritecandidature_path]=useState('')

  const [showModal, setShowModal]=useState(false)
  const onCloseModal=()=>{
    setShowModal(false)
    return showModal
  }

  const [isLoadingValider, setIsLoadingValider]=useState(false);
  const [isLoadingReinitialiser , setIsLoadingReinitialiser]=useState(false)
  const [isLoadingRejeter, setIsLoadingRejeter]=useState(false);
  const [disabledButton, setDisabledButton]=useState(false);

  const [disabledPeriodefiltre , setDisabledPeriodefiltre]=useState(false);
  const [checkedDureetotale, setCheckedDureetotale]=useState(false)

  const [periodefiltre, setPeriodefiltre]=useState("");
  const [dureetotalefiltre, setDureetotalefiltre]=useState("");
  const [controleurfiltre, setControleurfiltre]=useState("")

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

  const [candidats, setCandidats] = useState<Candidat[]>([]);

  const { ajouterSidebarOpen , isSidebarOpen }=useStore();

  const [formData, setFormData] = useState<NewsFormData>({
    messagerejet1: '',
    messagerejet2: '',
    periode:'',
    dureetotale:'',
    controleur:''
  });

  useEffect(()=>{
    if(utilisateurConnecte){
        setFormData(prev => ({
          ...prev,
          ['messagerejet1']: ""
        }));
        setFormData(prev => ({
          ...prev,
          ['messagerejet2']: ""
        }));
    }
  },[utilisateurConnecte])

  const handleMessagerejetChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {

    if (inputElement.current) {
      setData('codePostulation',inputElement.current.value)
    }

    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setData('messagerejet',e.target.value)
    
  };

  const { data, setData, post, errors, processing , reset } = useForm<{
    idCandidat: string,
    typeEnvoi: string, 
    idPostulation:string;
    codePostulation: string,
    messagerejet: string,
    periode:string,
    controleur:string,
  }>({
    idCandidat: '',
    typeEnvoi: '',
    idPostulation:'',
    codePostulation: '',
    messagerejet: '', 
    periode:'',
    controleur:'',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    rejeterCandidature();
  };

  
  const showAlertSuccess = (message:string) => {
    MySwal.fire({
      title: <p className='text-lg'>
        {
          message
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
        post(route('envoyer.statut.postulation.administrateur')); 
      } else if (result.isDenied) {
      }
    });
  };

  const validerPostulation=(postulation:Postulation)=>{
    setIsModalOpenblocant(true);
    setData('typeEnvoi',"valider");
    setData('idPostulation',postulation.id.toString())
    setData('codePostulation',postulation.code);
    setTextemodal("Voulez-vous vraiment valider ?");
    setTitremodal("Valider la postulation");
  }

  const reinitialiserPostulation=(postulation:Postulation)=>{
    setIsModalOpenblocant(true);
    setData('typeEnvoi',"reinitialiser");
    setData('idPostulation',postulation.id.toString())
    setData('codePostulation',postulation.code);
    setTextemodal("Voulez-vous vraiment réinitialiser ?");
    setTitremodal("Réinitialiser la postulation");
  }

  const rejeterCandidature=()=>{
    setIsModalOpenblocant(true)
    setData('typeEnvoi',"rejeter")
    setTextemodal("Voulez-vous vraiment rejeter ?")
    setTitremodal("Rejeter la postulation")
  }

  const envoiOK=()=>{
    setIsLoadingValider(true);
    setDisabledButton(true);
    setTimeout(() => {
      setIsModalOpenblocant(false)
    }, 2000);
    post(route('envoyer.statut.postulation.administrateur')); 
  }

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
      abreviation:"",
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

    datevalidationcontroleur:"",
    datevalidationadministrateur:"",
    datereinitialisationcontroleur:"",
    datereinitialisationadministrateur:"",
    daterejetcontroleur:"",
    daterejetadministrateur:"",
  
    validercontroleur:{
      id:"",
      nom:"",
      prenoms:"",
      code:""
    },
    valideradministrateur:{
      id:"",
      nom:"",
      prenoms:"",
      code:""
    },
    reinitialisercontroleur:{
      id:"",
      nom:"",
      prenoms:"",
      code:""
    },
    reinitialiseradministrateur:{
      id:"",
      nom:"",
      prenoms:"",
      code:""
    },
    rejetcontroleur:{
      id:"",
      nom:"",
      prenoms:"",
      code:""
    },
    rejetadministrateur:{
      id:"",
      nom:"",
      prenoms:"",
      code:""
    },
    statutcandidature:{
      id:0,
      libelle:"",
      code:"",
      cree_par:"",
      cree_le:"",
      modifie_par:""
    },

     
  }])

  useEffect(()=>{
    ajouterSidebarOpen(true)
    setData('periode',periode);
  },[utilisateurConnecte])

  useEffect(()=>{
    setPeriodefiltre(periode)
    if (periode=="toute-la-periode") {
      setCheckedDureetotale(true)
    }
  },[periode])

  useEffect(()=>{
    setControleurfiltre(codecontroleur)
  },[codecontroleur])

  // Filtrage des données
  const filteredData = useMemo(() => {
    return  candidatsinscrits.filter(item =>
      ( item.nom && item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
      ( item.prenoms && item.prenoms.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
      ( item.numerocandidat && item.numerocandidat.toLowerCase().includes(searchTerm.toLowerCase()) )
    );
  }, [candidatsinscrits, searchTerm]);


  useEffect(()=>{
               
      if(filteredData){
        
        let candidatsTampon=[]
        let candidat_tampon={
          numero:'',
          nom:'',
          prenoms:'',
          matricule:'',
          email:'',
          telephone:'',
          genre:'',
          handicap:'',
          lieu_residence:'',
          pays_residence:'',
          lieu_naissance:'',
          date_naissance:'',
          nationalite:'',
          situation_matrimoniale:'',
          nombre_publication:'',
          type_recrutement:'',
          type_concours:'',
          emploi:'',
          grade:'',
          date_nomination_emploi:'',
          ministere_institution:'',
          diplome:'',
          date_obtention:'',
          universite_delivre_diplome:'',
          pays_obtention:'',
          domaine_reesao:'',
          discipline:'',
          specialite:'',
        }
  
        for (let index = 0; index < filteredData.length; index++) {
          candidat_tampon.numero=(index + 1).toString();
          candidat_tampon.nom=filteredData[index].nom;
          candidat_tampon.prenoms=filteredData[index].prenoms;
          candidat_tampon.matricule=filteredData[index].matricule;
          candidat_tampon.email=filteredData[index].email;
          candidat_tampon.telephone=filteredData[index].telephone;
          candidat_tampon.genre=filteredData[index].sexe;
          candidat_tampon.handicap=filteredData[index].handicap?filteredData[index].handicap.libelle:"";
          candidat_tampon.lieu_residence=filteredData[index].lieuresidence;
          candidat_tampon.pays_residence=filteredData[index].paysresidence?filteredData[index].paysresidence.libelle:"";
          candidat_tampon.lieu_naissance=filteredData[index].lieunaissance;
          candidat_tampon.date_naissance=filteredData[index].datenaissance?formatFrenchDate(filteredData[index].datenaissance):"";
          candidat_tampon.nationalite=filteredData[index].nationalite?filteredData[index].nationalite.libelle:"";
          candidat_tampon.situation_matrimoniale=filteredData[index].situationmatrimoniale?filteredData[index].situationmatrimoniale.libelle:"";
          candidat_tampon.nombre_publication=filteredData[index].nombrepublication;
          candidat_tampon.type_recrutement=filteredData[index].typerecrutement?filteredData[index].typerecrutement.libelle:"";
          candidat_tampon.type_concours=filteredData[index].typerecrutement?filteredData[index].typerecrutement.libelle:"";
          candidat_tampon.emploi=filteredData[index].emploi?filteredData[index].emploi.libelle:"";
          candidat_tampon.grade=filteredData[index].grade?filteredData[index].grade.libelle:"";
          candidat_tampon.date_nomination_emploi=filteredData[index].datenominationemploiactuel?formatFrenchDate(filteredData[index].datenominationemploiactuel):"";
          candidat_tampon.ministere_institution=filteredData[index].ministereinstitutiondorigine;
          candidat_tampon.diplome=filteredData[index].diplome;
          candidat_tampon.date_obtention=filteredData[index].dateobtentiondiplome?formatFrenchDate(filteredData[index].dateobtentiondiplome):"";
          candidat_tampon.universite_delivre_diplome=filteredData[index].ecoledelivrediplome;
          candidat_tampon.pays_obtention=filteredData[index].paysobtentiondiplome?filteredData[index].paysobtentiondiplome.libelle:"";
          candidat_tampon.domaine_reesao=filteredData[index].domainereesao?filteredData[index].domainereesao.libelle:"";
          candidat_tampon.discipline=filteredData[index].discipline?filteredData[index].discipline.libelle:"";
          candidat_tampon.specialite=filteredData[index].specialite?filteredData[index].specialite.libelle:"";
  
          candidatsTampon.push(candidat_tampon)
  
          candidat_tampon={
            numero:'',
            nom:'',
            prenoms:'',
            matricule:'',
            email:'',
            telephone:'',
            genre:'',
            handicap:'',
            lieu_residence:'',
            pays_residence:'',
            lieu_naissance:'',
            date_naissance:'',
            nationalite:'',
            situation_matrimoniale:'',
            nombre_publication:'',
            type_recrutement:'',
            type_concours:'',
            emploi:'',
            grade:'',
            date_nomination_emploi:'',
            ministere_institution:'',
            diplome:'',
            date_obtention:'',
            universite_delivre_diplome:'',
            pays_obtention:'',
            domaine_reesao:'',
            discipline:'',
            specialite:'',
          }
        }
        setCandidats(candidatsTampon)
        
      }
  
    },[filteredData])

    const handleExport = () => {
      if (candidats.length === 0) {
        alert('Aucun candidat à exporter');
        return;
      }
      exportToExcel(candidats);
    };
    
    
  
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

  const retourner=()=>{
     router.visit('/recrutementsuperieur/espace-administrateur/candidats', {
      method: 'get'
    })
  }

  useEffect(()=>{

    if(resultatactionmodificationcandidature){
      if(resultatactionmodificationcandidature=="echec"){
        //setIsModalOpenblocant(false)
        setIsModalOpen(false)
        notify_error_message("Echec de validation de la candidature")
        setDisabledButton(false);
      }else{
      
        //setIsModalOpenblocant(false)
        setIsModalOpen(false)
        notify_success_message(resultatactionmodificationcandidature)
        setDisabledButton(false);
      }
    }
    
  },[ candidatsinscrits , resultatactionmodificationcandidature])
  
  const ouvrirInformationcandidat=(candidat:NewsItem)=>{
    setData('idCandidat',candidat.id.toString())
    setNom(candidat.nom)
    setPrenoms(candidat.prenoms)
    setTelephone(candidat.telephone)
    setEmail(candidat.email)
    setSexe(candidat.sexe) 
    setCodecandidat(candidat.code)
    setPaysresidence(candidat.paysresidence?candidat.paysresidence.libelle:"")
    setLieuresidence(candidat.lieuresidence)
    setDatenaissance(candidat.datenaissance)
    setLieuresidence(candidat.lieunaissance)
    setNationalite(candidat.nationalite?candidat.nationalite.libelle:"");
    setNaturepieceidentite(candidat.naturepieceidentite?candidat.naturepieceidentite.libelle:"") 
    setNumeropiece(candidat.numeropiece);
    setSituationmatrimoniale(candidat.situationmatrimoniale?candidat.situationmatrimoniale.libelle:"")
    setTyperecrutement(candidat.typerecrutement?candidat.typerecrutement.libelle:"");
    setTyperecrutementCode(candidat.typerecrutement?candidat.typerecrutement.code:"");
    setEmploi(candidat.emploi?candidat.emploi.libelle:"")
    setMinistere_institutionorigine(candidat.ministereinstitutiondorigine)
    setMatricule(candidat.matricule);
    setDiplome(candidat.diplome);
    setThemesoutenance(candidat.themesoutenance)
    setDateobtentiondiplome(candidat.dateobtentiondiplome);
    setDatenominationemploiactuel(candidat.datenominationemploiactuel);
    setPaysobtentiondiplome(candidat.paysobtentiondiplome?candidat.paysobtentiondiplome.libelle:"");
    setEcoledelivrediplome(candidat.ecoledelivrediplome);
    setNombrepublication(candidat.nombrepublication);
    setEcoledelivrediplome(candidat.ecoledelivrediplome)
    setHandicap(candidat.handicap?candidat.handicap.libelle:"");
    setPhotocandidat(candidat.photocandidat?candidat.photocandidat.path:"");
    setCodestatutcandidature(candidat.statutcandidature?candidat.statutcandidature.code:"");

    let dossiers=[]
  
    let dossier_element={
      nom_personnalise:"",
      url_dossier:""
    }

    if(candidat.demandemanuscritecandidature){
      setDemandemanuscritecandidature_path(candidat.demandemanuscritecandidature.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.demandemanuscritecandidature.thumb_path
      dossier_element.url_dossier=candidat.demandemanuscritecandidature.url
      dossiers.push(dossier_element)
    }
  
    if(candidat.extraitactenaissance){
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.extraitactenaissance.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.extraitactenaissance.thumb_path
      dossier_element.url_dossier=candidat.extraitactenaissance.url
      dossiers.push(dossier_element)
    }
  
    if (candidat.certificatnationalite) {
       
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.certificatnationalite.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.certificatnationalite.thumb_path
      dossier_element.url_dossier=candidat.certificatnationalite.url
      dossiers.push(dossier_element)
  
    }
  
    if (candidat.cartecmu) {
       
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.cartecmu.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.cartecmu.thumb_path
      dossier_element.url_dossier=candidat.cartecmu.url
      dossiers.push(dossier_element)
  
    }
  
    if(candidat.casierjudiciaire){
       
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.casierjudiciaire.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.casierjudiciaire.thumb_path
      dossier_element.url_dossier=candidat.casierjudiciaire.url
      dossiers.push(dossier_element)
  
    }
  
    if (candidat.certificatdenonbegaiement) {
        
      let dossier_element={
          nom_personnalise:"",
          url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.certificatdenonbegaiement.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.certificatdenonbegaiement.thumb_path
      dossier_element.url_dossier=candidat.certificatdenonbegaiement.url
      dossiers.push(dossier_element)
  
    }
  
    if (candidat.curriculumvitae) {
       
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.curriculumvitae.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.curriculumvitae.thumb_path
      dossier_element.url_dossier=candidat.curriculumvitae.url
      dossiers.push(dossier_element)
        
    }
  
    if (candidat.photocopielegalisebac) {
        
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.photocopielegalisebac.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.photocopielegalisebac.thumb_path
      dossier_element.url_dossier=candidat.photocopielegalisebac.url
      dossiers.push(dossier_element)
  
    }
  
    if (candidat.photocopielegalisediplomepostbac) {
       
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.photocopielegalisediplomepostbac.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.photocopielegalisediplomepostbac.thumb_path
      dossier_element.url_dossier=candidat.photocopielegalisediplomepostbac.url
      dossiers.push(dossier_element)
  
    }
  
      
    if (candidat.photocopiecni) {
        
      let dossier_element={
          nom_personnalise:"",
          url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.photocopiecni.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.photocopiecni.thumb_path
      dossier_element.url_dossier=candidat.photocopiecni.url
      dossiers.push(dossier_element)
  
    }
      
    if(candidat.copiechaquepublicationscientifique){
        
      let dossier_element={
        nom_personnalise:"",
        url_dossier:""
      }
      setDemandemanuscritecandidature_path(candidat.copiechaquepublicationscientifique.thumb_path)
      setIsListedossiercandidat(true)
      dossier_element.nom_personnalise=candidat.copiechaquepublicationscientifique.thumb_path
      dossier_element.url_dossier=candidat.copiechaquepublicationscientifique.url
      dossiers.push(dossier_element)
  
    }
      
    setListe_postulations(candidat.inscription.postulations)

    setListe_dossier_candidat(dossiers)
      
    setIsLoadingData(true)
    setTimeout(() => {
      setIsLoadingData(false)
    }, 2000);

    setIsModalOpen(true)

  }

  const [isModalOpenblocant, setIsModalOpenblocant] = useState(false);

  const voirListecandidatsvalides=(periodefiltrecourant:string,dureetotalefiltrecourant:string,controleurfiltrecourant:string)=>{
    router.visit('/recrutementsuperieur/espace-administrateur/candidats/candidats-valides', {
      method: 'get',
      data: {
        periode: dureetotalefiltrecourant? dureetotalefiltrecourant : formatDateString(periodefiltrecourant),
        controleur:controleurfiltrecourant
      },
    })
  }

  const handlePeriodeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPeriodefiltre(value);
    voirListecandidatsvalides(value,"",controleurfiltre);
  };
  const handleDureetotaleChange=(e:any)=>{
    if(e.target.checked){
      setDisabledPeriodefiltre(true);
      setDureetotalefiltre("toute-la-periode");
      voirListecandidatsvalides("","toute-la-periode",controleurfiltre);
    }else{
      setDisabledPeriodefiltre(false);
      setDureetotalefiltre("");
      voirListecandidatsvalides(formatDateString(datecourante),"",controleurfiltre);
    }
  }

  const handleControleurChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setControleurfiltre(value);
    voirListecandidatsvalides(dureetotalefiltre?"":formatDateString(datecourante),dureetotalefiltre?dureetotalefiltre:"",value);
  };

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
                        <div className=" bg-white p-2 shadow-card rounded-lg flex items-center justify-center mb-4">
                        <FaUsers className="w-6 h-6 md:w-12 md:h-12 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                            RECRUTEMENT DU MESRS
                            </h3>
                            <p className="text-gray-400 text-sm">
                            Liste des candidats validés
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className="grid grid-cols-1 mb-8" >
                    <div className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>

                        <div className=' px-0 flex flex-row items-center justify-between '>
                            <a onClick={retourner} className=' text-red-500 font-bold font-arial mb-4 flex flex-row items-center justify-start text-[10px] cursor-pointer hover:text-red-600'> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={15} className=' -ml-2 ' /><ChevronsLeft size={15} className=' -ml-1.5 '/></span> Retour</a>
                        </div>
                        
                        <div className=' grid grid-cols-1 md:grid-cols-2 mb-6 '>
                            <div className=' flex flex-row items-center justify-start gap-3 '> 
                                <span className=' text-sm text-gray-800 font-normal '>Période</span> 
                                <TextInput
                                    id="nombrepublication"
                                    type="date"
                                    name="nombrepublication"
                                    //min={'2025-12-20'}
                                    //max={'2025-12-31'}
                                    disabled={disabledPeriodefiltre}
                                    value={formatDateString(periodefiltre)}
                                    required={true}
                                    placeholder='Entrer le nombre de publication'
                                    autoComplete='off'
                                    onChange={handlePeriodeChange}
                                    className={` mt-1 rounded-lg disabled:bg-gray-100 placeholder:text-gray-400 py-2 placeholder:text-sm text-sm w-1/2 font-medium border-1 border-gray-500 outline-none focus:ring-4 focus:ring-blue-300  `}    
                                                                 
                                />
                                <div>
                                    <label className=' text-sm text-gray-700 font-normal mr-2 '>Au total</label>
                                    <input
                                      type="checkbox"
                                      checked={checkedDureetotale}
                                      onChange={handleDureetotaleChange}
                                      className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-600 rounded mt-0"
                                    />
                                </div>
                            </div>
                            <div className=' flex flex-row items-center justify-end'>
                                <div className=' flex flex-row items-center justify-end gap-2 '>
                                    <span className=' text-sm text-gray-800 font-normal '>Contrôleur </span> 
                                    <select
                                    id="controleur"
                                    value={controleurfiltre}
                                    name='controleur'
                                    onChange={handleControleurChange}
                                    required={true}
                                    className={` mt-1 rounded-lg placeholder:text-gray-400 py-2 placeholder:text-sm text-sm border-1 border-gray-500 outline-none focus:ring-4 focus:ring-blue-300  `}
                                  >
                                    <option value={"tous"}> <span className=' text-gray-100 text-sm' > -- Veuillez sélectionner -- </span> </option>
                                    {
                                      controleurs.map((controleur, index)=>(
                                         <option key={index} value={controleur.code}> <span className=' text-gray-100 text-sm' > {controleur.nom+" "+controleur.prenoms} </span> </option>
                                      ))
                                    }
                                  </select>

                                </div>
                               
                            </div>
                        </div>
                        <h3 className=" text-[10px] md:text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            LISTE DES CANDIDATS VALIDES - <span className=' text-red-500 font-extrabold '> {candidatsinscrits.length} CANDIDATS </span>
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
                                    placeholder={"Rechercher par Num. Candidat ou Nom ou Prénoms"}
                                    className="w-full bg-gray-100 pl-10 pr-4 py-1.5 placeholder:text-sm placeholder:text-gray-400 text-[14px] font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-200 focus:border-transparent"
                                    value={searchTerm}
                                    //onChange={(e) => {
                                    //setSearchTerm(e.target.value);
                                    //setCurrentPage_table(1);
                                    //}}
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
                                  disabled={candidats.length === 0}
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
                                        className="px-2 py-2 w-14 border border-gray-200 text-center font-arial text-[11px] font-[700] text-gray-900 hover:bg-gray-200 tracking-wider cursor-pointer "
                                        style={{ width: '8%' }}
                                        >
                                        {'Image'}
                                        </th>

                                        <th
                                        className="px-2 py-2 w-25 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider hover:bg-gray-200 cursor-pointer "
                                        onClick={() => handleSort('numerocandidat')}
                                        style={{ width: '13%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Num.Candidat'}
                                            {getSortIcon('numerocandidat')}
                                        </div>
                                        </th>

                                        <th
                                        className="px-2 py-1 w-20 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        onClick={() => handleSort('nom')}
                                        style={{ width: '12%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Nom Prénoms'}
                                            {getSortIcon('nom')}
                                        </div>
                                        </th>

                                        <th 
                                        className="px-2 py-1 w-16 border border-gray-200 text-center font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        onClick={() => handleSort('sexe')}
                                        style={{ width: '8%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Genre'}
                                            {getSortIcon('sexe')}
                                        </div>
                                        </th>

                                        <th 
                                        className="px-2 py-1 w-20 border border-gray-200 text-left font-arial text-[11px] font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        style={{ width: '10%' }}
                                        >
                                        <div className="flex items-left">
                                            {'Pays/ Lieu residence'}
                                        </div>
                                        </th>
                                        <th 
                                        className="px-2 py-2 border border-gray-200 text-left font-arial text-[11px] font-[700] w-22 text-gray-900 tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
                                        style={{ width: '12%' }}
                                        >
                                        <div className="flex items-left">
                                            {'Nature & Numéro pièce identité'}
                                        </div>
                                        </th>
                                        <th
                                        className="px-2 py-1 text-left border border-gray-200 font-arial text-[11px] font-[700] w-22 text-gray-900 tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                        style={{ width: '10%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Date & Lieu naissance'}
                                        </div>
                                        </th>
                                        <th
                                        className="px-2 py-1 text-left border border-gray-200 text-[11px] w-20 font-arial font-[700] text-gray-900 tracking-wider cursor-pointer hover:bg-gray-300 transition-colors"
                                        style={{ width: '10%' }}
                                        >
                                        <div className="flex items-center">
                                            {'Type recrutement'}
                                        </div>
                                        </th>
                                        <th colSpan={2} className="px-2 py-2 text-left border border-gray-200 font-arial text-[11px] font-[700] text-gray-900 hover:bg-gray-300 tracking-wider"
                                        style={{ width: '13%' }}
                                        >
                                        Validation controleur/ Admin
                                        </th>

                                    </tr>

                                    </thead>

                                    <tbody className="bg-white divide-y divide-gray-200">
                                    {paginatedData.map((item, index) => (
                                        <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-center font-medium text-gray-900 text-wrap " title={item.nom}>
                                            {index+1}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border uppercase ">
                                            <div className="text-sm text-gray-900  overflow-hidden" >
                                            {
                                                item.photocandidat ?
                                                <img src={`/storage/${item.photocandidat?item.photocandidat.path:""}`} alt={"image"} className="w-14 h-14 object-fill rounded-sm shadow-sm mx-auto" />
                                                :
                                                <div></div>
                                            }
                                            
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-blue-700 hover:text-blue-800 whitespace-nowrap font-bold">
                                            <button className=' bg-white border-none outline-none hover:underline ' onClick={()=>ouvrirInformationcandidat(item)}>{item.numerocandidat}</button>
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border uppercase ">
                                            <div className="text-[10px] text-gray-800 whitespace-break-spaces font-normal ">
                                            {item.nom+" "+item.prenoms}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-gray-900 whitespace-nowrap font-normal ">
                                            {item.sexe}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-[10px] w-[4rem] text-gray-900 whitespace-break-spaces font-normal ">
                                            {item.paysresidence?item.paysresidence.libelle:""}/ {item.lieuresidence}
                                            </div>
                                        </td>
                                        <td className="px-2 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-gray-900 whitespace-break-spaces">
                                            {item.naturepieceidentite?item.naturepieceidentite.libelle:""} {item.numeropiece}
                                            </div>
                                        </td>
                                        <td className="px-2 py-2 border-gray-200 border ">
                                            <div className="text-[10px] text-gray-900 whitespace-break-spaces">
                                            {formatFrenchDate(item.datenaissance)} à {item.lieunaissance}
                                            </div>
                                        </td>
                                        
                                        <td className="px-2 py-1 border-gray-200 border uppercase ">
                                            <div className="text-[10px] text-gray-900 whitespace-normal">
                                            {item.typerecrutement?item.typerecrutement.libelle:""}
                                            </div>
                                        </td>
                                        <td className="pl-2 pr-4 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-gray-900 w-[4rem] ">
                                              <span className=' '> 
                                              
                                              {
                                                item.inscription && item.inscription.postulations.map((item, index)=>(
                                                  <div className=' flex flex-row items-center justify-start ' key={index} >
                                                  {
                                                    ( item.statutcandidature && (item.statutcandidature.code=="INSCRIT" || item.statutcandidature.code=="VALIDERCONTROLEUR" || item.statutcandidature.code=="VALIDERADMIN" || item.statutcandidature.code=="REINITIALISERADMIN" ) ) &&
                                                    <span className=' font-normal font-arial text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                  }
                                                  {
                                                    ( item.statutcandidature && (item.statutcandidature.code=="VALIDERCONTROLEUR" || item.statutcandidature.code=="VALIDERADMIN" || item.statutcandidature.code=="REINITIALISERADMIN" ) ) &&
                                                    <div className=' flex flex-row items-center justify-start'>
                                                      <span className=' font-bold font-arial text-green-700 text-[12px] '>
                                                        VALIDER
                                                      </span>
                                                    </div>
                                                  }
                                                  {
                                                    ( item.statutcandidature  && ( item.statutcandidature.code=="REJETERCONTROLEUR" || item.statutcandidature.code=="REJETERADMIN" ) ) &&
                                                    <div className=' flex flex-row items-center '>
                                                        <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                        <span className=' font-bold font-arial text-red-600 text-[12px] '> 
                                                          REJETER
                                                        </span>
                                                    </div>
                                                  }
                                                  </div>
                                                ))
                                              }
                                              
                                              </span>
                                            </div>
                                        </td>
                                        <td className=" pl-2 pr-4 py-1 border-gray-200 border ">
                                            <div className="text-[10px] text-gray-900 whitespace-nowrap w-[4rem] ">
                                                <span className='' >                                 
                                                  {
                                                    item.inscription && item.inscription.postulations.map((item, index)=>(
                                                      <span key={index} >
                                                        {
                                                          ( item.statutcandidature && (item.statutcandidature.code=="INSCRIT" || item.statutcandidature.code=="VALIDERCONTROLEUR" || item.statutcandidature.code=="REJETERCONTROLEUR" || item.statutcandidature.code=="REINITIALISERADMIN" ) ) &&
                                                          <span className=' font-bold font-arial text-[12px] '>
                                                            <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                          </span>
                                                        }
                                                        {
                                                          ( item.statutcandidature && (item.statutcandidature.code=="VALIDERADMIN") ) &&
                                                            <div className=''>                                                                  
                                                              <span className=' flex flex-row items-center justify-start'>
                                                                <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                                <FaCheckCircle color='green' size={12} />
                                                              </span>
                                                              <span className=' font-bold font-arial text-green-700 text-[12px] '>
                                                                VALIDER
                                                              </span>
                                                                                          
                                                            </div>
                                                        }
                                                        {
                                                          ( item.statutcandidature && item.statutcandidature.code=="REJETERADMIN" ) &&
                                                            <div className=' flex flex-col '>
                                                              <span className=' flex flex-row items-center justify-start'>
                                                                <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                                <HiOutlineBan color='red' size={15} />
                                                              </span>
                                                              <span className=' font-bold font-arial text-red-600 text-[12px] '> 
                                                                REJETER
                                                              </span>
                                                            </div>
                                                        }
                                                      </span>
                                                    ))
                                                  }
                                                                                          
                                                </span>
                                            </div>
                                        </td>
                                                            
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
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

            <ModalCandidat
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title="RECRUTEMENT DU MESRS - INFORMATIONS" 
            >
              {
                isLoadingData?
                  <BlueSpinner />
                :
                <div className=' '>
                  
                  <div className=' grid grid-cols-1 md:grid-cols-2 gap-2'>
                    <div className=' pl-2 md:pl-12 '>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Nom : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {nom} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Prenoms : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {prenoms} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Email : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium '> {email} </span>
                      </div>  

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Telephone : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {telephone} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Genre : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {sexe} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Pays de residence : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium '> {paysresidence} </span>
                      </div>

                      <div className=' flex flex-row items-start justify-start gap-2 mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Lieu de residence : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {lieuresidence} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Date de naissance : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {datenaissance?formatFrenchDate(datenaissance):""} </span>
                      </div>

                      <div className=' mb-3 inline-flex gap-2 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Nationalite : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium '> {nationalite} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase '> Nature de la piece : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {naturepieceidentite} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Situation matrimoniale : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {situationmatrimoniale} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Type de recrutement : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {typerecrutement} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Matricule : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {matricule} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Ministere ou institution d'origine : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {ministere_institutionorigine} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Emplois : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {emploi} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Date d'effet de la nomination dans l'emplois : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase'> {datenominationemploiactuel?formatFrenchDate(datenominationemploiactuel):"" } </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Theme de Soutenance : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {themesoutenance} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Universite ayant delivre le diplome : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {ecoledilivrediplome} </span>
                      </div>

                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> Date d'obtention du diplome : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {dateobtentiondiplome?formatFrenchDate(dateobtentiondiplome):""} </span>
                      </div>
                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '>  PAYS D'OBTENTION DU DIPLOME : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium '> {paysobtentiondiplome} </span>
                      </div>
                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-medium uppercase  '> NOMBRE DE PUBLICATION : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {nombrepublication} </span>
                      </div>
                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> TYPE DU DIPLOME : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {'DOCTORAT THESE UNIQUE'} </span>
                      </div>
                      <div className=' mb-3 '>
                        <label className=' text-sm md:text-[16px] text-gray-800 font-normal uppercase  '> HANDICAP : </label>
                        <span className=' text-sm md:text-[16px] text-[#FFAC1C] font-medium uppercase '> {handicap?handicap:"Non"} </span>
                      </div>
                          
                    </div> 

                    <div  className=' pr-2 md:pr-12 '>

                      <div className=" flex justify-center ">

                        {/* Aperçu de l'image */}
                        {
                        photocandidat ?
                          <div className=" h-[14rem] w-[14rem]  rounded-lg  ">
                            <img 
                              src={`/storage/${photocandidat}`}
                              alt="photo candidat"
                              className="w-full h-full object-fill rounded-lg shadow-sm "
                            />
                          </div>
                          :
                          <div className=" h-[12rem] w-[11rem]  rounded-lg  ">
                                                          
                          </div>
                        }
                                                      
                      </div>
                      <h2 className=' text-lg md:text-lg text-green-700 uppercase text-start font-bold font-arial mb-1 mt-8 '>Liste des dossiers du candidat</h2>
                                                    
                      {
                        ( isListedossiercandidat && liste_postulations.length>0) &&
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
                                  <tr key={index} className=' bg-gray-100 even:bg-white rounded-bl-lg rounded-br-lg '>
                                    <td className=' py-1 px-2 w-[4rem] text-center border border-gray-300 '> {index+1} </td>
                                    <td className=' py-1 px-2 text-red-400 hover:text-red-500 hover:underline text-sm font-medium cursor-pointer border border-gray-300 ' > 
                                      <a href={`/recrutementsuperieur/dossier-candidat/${item.url_dossier}`} target='_blank' className=' text-sm text-red-500 hover:text-red-600 hover:underline mb-1 font-semibold cursor-pointer '> {item.nom_personnalise} </a>
                                    </td>
                                  </tr>
                                ))
                              }                
                            </tbody>
                        </table>                        
                      }      
                      

                    </div>

                  </div>

                  <div className=' section-validation-candidat  mx-12 mt-2 mb-6 shadow-sm rounded-sm '>
                    
                    {
                    liste_postulations.map((postulation,index)=>(

                    <div key={index} className=' border border-gray-500 '>
                      <div className=' flex flex-row items-center justify-start gap-2 p-2 md:p-4 flex-wrap '>

                        <h2 className=' text-lg md:text-lg text-green-700 uppercase text-start font-[600] font-arial mr-6 '>Postulation 1</h2>
                        <div className=' panel-boutons flex flex-row items-center justify-start gap-2 flex-wrap '>
                          {
                            ( postulation.statutcandidature.code=="INSCRIT" || postulation.statutcandidature.code=="VALIDERCONTROLEUR" || postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                            <a href={`/espaceadministrateur/imprimerFicheinscription/${postulation.id}`} className=' border border-[#FFAC1C] cursor-pointer focus:ring-4 focus:ring-[#f1d096] py-2 px-1 text-[#f09c0b] hover:bg-[#FFAC1C] hover:text-black rounded-sm font-bold shadow-sm text-[10px] uppercase flex flex-row items-center gap-1 '> <BsFileEarmarkPdf size={15} /> Fiche d'inscription </a>
                          }
                          {
                            ( postulation.statutcandidature.code=="VALIDERCONTROLEUR" || postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                            <a href={`/espaceadministrateur/imprimer_recepissededepot/${postulation.id}`} className={" bg-white text-xs max-w-40 text-blue-600 px-1 py-2 rounded-lg font-bold focus:ring-4 focus:ring-blue-400 inline-flex items-center justify-center gap-1 "} > <BsFileEarmarkPdf size={15} /> Récépissé de depôt </a>
                          }
                          {
                            ( postulation.statutcandidature.code=="VALIDERCONTROLEUR" || postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                            <a href={`/espaceadministrateur/imprimerFichecandidature/${postulation.id}`} className=' border border-gray-400 focus:ring-4 focus:ring-gray-300 text-gray-700 cursor-pointer hover:text-white hover:bg-gray-700 font-bold py-2 px-1 rounded-sm shadow-sm text-[10px] uppercase flex flex-row items-center gap-1 '> <BsFileEarmarkPdf size={15} /> Fiche de candidature </a>
                          }
                        </div>
                        
                      </div>
                      <div className=' statut-postulation border-b border-gray-300 mx-4 py-2 mb-4 pb-4 '>
                        <h2 className=' text-sm md:text-lg text-left text-gray-600 font-extrabold uppercase font-arial ' >Statut de la postulation</h2>
                        <h2 className=' text-sm md:text-[14px] text-left text-gray-600 font-extrabold mt-2 uppercase font-arial flex flex-row items-center justify-start gap-1 '>
                          <span> 
                            <span> Contrôleur : </span> 
                            {
                              ( postulation.statutcandidature.code=="VALIDERCONTROLEUR" || postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                              <span className=' text-green-700'>VALIDER</span> 
                            }
                            {
                              ( postulation.statutcandidature.code=="REJETERCONTROLEUR" || postulation.statutcandidature.code=="REJETERADMIN" ) &&
                              <span className=' text-red-700'>REJETER</span> 
                            }
                          </span> / 
                          <span className=' flex flex-row items-center gap-1 '> 
                            <span> Administrateur : </span>  
                            {
                              ( postulation.statutcandidature.code=="VALIDERADMIN" ) &&
                              <span className=' text-green-700 flex flex-row items-center justify-start gap-1 '> <FaCheckCircle /> VALIDER </span>
                            }
                            {
                              ( postulation.statutcandidature.code=="REJETERADMIN" ) &&
                              <span className=' text-red-700 flex flex-row items-center gap-1'> <HiOutlineBan size={15} />REJETER</span> 
                            }
                          </span> 
                        </h2>
                      </div>
                      <div className=' informations-postulation px-4 '>

                        <div className=' flex flex-col items-start justify-start gap-2 mb-1 '>

                          <div className=' flex flex-row items-start justify-start gap-2 mb-0 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Type de concours : </label>
                            <div className=' text-sm md:text-lg text-[#f99f02] font-medium uppercase '> {postulation.typeconcours.libelle} </div>
                          </div>

                          <div className=' flex flex-row items-start justify-start gap-2 mb-0 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Domaine reesao : </label>
                            <div className=' text-sm md:text-lg text-[#f99f02] font-medium uppercase '> {postulation.domainereesao.libelle} </div>
                          </div>

                          <div className=' flex flex-row items-start justify-start gap-2 mb-0 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Discipline : </label>
                            <div className=' text-sm md:text-lg text-[#f99f02] font-medium uppercase '> {postulation.discipline?postulation.discipline.libelle:""} </div>
                          </div>

                          <div className=' flex flex-row items-start justify-start gap-2 mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Specialite : </label>
                            <div className=' text-sm md:text-lg text-[#f99f02] font-medium uppercase '> {postulation.specialite?postulation.specialite.libelle:""} </div>
                          </div>

                        </div>
                          
                      </div>

                      <div className=' formulaire-validation px-4 '>
                        <div className=' boutons-valider-reinitialiser flex flex-row items-center justify-start gap-2 '>
                          
                          {
                            ( postulation.statutcandidature.code=="VALIDERADMIN" || postulation.statutcandidature.code=="REJETERADMIN" ) ?
                              <button disabled={true} type='button' className= {` py-1 px-2 text-white cursor-not-allowed hover:bg-green-600 hover:text-white border border-green-500 focus:ring-4 focus:ring-green-300 bg-green-500  rounded-sm font-bold shadow-sm text-sm flex flex-row items-center gap-1 } `} > <FaCheck size={12} /> Valider </button>
                            :
                            <button disabled={false} onClick={() => validerPostulation(postulation) } type='button' className= {` py-1 px-2 text-white  hover:bg-green-600 hover:text-white border border-green-500 focus:ring-4 focus:ring-green-300 bg-green-500  rounded-sm font-bold shadow-sm text-sm flex flex-row items-center gap-1 `} > <FaCheck size={12} /> Valider </button>
                          }

                          <button onClick={()=>reinitialiserPostulation(postulation)} type='button' className={` border border-blue-600 text-white focus:ring-blue-400 bg-blue-600 hover:text-white hover:bg-blue-700 focus:ring-4  font-bold py-1 px-2 rounded-sm shadow-sm text-sm flex flex-row items-center gap-1 `} > <FaUndo size={12} /> Réinitialiser </button>
                        
                        </div>
                        <form onSubmit={handleSubmit} className=' bouton-rejeter py-8  '>
                          <div>
                            <input name={`codepostulation`} ref={inputElement} type='hidden'  value={postulation.id} id='codepostulation' />
                            {
                              (index+1)==1 && 
                              <Textarea required={true} name={`messagerejet${index+1}`} value={formData.messagerejet1} onChange={handleMessagerejetChange} className=' focus:ring-4 focus:ring-blue-300 '></Textarea>
                            }
                            {
                              (index+1)==2 && 
                              <Textarea required={true} name={`messagerejet${index+1}`} value={formData.messagerejet2} onChange={handleMessagerejetChange} className=' focus:ring-4 focus:ring-blue-300 '></Textarea>
                            }
                            <button type='submit' className= {` border border-red-700 focus:ring-4 focus:ring-red-400 mt-3 text-white bg-red-700 hover:text-white hover:bg-red-800 font-bold py-1 px-2 rounded-sm shadow-sm text-sm flex flex-row items-center gap-1 `} > <HiOutlineBan size={15} /> Rejeter </button>
                          </div>
                        </form>
                      </div>

                    </div>
                    ))
                    }

                  </div>   

                </div>

              }
              
            </ModalCandidat>

            <ModalBlocant
              isOpen={isModalOpenblocant}
              onClose={() => setIsModalOpenblocant(false)}
              title={titremodal}
            >
              <p className="mb-4 text-lg text-gray-700 font-medium text-center mt-3">
                {textemodal}
              </p>
              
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