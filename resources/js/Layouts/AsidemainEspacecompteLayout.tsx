import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn, List, LucidePencilLine } from 'lucide-react';
import { ChevronDown , Paperclip , CornerDownRight} from 'lucide-react';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import { CgChevronDoubleRight } from "react-icons/cg";


interface SubMenuItem {
  label: string;
  href: string;
  description?: string;
}

interface MenuItem {
  label: string;
  href?: string;
  subItems?: SubMenuItem[];
}
import Carousel from './CarouselLayout';
import useStore from '@/store';
import { Link } from '@inertiajs/react';
import { FaFilePen, FaFolderOpen, FaHouse, FaUber, FaUser, FaUsers } from 'react-icons/fa6';
import { FaCheck, FaCog, FaDatabase, FaFolder, FaGraduationCap, FaHome, FaUserFriends } from 'react-icons/fa';
import { BsFileEarmarkPdf, BsFileEarmarkPdfFill, BsPencilSquare } from 'react-icons/bs';

interface PropsEspacecompte{
  utilisateurConnecte:User,
  currentPage:string,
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
    //situationmatrimoniale:Situationmatrimoniale,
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


const AsidemainEspacecompte: React.FC<PropsEspacecompte> = ({ utilisateurConnecte , currentPage }) => {

    const { ajouterSidebarOpen , isSidebarOpen }=useStore();
    const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
    const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
    const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);
    const [acces_mesdossiers_groupe, setAcces_mesdossiers_groupe]=useState(false);

