import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, useForm, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsPencilSquare } from 'react-icons/bs';
import { FaCheck, FaDatabase, FaDownload, FaFolder, FaHome, FaPencilAlt, FaUsers } from 'react-icons/fa';
import { FaHouse } from "react-icons/fa6";
import { FaFilePen } from 'react-icons/fa6';
import FootermainRecrutement from '@/Layouts/FootermainRecrutementLayout';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import CarouselEspacecandidat from '@/Layouts/CarouselEspacecandidatLayout';
import TextInput from '@/Components/TextInput';
import AsidemainEspacecompte from '@/Layouts/AsidemainEspacecompteLayout';

interface PropsEspacecandidat{
  utilisateurConnecte:User,
  currentPage:string,
  sessionrecrutement:Sessionrecrutement,
  typeconcours:Typeconcours[]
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

export default function Index({ utilisateurConnecte , currentPage , sessionrecrutement , typeconcours }:PropsEspacecandidat) {

  const user = usePage().props.auth.user;

  const { ajouterSidebarOpen , isSidebarOpen }=useStore()

  useEffect(()=>{
    ajouterSidebarOpen(true)
  },[utilisateurConnecte])

  const [codeverification, setCodeverification]=useState("")

  const handleCodeverificationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCodeverification(value)     
  };

  const { data, setData, post, errors, processing , reset } = useForm<{
    codeverification:string,
  }>({
    codeverification:'',
  });

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    //setIsLoading(true);
  
    //post(route('inscrirerecrutement'));
   
  };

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
                    <div className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4" >
                        <div className=" bg-white p-4 shadow-card rounded-lg flex items-center justify-center mb-4">
                          <FaCheck className="w-6 h-6 md:w-10 md:h-10 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                              Vérification
                            </h3>
                            <p className="text-gray-400 text-sm">
                              Paiements
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className="grid grid-cols-1 mb-8" >
                    <div className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                      <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                          Vérifier le paiement du candidat
                      </h3>
                      <form onSubmit={handleSubmit} >
                          <div>
                          
                            <div>
                              <label className=' text-sm font-semibold text-gray-500 '> Adresse e-mail ou Numero de téléphone <span className=' text-red-500 '>*</span> </label>
                              <TextInput
                                id="codeverification"
                                type="text"
                                name="codeverification"
                                value={codeverification}
                                className={` mt-1 ${codeverification?'bg-blue-50':''} placeholder:text-gray-400 placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:outline-none focus:border-1 focus:border-blue-400 focus:ring-1 focus:ring-blue-300 `}  
                                placeholder=''
                                autoComplete='off'
                                required={true}
                                onChange={handleCodeverificationChange}
                              />
                            </div>
                            
                        </div>
                        <div className=' grid grid-cols-1 pb-4 pt-4  '>
                          <button 
                            type="submit" 
                            //disabled={isLoading}
                            className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-blue-400 rounded-lg text-sm text-center py-2  mb-0"
                          >
                            <FaCheck className=" w-4 h-4 " />
                            Vérifier
                          </button>
                        </div>

                      </form>
                      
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