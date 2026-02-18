import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Home, FileText, Settings, Users, Search, Bell, User, X, LucidePencilLine, ChevronDown } from 'lucide-react';
import HeadermainEspacecompte from '@/Layouts/HeadermainEspacecompteLayout';
import useStore from '@/store';
import { Link, usePage } from '@inertiajs/react';
import { AiFillFilePdf, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import { BsFileEarmarkPdf, BsFillInfoCircleFill, BsHouseDoor, BsPencilSquare } from 'react-icons/bs';
import { FaDownload, FaFolder, FaHome, FaPencilAlt, FaUsers } from 'react-icons/fa';
import { FaHouse } from "react-icons/fa6";
import { FaFilePen } from 'react-icons/fa6';
import FootermainRecrutement from '@/Layouts/FootermainRecrutementLayout';
import FootermainEspacecompte from '@/Layouts/FootermainEspacecompteLayout';
import CarouselEspacecandidat from '@/Layouts/CarouselEspacecandidatLayout';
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


  const [searchDossiercandidat, setSearchDossiercandidat]=useState('');
  const [searchTermDossiercandidat, setSearchTermDossiercandidat ]=useState('');
  const [selectedDossiercandidat, setSelectedDossiercandidat] = useState<Naturepiece | null>(null);
  const [isOpenDossiercandidats, setIsOpenDossiercandidats] = useState(false);
  const dropdownDossiercandidatRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
          if (dropdownDossiercandidatRef.current && !dropdownDossiercandidatRef.current.contains(event.target as Node)) { 
            setIsOpenDossiercandidats(false)
            setSearchDossiercandidat('')
          }
    };
  
    if (isOpenDossiercandidats) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };

  }, [isOpenDossiercandidats]);

  const handleClearDossiercandidat = () => {
    setSelectedDossiercandidat(null);
    setSearchTermDossiercandidat('');
    //setData('naturepieceidentite','')
  };

  const filteredDossiercandidat = useMemo(() => {
    return typeconcours.filter(item =>
      item.libelle.toLowerCase().includes(searchTermDossiercandidat.toLowerCase()) 
    );
  }, [searchTermDossiercandidat]);

  const handleSelectDossiercandidat = (type: Typeconcours) => {
    setSelectedDossiercandidat(type)
    //setData('naturepieceidentite',piece.id.toString())
    setIsOpenDossiercandidats(false)
    setSearchDossiercandidat('');
    setSearchTermDossiercandidat('')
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
                    <div
                        className="bg-slate-50 px-6 py-3 rounded-xl shadow-slate-100 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4"
                    >
                        <div className=" bg-white p-4 shadow-card rounded-lg flex items-center justify-center mb-4">
                          <FaDownload className="w-6 h-6 md:w-10 md:h-10 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-600 mb-2">
                              Télécharger dossier
                            </h3>
                            <p className="text-gray-400 text-sm">
                              Dossiers des candidats
                            </p>
                        </div>
                        
                    </div>
                </div>

                <div className="grid grid-cols-1 mb-8" >
                    <form className='p-6 rounded-sm shadow-card border border-gray-100 bg-white'>
                      <h3 className="text-[16px] uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                          Télécharger dossier 
                      </h3>
                      <div>
                          
                          <div>
                            <label className=' text-sm font-semibold text-gray-500 '> Dossier à télécharger <span className=' text-red-500 '>*</span> </label>
                                <div className="relative mt-1" ref={dropdownDossiercandidatRef} >
                                                                
                                  {/* Bouton principal */}
                                  <input
                                    type="text"
                                    value={ `${selectedDossiercandidat?.libelle?"Dossier candidat "+selectedDossiercandidat.libelle:""}`}
                                    onClick={() => setIsOpenDossiercandidats(!isOpenDossiercandidats)}
                                    placeholder="Sélectionnez un dossier "    
                                    required={true}
                                    className={`w-full ${selectedDossiercandidat?.libelle?'bg-blue-50':'bg-white'} ${ isOpenDossiercandidats?'ring-blue-300 ring-4':''} px-4 py-2 pr-1 border rounded-lg placeholder:text-sm placeholder:font-light placeholder:text-gray-40 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                                  />

                                  {selectedDossiercandidat && (
                                    <X className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleClearDossiercandidat();
                                      }}
                                    />
                                  )}
                                                                                                      
                                  <ChevronDown
                                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isOpenDossiercandidats ? 'rotate-180' : '' }`}
                                  />
                          
                                  {/* Dropdown */}
                                  {isOpenDossiercandidats && (
                                  <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                    {/* Champ de recherche */}
                                    <div className="px-3 py-1 border-b border-gray-200">
                                      <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                          type="text"
                                          value={`${searchTermDossiercandidat}`} 
                                          onChange={(e) => setSearchTermDossiercandidat(e.target.value)}
                                          placeholder=""
                                          className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                          autoFocus
                                          autoComplete='off'
                                        />
                                      </div>
                                    </div>
                          
                                    {/* Liste des pays */}
                                    <div className="max-h-64 overflow-y-auto">
                                      {filteredDossiercandidat.length > 0 ? (
                                        filteredDossiercandidat.map((item) => (
                                          <button
                                            key={item.code}
                                            onClick={() => handleSelectDossiercandidat(item)}
                                            className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-blue-50 transition-colors text-left"
                                          >
                                            <span className="text-gray-800">{`Dossier candidat ${item.libelle}`}</span>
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
                          
                      </div>

                      <div className=' grid grid-cols-1 pb-4 pt-4  '>

                        {
                          selectedDossiercandidat?.id ?
                            <a  href={`/telechargerdossiercandidatcontroleur/${selectedDossiercandidat?.id}`} className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-green-600 font-semibold hover:bg-green-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-green-400 rounded-lg text-sm text-center py-2  mb-0" > 
                              <span> <FaDownload className=" w-4 h-4 " /> </span> Télécharger
                            </a>
                            :
                            <button type='submit' className="text-white flex flex-row items-center justify-center gap-2 w-36 mt-2 bg-green-600 font-semibold hover:bg-green-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-green-400 rounded-lg text-sm text-center py-2  mb-0" > 
                              <span> <FaDownload className=" w-4 h-4 " /> </span> Télécharger
                            </button>
                          }
                                                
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