    const [lien_racine, setLien_racine]=useState("")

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
          if (item.groupeitem.code=="MESDOSSIERS") {
            setAcces_mesdossiers_groupe(true)
          }
        });
    }, [utilisateurConnecte]);

    useEffect(()=>{
        if (utilisateurConnecte.role.code=="CANDIDAT") {
            setLien_racine("/recrutementsuperieur/espace-candidat")
        }else if(utilisateurConnecte.role.code=="CONTROLEUR"){
            setLien_racine("/recrutementsuperieur/espace-controleur")
        }else if(utilisateurConnecte.role.code=="ADMINISTRATEUR"){
            setLien_racine("/recrutementsuperieur/espace-administrateur")
        }else if(utilisateurConnecte.role.code=="SUPERADMINISTRATEUR"){
            setLien_racine("/recrutementsuperieur/espace-administrateur")
        }
    },[utilisateurConnecte])

    return (
        <aside className={`fixed overflow-hidden left-0 top-16 bottom-0 bg-white border-r border-gray-200 z-20 transition-all duration-300 ${isSidebarOpen ? ' w-full lg:w-72 ' : ' w-ful lg:w-16'} shadow-lg`} >
            <nav className={` py-4 overflow-hidden pr-2 ${isSidebarOpen?'px-2':''} ` }>
                {
                    isSidebarOpen &&
                    <p className=' px-2  text-blue-700 font-arial font-bold text-sm mb-1 uppercase '>Tableau de bord</p>
                }
                    
                    <ul className="space-y-2 pr-2">
                      {utilisateurConnecte.role.menuitems.map((item, index) => (
                        item.groupeitem.code=="TABLEAUBORD" &&
                        <li key={index} className={` ${ item.code==currentPage?' ':' li-menu-item-inactif ' } `} >
                          <Link 
                          
                            href={ `${lien_racine}${item.path}` }
                            className={` w-full flex items-center gap-3 pl-2 pr-2 ml-2 mr-0 py-2 rounded-lg transition-colors 
                              ${item.code==currentPage?'text-blue-500 bg-blue-50 ':'text-gray-700 hover:bg-blue-50 '}  
                            `}
                            title={!isSidebarOpen ? item.libelle : ''}
        
                          >
                            {
                              item.code=="ACCUEIL" &&
                              <FaHome className={` w-7 h-7 flex-shrink-0 text-2xl 
                                ${item.code==currentPage?'text-blue-500 ':'text-gray-400'} 
                              `} />
                            }
                            
                            <span className={`font-medium whitespace-nowrap transition-opacity duration-300 text-[14px] ${
                              isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'
                            }`}>
                              {item.libelle} 
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {
                      (isSidebarOpen && acces_mesdossiers_groupe ) &&
                      <p className=' px-2 hidden sm:flex text-blue-700 font-arial font-bold text-sm uppercase mt-3 mb-1 '>Mes dossiers</p>
                    }
                    <ul className="space-y-1 pr-2">
                      {utilisateurConnecte.role.menuitems.map((item, index) => (
                        item.groupeitem.code=="MESDOSSIERS" &&
                        <li key={index}>
                          <Link href={ `${lien_racine}${item.path}` }
                            className={` w-full ${item.code==currentPage?'text-blue-500 bg-blue-100 active':'text-gray-500 hover:bg-blue-50 '} flex items-center gap-3 pl-2 pr-2 ml-2 py-2 rounded-lg transition-colors`}
                            title={!isSidebarOpen ? item.libelle : ''}
                          >

                            {
                              item.code=="CHANGERMESDOCUMENTS" &&
                              <BsFileEarmarkPdfFill className={ ` icon ${item.code==currentPage?'text-blue-400':'text-gray-400'} w-7 h-7 flex-shrink-0 text-2xl icon `} />
                            }
                            {
                              item.code=="MODIFIERMESINFORMATIONS" &&
                              <BsPencilSquare className={ ` icon ${item.code==currentPage?'text-blue-400':'text-gray-400'} w-7 h-7 flex-shrink-0 text-2xl `} />
                            }
                            {
                              item.code=="POSTULERAUTRECONCOURS" &&
                              <FaFilePen className={ ` icon ${item.code==currentPage?'text-blue-400':'text-gray-400'} w-7 h-7 flex-shrink-0 text-2xl `} />
                            }
                            {
                              item.code=="MODIFIERMESPOSTULATIONS" && 
                              <LucidePencilLine className={ ` ${item.code==currentPage?'text-blue-400':'text-gray-400'} w-7 h-7 flex-shrink-0 text-2xl `} />
                            }
                            {
                              item.code=="MESINFORMATIONSDOCUMENTS" && 
                              <FaFolderOpen className={ ` icon ${item.code==currentPage?'text-blue-400 ':'text-gray-400'} w-7 h-7 flex-shrink-0 text-2xl `} />
                            }
                            
                            <span className={`font-medium whitespace-nowrap transition-opacity duration-300 text-[14px]  ${
                              isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'
                            }`}>
                              {item.libelle}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    
                    { (isSidebarOpen && acces_administration_groupe) && (
                      <p className=" px-2 text-blue-700 font-arial font-bold text-sm uppercase mt-3 mb-1 ">
                        ADMINISTRATION
                      </p>
                    )}
                    
                    <ul className="space-y-1 pr-2">
                      {utilisateurConnecte.role.menuitems.map((item, index) => (
                        item.groupeitem.code=="ADMINISTRATION" &&
                                    <li key={index}>
                                      <Link 
                                        href={ `${lien_racine}${item.path}` }
                                        className={` w-full ${item.code==currentPage?'text-blue-500 bg-blue-100 active':'text-gray-500 hover:bg-blue-50 '} groupeitem-menuitem flex items-center gap-3 pl-2 pr-2 ml-2 py-2 rounded-lg transition-colors`}
                                        title={!isSidebarOpen ? item.libelle : ''}
                                      >
                    
                                        {
                                          item.code=="CANDIDATS" &&
                                          <FaUsers className={` w-7 h-7 flex-shrink-0 text-2xl ${item.code==currentPage? '':' text-gray-400 ' } `} />
                                        }
                                        {
                                          item.code=="DOSSIERS" &&
                                          <FaFolder className={` w-7 h-7 flex-shrink-0 text-2xl ${item.code==currentPage? '':' text-gray-400 ' } `} />
                                        }
                                        {item.code == "STATISTIQUES" && (
                                            <FaDatabase className={` w-7 h-7 flex-shrink-0 text-2xl ${item.code==currentPage? '':' text-gray-400 ' } `} />
                                        )}
                                        {item.code == "VERIFICATION" && (
                                            <FaCheck className={` w-7 h-7 flex-shrink-0 text-2xl ${item.code==currentPage? '':' text-gray-400 ' } `} />
                                        )}
                    
                                        <span className={`font-medium whitespace-nowrap transition-opacity duration-300 text-[14px] ${
                                          isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'
                                        }`}>
                                          {item.libelle} 
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                                {(isSidebarOpen && acces_parametrage_groupe) && (
                                    <p className=" px-2 text-blue-700 font-arial font-bold text-sm uppercase mt-3 mb-1 ">
                                        PARAMETRAGE
                                    </p>
                                )}
                    
                                <ul className="space-y-1 pr-2">
                                    {utilisateurConnecte.role.menuitems.map(
                                    (item, index) => item.groupeitem.code == "PARAMETRAGE" && (
                                        <li key={index}>
                                            <Link
                                                href={ `${lien_racine}${item.path}` }
                                                className={`w-full ${
                                                    item.code == currentPage
                                                        ? "text-blue-500 bg-blue-100 active"
                                                        : "text-gray-700 hover:bg-blue-50 "
                                                    } groupeitem-menuitem flex items-center gap-3 pl-2 pr-2 ml-2 py-2 rounded-lg transition-colors`}
                                                title={
                                                    !isSidebarOpen
                                                    ? item.libelle
                                                    : ""
                                                }
                                            >
                                                {item.code == "UTILISATEURS" && (
                                                    <FaUserFriends className={` w-7 h-7 flex-shrink-0 text-2xl ${item.code == currentPage?' text-blue-500 icon ':' text-gray-400 '}  `} />
                                                )}
                                                {item.code == "PARAMETRE" && (
                                                    <FaCog className={` w-7 h-7 flex-shrink-0 text-2xl icon ${item.code == currentPage?' text-blue-500 icon ':' text-gray-400 '} `} />
                                                )}
                                                {item.code == "CONCOURS" && (
                                                    <FaGraduationCap className={` w-7 h-7 flex-shrink-0 text-2xl icon ${item.code == currentPage?' text-blue-500 icon ':' text-gray-400 '} `} />
                                                )}
                                                                   
                                                <span className={`font-medium whitespace-nowrap transition-opacity duration-300 text-[14px]  ${
                                                    isSidebarOpen ? "opacity-100": "opacity-0 w-0"
                                                    }`}
                                                >
                                                    {item.libelle}
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                                
            </nav>
        </aside>
        
    );

};

export default AsidemainEspacecompte;