import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, FileDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsArrowDown, BsArrowUp, BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsPencilSquare } from 'react-icons/bs';
import { FaChartBar, FaCheck, FaCheckCircle, FaDatabase, FaDownload, FaFolder, FaHome, FaPencilAlt, FaUsers } from 'react-icons/fa';
import { FaHouse } from "react-icons/fa6";
import { FaFilePen } from 'react-icons/fa6';
import FootermainRecrutement from '@/Layouts/FootermainRecrutementLayout';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import CarouselEspacecandidat from '@/Layouts/CarouselEspacecandidatLayout';
import { formatFrenchDate } from '@/utils/FonctionUtils';
import { HiOutlineBan } from 'react-icons/hi';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';
import { exportToExcel } from '@/utils/ExcelExport';
import { Candidat } from '@/types/candidat';

interface PropsEspaceStatistique{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  candidatsinscrits:NewsItem[],

  specialite_trouve:Specialite,
  discipline_trouve:Discipline,
  domainereesao_trouve:Domainereesao,
  typeconcours_trouve:Typeconcours,

  type_concours_request:string,
  domaine_reesao_request:string,
  discipline_request:string,
  specialite_request:string,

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
    photocandidat:Photocandidat_data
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

interface Typeconcours{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Naturepiece {
  id:number;
  code: string;
  libelle: string;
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
  domainereesao:Domainereesao;
  discipline:Discipline;
  specialite:Specialite;
  grade:Grade;
  photocopiecni:Photocandidat_data;
  inscription:Inscription_,
}

interface Handicap{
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
interface Situationmatrimoniale{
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

type SortOrder = 'asc' | 'desc';
type SortField = keyof NewsItem | null;

export default function Index({specialite_trouve , discipline_trouve ,domainereesao_trouve, typeconcours_trouve, type_concours_request , domaine_reesao_request ,discipline_request, specialite_request,  utilisateurConnecte , currentPage , sessionrecrutement , typeconcours , candidatsinscrits }:PropsEspaceStatistique) {

    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    const [candidats, setCandidats] = useState<Candidat[]>([]);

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

      const [searchTerm, setSearchTerm] = useState('');
      const [sortField, setSortField] = useState<SortField>(null);
      const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
      const [currentPage_table, setCurrentPage_table] = useState(1);
      const [itemsPerPage, setItemsPerPage] = useState(100);

    // Filtrage des données
      const filteredData = useMemo(() => {
        return  candidatsinscrits.filter(item =>
          ( item.nom && item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
          ( item.prenoms && item.prenoms.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
          ( item.numerocandidat && item.numerocandidat.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
          ( item.numerocandidat && item.numerocandidat.toLowerCase().includes(searchTerm.toLowerCase()) ) ||
          ( item.inscription && item.inscription.postulations.filter(post=>{
            post.statutcandidature && post.statutcandidature.libelle.toLowerCase().includes(searchTerm.toLowerCase())
          }) ) 
        );
      }, [candidatsinscrits, searchTerm]);
      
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
    
       
    const { data, setData, post, errors, processing , reset } = useForm<{
        typeconcours:string,
        domainereesao:string,
        discipline:string,
        specialite:string, 
    }>({
        typeconcours:'',
        domainereesao:'',
        discipline:'',
        specialite:'',
    });

    const [checkedCandidat, setCheckedCandidat]=useState(true);
    const [checkedPostulation, setCheckedPostulation]=useState(false);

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
      setIsOpenTypeconcours(false)
      setSearchTypeconcours('')
      setSearchTermTypeconcours('')
    };

    const handleSelectDomainereesao = (domainereesao: Domainereesao) => {
      setDisciplines(domainereesao.disciplines)
      setSelectedDomainereesao(domainereesao)
      setSearchDomainereesao('')
      setSearchTermDomainereesao('')
    };

    const handleSelectDiscipline = (discipline: Discipline) => {
      setSelectedDiscipline(discipline)
      setIsOpenDisciplines(false)
      setSearchDiscipline('')
      setSearchTermDiscipline('')
    };

    const handleSelectSpecialite = (specialite: Specialite) => {
      setSelectedSpecialite(specialite)
      //setData('specialite', specialite.toString())
      setIsOpenSpecialites(false)
      setSearchSpecialite('')
      setSearchTermSpecialite('')
    };

    useEffect(()=>{

      if (typeconcours_trouve) {
        setSelectedTypeconcours(typeconcours_trouve)
        setDomainereesaos(typeconcours_trouve.domainereesaos)
      }
      if (domainereesao_trouve) {
        setSelectedDomainereesao(domainereesao_trouve)
        setDisciplines(domainereesao_trouve.disciplines)
      }
      if (discipline_trouve) {
        setSelectedDiscipline(discipline_trouve)
        setSpecialites(discipline_trouve.specialites)
      }
      if (typeconcours_trouve) {
        setSelectedTypeconcours(typeconcours_trouve)
      }

    },[candidatsinscrits, type_concours_request , domaine_reesao_request , discipline_request , specialite_request ])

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

    const visualiserstatistiques=()=>{
      if (selectedTypeconcours) {
        router.visit('/recrutementsuperieur/espace-administrateur/statistiques', {
          method: 'get',
          data: {
            type_concours: selectedTypeconcours?selectedTypeconcours.code:"",
            domaine_reesao: selectedDomainereesao?selectedDomainereesao.code:"",
            discipline:selectedDiscipline?selectedDiscipline.code:"",
            specialite:selectedSpecialite?selectedSpecialite.code:"",
          },
        })
      }
      
    }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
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
                        <div className=" bg-white p-4 shadow-card rounded-lg flex items-center justify-center mb-4">
                          <FaDatabase className="w-6 h-6 md:w-10 md:h-10 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                              Statistiques
                            </h3>
                            <p className="text-gray-400 text-sm">
                              Candidats 
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className="grid grid-cols-1 mb-8" >
                    <div className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Visualiser les statistiques
                        </h3>
                        <div className=' grid grid-cols-1 md:grid-cols-4 gap-4 '>
                          
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Type de concours <span className=' text-red-500 '>*</span> </label>
                                <div className="relative mt-1" ref={dropdownTypeconcoursRef} >
                                    {/* Input principal */}
                                    <input
                                        type="text"
                                        id='typeconcours'
                                        value={selectedTypeconcours?.libelle?selectedTypeconcours?.libelle:""}
                                        onClick={() => setIsOpenTypeconcours(!isOpenTypeconcours)}
                                        placeholder="Sélectionnez un type de concours"    
                                        //required={true}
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
                                        className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenTypeconcours ? 'rotate-180' : '' }`}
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
                            <div>
                                    <label className=' text-sm font-semibold text-gray-500 '> Domaine REESAO <span className=' text-red-500 '>*</span> </label>
                                    <div className="relative mt-1" ref={dropdownDomainereesaoRef} >
                                      {/* Input principal */}
                                      <input
                                          type="text"
                                          value={selectedDomainereesao?.libelle?selectedDomainereesao?.libelle:""}
                                          onClick={() => setIsOpenDomainereesaos(!isOpenDomainereesaos)}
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
                                          className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenDomainereesaos ? 'rotate-180' : '' }`}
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
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Discipline <span className=' text-red-500 '>*</span> </label>
                                <div className="relative" ref={dropdownDisciplineRef} >
                                    {/* Bouton principal */}
                                    <input
                                        type="text"
                                        value={selectedDiscipline?.libelle?selectedDiscipline?.libelle:""}
                                        onClick={() => setIsOpenDisciplines(!isOpenDisciplines)}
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
                                        className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenDisciplines ? 'rotate-180' : '' }`}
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

                                          {/* Liste des disciplines */}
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
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Spécialité <span className=' text-red-500 '>*</span> </label>
                                <div className="relative" ref={dropdownSpecialiteRef} >
                                    {/* Bouton principal */}
                                    <input
                                        type="text"
                                        value={selectedSpecialite?.libelle?selectedSpecialite?.libelle:""}
                                        onClick={() => setIsOpenSpecialites(!isOpenSpecialites)}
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
                                          className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenSpecialites ? 'rotate-180' : '' }`}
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

