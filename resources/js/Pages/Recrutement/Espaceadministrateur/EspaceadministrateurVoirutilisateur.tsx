import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown, CircleCheckBig, Upload, EyeOff, Eye } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsInfoCircle, BsPencilSquare } from 'react-icons/bs';
import { FaCheck, FaCog, FaDatabase, FaDownload, FaFileImport, FaFolder, FaGraduationCap, FaHome, FaPencilAlt, FaUserFriends, FaUsers } from 'react-icons/fa';
import { FaHouse } from "react-icons/fa6";
import { FaFilePen } from 'react-icons/fa6';
import FootermainRecrutement from '@/Layouts/FootermainRecrutementLayout';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import toast, { Toaster } from 'react-hot-toast';
import TextInput from '@/Components/TextInput';
import { Button } from '@headlessui/react';
import { formatFrenchDate } from '@/utils/FonctionUtils';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsEspaceadministrateurModificationutilisateur{
  utilisateurConnecte:User,
  utilisateurModification:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[],
  typesessions:Typesession[],
  roles:Role[],
  resultat_modification_utilisateur_systeme:string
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
    id:string;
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

export default function Index({ utilisateurConnecte , utilisateurModification , currentPage , sessionrecrutement , typeconcours , resultat_modification_utilisateur_systeme , roles }:PropsEspaceadministrateurModificationutilisateur) {

    console.log(utilisateurModification)
    const user = usePage().props.auth.user;

    const { ajouterSidebarOpen , isSidebarOpen }=useStore()

    useEffect(()=>{
        ajouterSidebarOpen(true)
    },[utilisateurConnecte])

    const [formData, setFormData] = useState<NewsFormData>({
        id:"",
        nom:"",
        prenoms:"",
        matricule:"",
        adresse_email:"",
        password:"",
        confirm_password:"",
        role:""
    });
                
    const { data, setData, post, errors, processing , reset } = useForm<{
        id:string;
        nom :string;
        prenoms:string;
        matricule:string;
        adresse_email:string;
        password:string;
        confirm_password:string;
        role:string;

    }>({
        id:"",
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

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();
        post(route('espace.candidat.administrateur.enregistrermodificationutilisateur'));

    };

    const [searchRole, setSearchRole]=useState('');
    const [searchTermRole, setSearchTermRole]=useState('');
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [isOpenRoles, setIsOpenRoles] = useState(false);
    const dropdownRoleRef = React.useRef<HTMLDivElement>(null);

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

    useEffect(()=>{
          
        setFormData({
            id:utilisateurModification.id.toString(),
            nom:utilisateurModification.nom,
            prenoms:utilisateurModification.prenoms,
            matricule:utilisateurModification.matricule,
            adresse_email:utilisateurModification.email,
            password:"",
            confirm_password:"",
            role:""
           
        })
        setSelectedRole(utilisateurModification.role);
        
        setData('id',utilisateurModification.id.toString())
        setData('nom',utilisateurModification.nom)
        setData('prenoms',utilisateurModification.prenoms)
        setData('matricule',utilisateurModification.matricule)
        setData('adresse_email',utilisateurModification.email)
        setData('role',utilisateurModification.role?utilisateurModification.role.id.toString():"")

        },[utilisateurModification])
        
    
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

    useEffect(()=>{
        if (resultat_modification_utilisateur_systeme=="SUCCES") {
            notify_success_message("Modification effectuée avec succès")
        }
        if (resultat_modification_utilisateur_systeme=="ECHEC") {
            notify_message('Echec de la modification')
        }
    },[resultat_modification_utilisateur_systeme , utilisateurConnecte])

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
                    <div className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4" >
                        <div className=" bg-white p-2 shadow-card rounded-lg flex items-center justify-center mb-4">
                            <FaUserFriends className="w-6 h-6 md:w-12 md:h-12 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                                RECRUTEMENT DU MESRS
                            </h3>
                            <p className="text-gray-400 text-sm">
                                Informations d'un utilisateur
                            </p>
                        </div>
                                            
                    </div>
                </div>

                <div className=" mb-8 " >

                    <form  className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                        <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                            Informations de l'utilisateur
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Nom </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {formData.nom}
                                </div>
                               
                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Prenoms </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {formData.prenoms}
                                </div>
                            </div>
                            
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Adresse Email </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {formData.adresse_email}
                                </div>
                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Matricule </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {formData.matricule}
                                </div>

                            </div>
                            
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Rôle </label>
                            <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                              {utilisateurModification.role.libelle }
                            </div>  
                          </div>
                        <div>


                              
                                

                            </div>

                            
                            
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Crée par </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {utilisateurModification.cree_par}
                                </div>
                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Crée le </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {utilisateurModification.cree_le && formatFrenchDate(utilisateurModification.cree_le)}
                                </div>

                            </div>
                            
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" >
                            
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Modifié par </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {utilisateurModification.modifie_par}
                                </div>
                            </div>
                            <div>
                                <label className=' text-sm font-semibold text-gray-500 '> Modifié le </label>
                                <div className=' card text-sm font-bold text-gray-900 shadow-sm py-2 px-1 border border-gray-200 rounded-md '>
                                  {utilisateurModification.modifie_le && formatFrenchDate(utilisateurModification.modifie_le)}
                                </div>

                            </div>
                            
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