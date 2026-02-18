import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu , Check, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, CircleCheckBig } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, useForm, usePage } from '@inertiajs/react';
import { FaCheck, FaCog, FaDatabase, FaDownload, FaFolder, FaGraduationCap, FaHome, FaPencilAlt, FaUserFriends, FaUsers } from 'react-icons/fa';
import { FaHouse, FaListUl } from "react-icons/fa6";
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsParametre{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  specialites:Specialite[],
  disciplines:Discipline[],
  domainereesaos:Domainereesao[],
  concours:Concours[],
  resultat_enregistrement_parametrage_specialite:string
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

interface Concours{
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

interface Typeconcours{
  id:number;
  libelle:string;
  code:string;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
}

interface Option {
  value: string;
  label: string;
}

interface MultiSelectProps {
    options: Option[];
    selectedValues: string[];
    onChange: (selectedValues: string[]) => void;
    placeholder?: string;
    maxHeight?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({
        options,
        selectedValues,
        onChange,
        placeholder = " -- Veuillez sélectionner -- ",
        maxHeight = "200px"
        }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleToggleOption = (value: string) => {
        if (selectedValues.includes(value)) {
        onChange(selectedValues.filter(v => v !== value));
        } else {
        onChange([...selectedValues, value]);
        }
    };

    const handleRemoveOption = (value: string, e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(selectedValues.filter(v => v !== value));
    };


  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className="min-h-[40px] w-full border border-gray-500 rounded-lg focus:ring-blue-400 focus:ring-4 px-3 py-1 bg-white cursor-pointer flex items-center justify-between focus-within:ring-4 focus-within:ring-blue-400 "
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-wrap gap-1 flex-1 min-h-[24px]">
          {selectedValues.length === 0 ? (
            <span className="text-gray-400 py-1 text-sm ">{placeholder}</span>
          ) : (
            selectedValues.map(value => {
              const option = options.find(opt => opt.value === value);
              return (
                <span
                  key={value}
                  className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm"
                >
                  {option?.label || value}
                  <button
                    onClick={(e) => handleRemoveOption(value, e)}
                    className="hover:bg-blue-200 rounded-full p-0.5"
                  >
                    <X size={12} />
                  </button>
                </span>
              );
            })
          )}
        </div>
        <ChevronDown
          size={20} 
          className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
          <div className="p-2 border-b border-gray-200">
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-600 rounded-md "
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-2 text-gray-500">Aucune option trouvée</div>
            ) : (
              filteredOptions.map(option => (
                <div
                  key={option.value}
                  className={`px-3 py-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between ${
                    selectedValues.includes(option.value) ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => handleToggleOption(option.value)}
                >
                  <span className={selectedValues.includes(option.value) ? 'text-blue-600 font-medium' : ''}>
                    {option.label}
                  </span>
                  {selectedValues.includes(option.value) && (
                    <Check size={16} className="text-blue-600" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , typeconcours , disciplines , specialites , concours , domainereesaos, resultat_enregistrement_parametrage_specialite }:PropsParametre) {

    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
    const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
    const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);

    const { data, setData, post, errors, processing , reset } = useForm<{
      enregistrement:string,
      discipline:string,
      specialites:string[],
      domainereesaos:string[],
      disciplines:string[],
      domainereesao:string,
      concours:string,
    }>({
      enregistrement:"",
      discipline:'',
      domainereesao:"",
      concours:"",
      specialites:[],
      domainereesaos:[],
      disciplines:[],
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

    const [specialitesTampon, setSpecialitesTampon]=useState<Specialite[]>([])
    const [domainereesaosTampon, setDomainereesaosTampon]=useState<Domainereesao[]>([])
    const [disciplinesTampon, setDisciplinesTampon]=useState<Discipline[]>([])
 
    const [specialiteOptions, setSpecialiteOptions]=useState<Option[]>([]);
    const [selectedSpecialites, setSelectedSpecialites] = useState<string[]>([]);

    const [domainereesaoOptions, setDomainereesaoOptions]=useState<Option[]>([]);
    const [selectedDomainereesaos, setSelectedDomainereesaos] = useState<string[]>([]);

    const [disciplineOptions, setDisciplineOptions]=useState<Option[]>([]);
    const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);

    useEffect(()=>{
      setData('specialites',selectedSpecialites)
    },[selectedSpecialites])
    useEffect(()=>{
      setData('domainereesaos',selectedDomainereesaos)
    },[selectedDomainereesaos])
    useEffect(()=>{
      setData('disciplines',selectedDisciplines)
    },[selectedDisciplines])

    const [searchDiscipline, setSearchDiscipline]=useState('');
    const [searchTermDiscipline, setSearchTermDiscipline ]=useState('');
    const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | null>(null);
    const [isOpenDisciplines, setIsOpenDisciplines] = useState(false);
    const dropdownDisciplineRef = React.useRef<HTMLDivElement>(null);

    const [searchDomainereesao, setSearchDomainreesao]=useState('');
    const [searchTermDomainereesao, setSearchTermDomainereesao ]=useState('');
    const [selectedDomainereesao, setSelectedDomainereesao] = useState<Domainereesao | null>(null);
    const [isOpenDomainereesaos, setIsOpenDomainereesaos] = useState(false);
    const dropdownDomainereesaoRef = React.useRef<HTMLDivElement>(null);

    const [searchConcours, setSearchConcours]=useState('');
    const [searchTermConcours, setSearchTermConcours ]=useState('');
    const [selectedConcours, setSelectedConcours] = useState<Concours | null>(null);
    const [isOpenConcours, setIsOpenConcours] = useState(false);
    const dropdownConcoursRef = React.useRef<HTMLDivElement>(null);

    useEffect(()=>{
             
        if(specialitesTampon){
            
            let epreuveTampon=[]
            let valuesTampon={
                value:'',
                label:''
            }
            for (let index = 0; index < specialitesTampon.length; index++) {
                valuesTampon.value=specialitesTampon[index].id.toString()
                valuesTampon.label=specialitesTampon[index].libelle
                epreuveTampon.push(valuesTampon)
                valuesTampon={
                  value:'',
                  label:''
                }
            }
            setSpecialiteOptions(epreuveTampon)
            
        }
    },[specialitesTampon])

    let specialitesSlected=[]
    useEffect(()=>{
        if(specialitesTampon){
            for (let index = 0; index < specialitesTampon.length; index++) {
              specialitesSlected.push(specialitesTampon[index].id.toString())
            }
            setData('specialites',specialitesSlected)
            setSelectedSpecialites(specialitesSlected)
        }
    },[specialitesTampon])

    
    useEffect(()=>{
             
        if(domainereesaos){
         
            let domainereesaoTampon=[]
            let valuesTampon={
                value:'',
                label:''
            }
            for (let index = 0; index < domainereesaos.length; index++) {
                valuesTampon.value=domainereesaos[index].id.toString()
                valuesTampon.label=domainereesaos[index].libelle
                domainereesaoTampon.push(valuesTampon)
                valuesTampon={
                value:'',
                label:''
                }
            }
            setDomainereesaoOptions(domainereesaoTampon)
            
        }
    },[domainereesaos])

    let domainereesaosSlected=[]
    useEffect(()=>{
        if(domainereesaosTampon){
            for (let index = 0; index < domainereesaosTampon.length; index++) {
                  domainereesaosSlected.push(domainereesaosTampon[index].id.toString())
            }
            setData('domainereesaos',domainereesaosSlected)
            setSelectedDomainereesaos(domainereesaosSlected)
        }
    },[domainereesaosTampon])
    
    useEffect(()=>{
             
        if(disciplines){
            
            let disciplineTampon=[]
            let valuesTampon={
                value:'',
                label:''
            }
            for (let index = 0; index < disciplines.length; index++) {
                valuesTampon.value=disciplines[index].id.toString()
                valuesTampon.label=disciplines[index].libelle
                disciplineTampon.push(valuesTampon)
                valuesTampon={
                  value:'',
                  label:''
                }
            }
            setDisciplineOptions(disciplineTampon)
            
        }
    },[disciplines])

    let disciplinesSlected=[]
    useEffect(()=>{
        if(disciplinesTampon){
            for (let index = 0; index < disciplinesTampon.length; index++) {
              disciplinesSlected.push(disciplinesTampon[index].id.toString())
            }
            setData('disciplines',disciplinesSlected)
            setSelectedDisciplines(disciplinesSlected)
        }
    },[disciplinesTampon])
    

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
        if (dropdownDomainereesaoRef.current && !dropdownDomainereesaoRef.current.contains(event.target as Node)) { 
          setIsOpenDomainereesaos(false)
          setSearchDomainreesao('')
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
        if (dropdownConcoursRef.current && !dropdownConcoursRef.current.contains(event.target as Node)) { 
          setIsOpenConcours(false)
          setSearchConcours('')
        }
      };
    
      if (isOpenConcours) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };

    }, [isOpenConcours]);

    const handleClearDiscipline = () => {
      setSelectedDiscipline(null);
      setSearchTermDiscipline('');
      setData('discipline','')
    };

    const handleClearDomainereesao = () => {
      setSelectedDomainereesao(null);
      setSearchTermDomainereesao('');
      setData('domainereesao','')
    };

    const handleClearConcours = () => {
      setSelectedConcours(null);
      setSearchTermConcours('');
      setData('concours','')
    };

    const filteredDisciplines = useMemo(() => {
      return disciplines.filter(item =>
        item.libelle.toLowerCase().includes(searchTermDiscipline.toLowerCase()) 
      );
    }, [searchTermDiscipline]);

    const filteredDomainereesaos = useMemo(() => {
      return domainereesaos.filter(item =>
        item.libelle.toLowerCase().includes(searchTermDomainereesao.toLowerCase()) 
      );
    }, [searchTermDomainereesao]);

    const filteredConcours = useMemo(() => {
      return concours.filter(item =>
        item.libelle.toLowerCase().includes(searchTermConcours.toLowerCase()) 
      );
    }, [searchTermConcours]);

    const handleSelectDiscipline = (discipline: Discipline) => {
      setSelectedDiscipline(discipline);
      setData('enregistrement',"disciplinespecialite")
      setData('discipline',discipline.id?discipline.id.toString():"")
      setSpecialitesTampon(discipline.specialites)
      setIsOpenDisciplines(false);
      setSearchTermDiscipline('');
      setSearchDiscipline('')
    };

    const handleSelectDomainereesao = (domainereesao: Domainereesao) => {
      setSelectedDomainereesao(domainereesao);
      setData('enregistrement',"domainereesaodiscipline")
      setData('domainereesao',domainereesao.id?domainereesao.id.toString():"")
      setDisciplinesTampon(domainereesao.disciplines)
      setIsOpenDomainereesaos(false);
      setSearchTermDomainereesao('');
      setSearchDomainreesao('')
    };

    const handleSelectConcours = (concours: Concours) => {
      setSelectedConcours(concours);
      setData('enregistrement',"concoursdomainereesao")
      setDomainereesaosTampon(concours.domainereesaos)
      setData('concours',concours.id?concours.id.toString():"")
      setIsOpenConcours(false);
      setSearchTermConcours('');
      setSearchConcours('')
    };

  const handleSubmitParametragespecialite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSpecialites.length==0) {
      notify_message("Spécialité est obligatoire");
      return;
    }
    post(route('enregistrerparametrage_specialite_domainereesao_discipline'));
  };

  const handleSubmitParametragedomainereesao = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDomainereesaos.length==0) {
      notify_message("Domaine REESAO est obligatoire");
      return;
    }
    post(route('enregistrerparametrage_specialite_domainereesao_discipline'));
  };

  const handleSubmitParametragediscipline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDisciplines.length==0) {
      notify_message("Discipline est obligatoire");
      return;
    }
    post(route('enregistrerparametrage_specialite_domainereesao_discipline'));
  };

  useEffect(()=>{
    if (resultat_enregistrement_parametrage_specialite) {
      notify_success_message("Enregistrement effectué avec succès.")
    }
  },[resultat_enregistrement_parametrage_specialite,utilisateurConnecte])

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

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
      <div><Toaster position="top-center" reverseOrder={false} /></div>     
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
                          <FaCog className="w-6 h-6 md:w-10 md:h-10 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                               Paramétres
                            </h3>
                            <p className="text-gray-400 text-sm">
                              Gérer les paramètres
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className=" mb-8" >
                  <div className='px-2 py-4 grid grid-cols-1 lg:grid-cols-4 gap-2 rounded-sm shadow-card border border-gray-100 bg-white'>
                    <a href={`/espace-administrateur/parametres/liste-concours`} className={" bg-orange-600 border border-orange-500 hover:border-orange-600 text-sm text-white px-1 py-1.5 rounded-lg font-bold focus:ring-2 focus:ring-orange-400 inline-flex items-center justify-center gap-1 "}> <span><FaListUl size={15} /></span> Liste des concours </a>
                    <a href={`/espace-administrateur/parametres/liste-domaines-reesao`} className={" bg-green-600 border border-green-500 hover:border-green-600 text-sm text-white px-1 py-1.5 rounded-lg font-bold focus:ring-2 focus:ring-orange-400 inline-flex items-center justify-center gap-1 "}> <span><FaListUl size={15} /></span> Liste des domaines REESAO  </a>
                    <a href={`/espace-administrateur/parametres/liste-discipline`} className={" bg-yellow-600 border border-yellow-500 hover:border-yellow-600 text-sm text-white px-1 py-1.5 rounded-lg font-bold focus:ring-2 focus:ring-orange-400 inline-flex items-center justify-center gap-1 "}> <span><FaListUl size={15} /></span> Liste des disciplines </a>
                    <a href={`/espace-administrateur/parametres/liste-specialite`} className={" bg-gray-600 border border-gray-500 hover:border-gray-600 text-sm text-white px-1 py-1.5 rounded-lg font-bold focus:ring-2 focus:ring-orange-400 inline-flex items-center justify-center gap-1 "}> <span><FaListUl size={15} /></span> Liste des spécialités </a>
                  
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8" >
                    <form 
                      className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'
                      onSubmit={handleSubmitParametragespecialite}
                    >
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Paramétrer specialité 
                        </h3>
                        <div>
                          
                            <label className=' text-sm font-semibold text-gray-500 '> Discipline <span className=' text-red-500 '>*</span> </label>
                            <div className="relative mt-1" ref={dropdownDisciplineRef} >
                                                                
                                {/* Bouton principal */}
                                  <input
                                    type="text"
                                    value={ `${selectedDiscipline?.libelle?selectedDiscipline.libelle:""}`}
                                    onClick={() => setIsOpenDisciplines(!isOpenDisciplines)}
                                    placeholder="Sélectionnez une discipline"    
                                    required={true}
                                    className={`w-full ${selectedDiscipline?.libelle?'bg-blue-50':'bg-white'} ${ isOpenDisciplines?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:font-light placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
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
                                          value={`${searchTermDiscipline}`} 
                                          onChange={(e) => setSearchTermDiscipline(e.target.value)}
                                          placeholder=""
                                          className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                          autoFocus
                                          autoComplete='off'
                                        />
                                      </div>
                                    </div>
                          
                                    {/* Liste des disciplines */}
                                    <div className="max-h-64 overflow-y-auto">
                                        {/* Liste des discpilines */}
                                        <div className="max-h-64 overflow-y-auto">
                                        {filteredDisciplines.length > 0 ? (
                                            filteredDisciplines.map((type) => (
                                                <button
                                                    key={type.code}
                                                    onClick={() => handleSelectDiscipline(type)}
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
                                    
                                  </div>
                                )}
                            </div>
                            
                        </div>
                        
                        <div className=' mt-4 '>
                            <label className=' text-sm font-semibold text-gray-500 mt-10 '> Spécialité <span className=' text-red-500 '>*</span> </label>
                            <div className=' mt-1 '>

                                <MultiSelect
                                    options={specialiteOptions}
                                    selectedValues={selectedSpecialites}
                                    onChange={setSelectedSpecialites}
                                    placeholder=" Sélectionner specialité "
                                />  

                            </div>
                        </div>
                        

                      <div className=' grid grid-cols-1 pb-4 pt-4  '>
                        <button 
                          type="submit" 
                          className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-400 rounded-lg text-sm text-center py-2.5  mb-0"
                        >
                          Enregistrer
                        </button>
                      </div>

                    </form>
                    <form 
                      className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'
                      onSubmit={handleSubmitParametragedomainereesao}
                    >
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Paramétrer Domaine REESAO
                        </h3>
                        <div>
                          
                            <label className=' text-sm font-semibold text-gray-500 '> Concours <span className=' text-red-500 '>*</span> </label>
                            <div className="relative mt-1" ref={dropdownConcoursRef} >
                                                                
                                {/* Bouton principal */}
                                  <input
                                    type="text"
                                    value={ `${selectedConcours?.libelle?selectedConcours.libelle:""}`}
                                    onClick={() => setIsOpenConcours(!isOpenConcours)}
                                    placeholder="Sélectionnez un concours"    
                                    required={true}
                                    className={`w-full ${selectedConcours?.libelle?'bg-blue-50':'bg-white'} ${ isOpenConcours?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:font-light placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                  />

                                  {selectedConcours && (
                                    <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleClearConcours();
                                      }}
                                    />
                                  )}
                                                                                                      
                                  <ChevronDown
                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenDisciplines ? 'rotate-180' : '' }`}
                                  />
                          
                                  {/* Dropdown */}
                                  {isOpenConcours && (
                                  <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                    {/* Champ de recherche */}
                                    <div className="px-3 py-1 border-b border-gray-200">
                                      <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                          type="text"
                                          value={`${searchTermConcours}`} 
                                          onChange={(e) => setSearchTermConcours(e.target.value)}
                                          placeholder=""
                                          className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                          autoFocus
                                          autoComplete='off'
                                        />
                                      </div>
                                    </div>
                          
                                    {/* Liste des disciplines */}
                                    <div className="max-h-64 overflow-y-auto">
                                        {/* Liste des discpilines */}
                                        <div className="max-h-64 overflow-y-auto">
                                        {filteredConcours.length > 0 ? (
                                            filteredConcours.map((item,index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => handleSelectConcours(item)}
                                                    className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                >
                                                    <span className="text-gray-800">{item.libelle}</span>
                                                </button>
                                            ))
                                            ) : (
                                            <div className="px-4 py-8 text-center text-gray-500">
                                                Aucun type de concours trouvé
                                            </div>
                                        )}
                                        </div>
                                    </div>
                                    
                                  </div>
                                )}
                            </div>
                            
                        </div>
                        
                        <div className=' mt-4 '>
                            <label className=' text-sm font-semibold text-gray-500 mt-10 '> Domaine REESAO <span className=' text-red-500 '>*</span> </label>
                            <div className=' mt-1 '>

                                <MultiSelect
                                    options={domainereesaoOptions}
                                    selectedValues={selectedDomainereesaos}
                                    onChange={setSelectedDomainereesaos}
                                    placeholder=" Sélectionner domaine REESAO "
                                />  

                            </div>
                        </div>
                        

                      <div className=' grid grid-cols-1 pb-4 pt-4  '>
                        <button 
                          type="submit" 
                          className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-400 rounded-lg text-sm text-center py-2.5  mb-0"
                        >
                          Enregistrer
                        </button>
                      </div>

                    </form>

                    <form 
                      className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'
                      onSubmit={handleSubmitParametragediscipline}
                    >
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Paramétrer Discipline
                        </h3>
                        <div>
                          
                            <label className=' text-sm font-semibold text-gray-500 '> Domaine REESAO <span className=' text-red-500 '>*</span> </label>
                            <div className="relative mt-1" ref={dropdownDomainereesaoRef} >
                                                                
                                {/* Bouton principal */}
                                  <input
                                    type="text"
                                    value={ `${selectedDomainereesao?.libelle?selectedDomainereesao.libelle:""}`}
                                    onClick={() => setIsOpenDomainereesaos(!isOpenDomainereesaos)}
                                    placeholder="Sélectionnez un domaine REESAO"    
                                    required={true}
                                    className={`w-full ${selectedDomainereesao?.libelle?'bg-blue-50':'bg-white'} ${ isOpenDomainereesaos?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:font-light placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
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
                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenDisciplines ? 'rotate-180' : '' }`}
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
                                          value={`${searchTermDomainereesao}`} 
                                          onChange={(e) => setSearchTermDomainereesao(e.target.value)}
                                          placeholder=""
                                          className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                          autoFocus
                                          autoComplete='off'
                                        />
                                      </div>
                                    </div>
                          
                                    {/* Liste des domaines REESAO */}
                                    <div className="max-h-64 overflow-y-auto">
                                        {/* Liste des domaines REESAO */}
                                        <div className="max-h-64 overflow-y-auto">
                                        {filteredDomainereesaos.length > 0 ? (
                                            filteredDomainereesaos.map((type) => (
                                                <button
                                                    key={type.code}
                                                    onClick={() => handleSelectDomainereesao(type)}
                                                    className="w-full text-sm text-gray-800 font-medium flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                >
                                                    <span className="text-gray-800">{type.libelle}</span>
                                                </button>
                                            ))
                                            ) : (
                                            <div className="px-4 py-8 text-center text-gray-500">
                                                Aucun domaine rresao trouvé
                                            </div>
                                        )}
                                        </div>
                                    </div>
                                    
                                  </div>
                                )}
                            </div>
                            
                        </div>
                        
                        <div className=' mt-4 '>
                            <label className=' text-sm font-semibold text-gray-500 mt-10 '> Discipline <span className=' text-red-500 '>*</span> </label>
                            <div className=' mt-1 '>

                                <MultiSelect
                                    options={disciplineOptions}
                                    selectedValues={selectedDisciplines}
                                    onChange={setSelectedDisciplines}
                                    placeholder=" Sélectionner discipline "
                                />  

                            </div>
                        </div>
                        

                      <div className=' grid grid-cols-1 pb-4 pt-4  '>
                        <button 
                          type="submit" 
                          className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-400 rounded-lg text-sm text-center py-2.5  mb-0"
                        >
                          Enregistrer
                        </button>
                      </div>

                    </form>
                    
                </div>

            </div>
            <FootermainEspacecompte />
          </div>
        </main>
      </div>
    </div>
  );
}