                        <div className=' grid grid-cols-1 pt-4  '>
                            <button 
                            type="button" 
                            //disabled={isLoading}
                            onClick={()=>visualiserstatistiques()}
                            className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-blue-400 rounded-lg text-sm text-center py-2  mb-0"
                            >
                                <FaChartBar className=" w-4 h-4 " />
                                Visualiser
                            </button>
                        </div>

                    </div>

                    <div className="grid grid-cols-1 mb-16 " >
                        <div className='p-6 rounded-sm border border-gray-100 bg-white'>
                        <h3 className=" text-[10px] md:text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            LISTE DES CANDIDATS - <span className=' text-red-500 font-extrabold '> {candidatsinscrits.length} CANDIDATS </span>
                        </h3>

                        <div className=" mb-8 ">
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
                                            <button className=' bg-white border-none outline-none hover:underline ' >{item.numerocandidat}</button>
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
                                                  <span key={index} >
                                                  {
                                                    ( item.statutcandidature && ( item.statutcandidature.code=="INSCRIT" )  ) &&
                                                    <span className=' font-bold font-arial text-[12px] '>
                                                      <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                    </span>
                                                  }
                                                  {
                                                    ( item.statutcandidature && (item.statutcandidature.code=="VALIDERCONTROLEUR" || item.statutcandidature.code=="VALIDERADMIN" || item.statutcandidature.code=="REINITIALISERADMIN" ) ) &&
                                                    <div className=' flex flex-row items-center justify-start'>
                                                      <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
                                                      <span className=' font-bold font-arial text-green-700 text-[12px] '>
                                                        VALIDER
                                                      </span>
                                                    </div>
                                                  }
                                                  {
                                                    ( item.statutcandidature && (item.statutcandidature.code=="REJETERCONTROLEUR" || item.statutcandidature.code=="REJETERADMIN")  ) &&
                                                    <div className=' flex flex-row items-center '>
                                                        <span className=' font-normal text-[12px] text-gray-600 mr-1 '> {item.typeconcours.abreviation} </span>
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

            </div>
            <FootermainEspacecompte />
          </div>
        </main>
      </div>
    </div>
  );
}