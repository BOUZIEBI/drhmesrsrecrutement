import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, CircleCheckBig, Upload, EyeOff, Eye } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaCheck, FaCog, FaDatabase, FaDownload, FaFileImport, FaFolder, FaGraduationCap, FaHome, FaPencilAlt, FaUserFriends, FaUsers } from 'react-icons/fa';
import FootermainRecrutement from '@/Layouts/FootermainRecrutementLayout';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import TextInput from '@/Components/TextInput';
import { Button } from '@headlessui/react';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsEspaceadministrateurconcours{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  typesessions:Typesession[],
  roles:Role[]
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

interface Typesession{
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

interface Naturepiece {
  id:number;
  code: string;
  libelle: string;
}

interface NewsFormData {
    nom:string;
    prenoms:string;
    matricule:string;
    adresse_email:string;
    password:string;
    confirm_password:string;
    role:string;
}

interface FormErrors {
    password?:string;
    confirm_password?:string;
}

interface SelectedFile {
  file: File;
  width: number | null;
  height: number | null;
  preview: string | null;
}

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , typeconcours , typesessions , roles }:PropsEspaceadministrateurconcours) {

    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    const [formData, setFormData] = useState<NewsFormData>({
        nom:"",
        prenoms:"",
        matricule:"",
        adresse_email:"",
        password:"",
        confirm_password:"",
        role:""
    });
                
    const { data, setData, post, errors, processing , reset } = useForm<{
      
        nom :string;
        prenoms:string;
        matricule:string;
        adresse_email:string;
        password:string;
        confirm_password:string;
        role:string;

    }>({
      
        nom :"",
        prenoms:"",
        matricule:"",
        adresse_email:"",
        password:"",
        confirm_password:"",
        role:""

    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmpassword, setShowConfirmpassword] = useState(false);
      
    const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
    const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
    const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);


    const handleNomChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('nom',e.target.value)
    };

    const handlePrenomsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('prenoms',e.target.value)
    };

    const handleMatriculeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('matricule',e.target.value)
    };

    const handleAdresse_emailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('adresse_email',e.target.value)
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('password',e.target.value)
    };

    const handleConfirm_passwordChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('confirm_password',e.target.value)
    };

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

    const [errors_, setErrors_] = useState<FormErrors>({});
    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.password) {
            newErrors.password = 'Mot de passe est requis';
        } else if (formData.password.length < 4) {
            newErrors.password = 'Le mot de passe doit comporter au moins 4 caractères';
        }
        
        if (formData.password !== formData.confirm_password) {
            newErrors.confirm_password = 'Les mots de passe ne correspondent pas';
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

        post(route('espace.candidat.administrateur.enregistrerutilisateur'));

    };

    const [searchConcours, setSearchConcours]=useState('');
    const [searchTermConcours, setSearchTermConcours]=useState('');
    const [selectedConcours, setSelectedConcours] = useState<Typesession | null>(null);
    const [isOpenConcours, setIsOpenConcours] = useState(false);
    const dropdownConcoursRef = React.useRef<HTMLDivElement>(null);

    const [searchRole, setSearchRole]=useState('');
    const [searchTermRole, setSearchTermRole]=useState('');
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [isOpenRoles, setIsOpenRoles] = useState(false);
    const dropdownRoleRef = React.useRef<HTMLDivElement>(null);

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

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRoleRef.current && !dropdownRoleRef.current.contains(event.target as Node)) { 
                setIsOpenRoles(false)
                setSearchRole('')
            }
        };
    
        if (isOpenRoles) {
        document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        };

    }, [isOpenRoles]);

    const filteredRoles = useMemo(() => {
        return roles.filter(item =>
        item.libelle.toLowerCase().includes(searchTermRole.toLowerCase()) 
        );
    }, [searchTermRole]);
    

    const handleSelectRole = (role: Role) => {
        setSelectedRole(role)
        setData('role',role.id.toString())
        setIsOpenRoles(false)
        setSearchRole('');
        setSearchTermRole('')
    };

    const handleClearRole = () => {
        setSelectedRole(null);
        setSearchTermRole('');
        setData('role','')
    };
    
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
                    <div className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4" >
                        <div className=" bg-white p-2 shadow-card rounded-lg flex items-center justify-center mb-4">
                            <FaUserFriends className="w-6 h-6 md:w-12 md:h-12 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                                RECRUTEMENT DU MESRS
                            </h3>
                            <p className="text-gray-400 text-sm">
                                Ajouter un utilisateur
                            </p>
                        </div>
                                            
                    </div>
                </div>

                <div className=" mb-8 " >

                    <form  onSubmit={handleSubmit} className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Ajouter un utilisateur
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Nom <span className=' text-red-500 '>*</span> </label>
                                <TextInput
                                    id="nom"
                                    type="text"
                                    name="nom"
                                    value={formData.nom}
                                    className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.nom?' bg-blue-50 ':''} `} 
                                    placeholder='Entrer nom'
                                    autoComplete='off'
                                    onChange={handleNomChange}
                                    required={true}
                                />

                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Prenoms <span className=' text-red-500 '>*</span> </label>
                                <TextInput
                                    id="prenoms"
                                    type="text"
                                    name="prenoms"
                                    value={formData.prenoms}
                                    className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.prenoms?' bg-blue-50 ':''} `} 
                                    placeholder='Entrer prenoms'
                                    autoComplete='off'
                                    onChange={handlePrenomsChange}
                                    required={true}
                                />

                            </div>
                            
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Adresse Email <span className=' text-red-500 '>*</span> </label>
                                <TextInput
                                    id="adresse_email"
                                    type="email"
                                    name="adresse_email"
                                    value={formData.adresse_email}
                                    className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.adresse_email?' bg-blue-50 ':''} `} 
                                    placeholder='Entrer adresse email'
                                    autoComplete='off'
                                    onChange={handleAdresse_emailChange}
                                    required={true}
                                />
                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Matricule <span className=' text-red-500 '>*</span> </label>
                                <TextInput
                                    id="matricule"
                                    type="text"
                                    name="matricule"
                                    value={formData.matricule}
                                    className= {` mt-1 placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border focus:border-blue-100 focus:ring-1 focus:ring-blue-300 ${formData.matricule?' bg-blue-50 ':''} `} 
                                    placeholder='Entrer matricule'
                                    autoComplete='off'
                                    onChange={handleMatriculeChange}
                                    required={true}
                                />

                            </div>
                            
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Mot de passe <span className=' text-red-500 '>*</span> </label>
                                <div className=' w-full  relative '>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        maxLength={255}
                                        minLength={4}
                                        value={formData.password}
                                        onChange={handlePasswordChange}
                                        required={true}
                                        className={` mt-1 py-2.5 ${formData.password?'bg-blue-50':''} ${showPassword?'text-sm font-medium ':' font-arial text-sm font-extrabold text-gray-800 '} rounded-lg placeholder:text-gray-400 placeholder:font-normal placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:ring-4 border-1 focus:ring-blue-300 `}
                                        placeholder="Entrer mot de passe"
                                        autoComplete='off'
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                                 
                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '>Confirmer mot de passe <span className=' text-red-500 '>*</span> </label>
                                <div className=' w-full  relative '>
                                    <input
                                        type={showConfirmpassword ? 'text' : 'password'}
                                        id="confirm_password"
                                        name="confirm_password"
                                        maxLength={255}
                                        minLength={4}
                                        required={true}
                                        value={formData.confirm_password}
                                        onChange={handleConfirm_passwordChange}
                                        className={`mt-1 rounded-lg ${formData.confirm_password?'bg-blue-50':''} ${showConfirmpassword?'text-sm font-medium':' font-arial text-sm font-extrabold text-gray-800 '} placeholder:text-gray-400 placeholder:font-normal placeholder:text-sm text-md-start col-span-2 border-1 block w-full outline-none focus:ring-4 focus:ring-blue-300 py-2.5
                                                                          ${
                                                                            errors_.confirm_password 
                                                                          ? 'border-red-500 focus:ring-1 ' 
                                                                          : 'border-gray-500 border-1 '
                                                                          }
                                        `}
                                        placeholder="Confirmer mot de passe"
                                         autoComplete='off'           
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmpassword(!showConfirmpassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                    >
                                        {showConfirmpassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                                                      
                                </div>
                                {errors_.confirm_password && <p className="mt-1 text-sm text-red-600">{errors_.confirm_password}</p>}


                            </div>
                            
                        </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                                <div>
                                    <label className=' text-sm font-semibold text-gray-500 '> Rôle <span className=' text-red-500 '>*</span> </label>
                                    <div className="relative mt-1" ref={dropdownRoleRef} >
                                                                        
                                        {/* Bouton principal */}
                                        <input
                                            id='role'
                                            type="text"
                                            name='role'
                                            value={ `${selectedRole?.libelle?selectedRole.libelle:""}`}
                                            onClick={() => setIsOpenRoles(!isOpenRoles)}
                                            placeholder="Sélectionnez un rôle "    
                                            required={true}
                                            className={`w-full ${selectedRole?.libelle?'bg-blue-50':'bg-white'} ${ isOpenRoles?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:font-light placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                        />

                                        {selectedRole && (
                                            <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleClearRole();
                                            }}
                                            />
                                        )}
                                                                                                            
                                        <ChevronDown
                                            className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenRoles ? 'rotate-180' : '' }`}
                                        />
                                
                                        {/* Dropdown */}
                                        {isOpenRoles && (
                                        <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                            {/* Champ de recherche */}
                                            <div className="px-3 py-1 border-b border-gray-200">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                type="text"
                                                value={`${searchTermRole}`} 
                                                onChange={(e) => setSearchTermRole(e.target.value)}
                                                placeholder=""
                                                className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                autoFocus
                                                autoComplete='off'
                                                />
                                            </div>
                                            </div>
                                
                                            {/* Liste des pays */}
                                            <div className="max-h-64 overflow-y-auto">
                                            {filteredRoles.length > 0 ? (
                                                filteredRoles.map((item) => (
                                                <button
                                                    key={item.code}
                                                    type='button'
                                                    onClick={() => handleSelectRole(item)}
                                                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                >
                                                    <span className="text-gray-800">{item.libelle}</span>
                                                </button>
                                                ))
                                            ) : (
                                                <div className="px-4 py-8 text-center text-gray-500">
                                                    Aucun rôle trouvé
                                                </div>
                                            )}
                                            </div>
                                            
                                        </div>
                                        )}
                                    </div>
                                </div>
                            <div>
                                

                            </div>
                            
                        </div>


                        <div className=' grid grid-cols-1 pb-4 pt-2 '>
                            <button 
                            type="submit" 
                            className="text-white uppercase flex flex-row items-center justify-center gap-2 w-[10rem] mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-blue-400 rounded-lg text-sm text-center py-2  mb-0"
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