import Dropdown from '@/Components/Dropdown';
import { Link, router, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useEffect, useState } from 'react';
import { GrLogout } from "react-icons/gr";
import useStore from '@/store';
import { ChevronDown } from 'lucide-react';
import { FaLock, FaRegAddressCard, FaRegUser, FaUserCircle } from "react-icons/fa";
import { BiCaretDown } from 'react-icons/bi';
import { FaUser } from 'react-icons/fa6';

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
    role:Role;
    photocandidat:Photocandidat_data;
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

interface CompteutilisateurProps {
   utilisateurConnecte:User
}

//export default function Compteutilisateur() {

const Compteutilisateur: React.FC<CompteutilisateurProps> = ({ utilisateurConnecte }) => {

    const user = usePage().props.auth.user;
    const { url } = usePage();
    const [lien,setLien]=useState("")

    useEffect(()=>{
        if (utilisateurConnecte) {
             if (utilisateurConnecte.role.code=="CANDIDAT") {
                setLien("espace-candidat")
            }else if (utilisateurConnecte.role.code=="CONTROLEUR") {
                setLien("espace-controleur")
            }else if (utilisateurConnecte.role.code=="ADMINISTRATEUR") {
                setLien("espace-administrateur")
            }else if (utilisateurConnecte.role.code=="SUPERADMINISTRATEUR") {
                setLien("espace-administrateur")
            }
        }
    },[utilisateurConnecte])

    return (
            <nav className=" bg-white ">
                <div className="">
                    <div className="flex justify-between ">
                      
                        <div className=" sm:ms-0 lg:flex sm:items-center">
                           
                            <div className="relative ms-0">
                                <Dropdown >
                                    <Dropdown.Trigger >
                                        <div className="inline-flex rounded-md button-dropdown me-0 ">
                                           
                                            <div className=" cursor-pointer pe-2 md:ps-4 flex flex-row items-center justify-start gap-1 ">
                                                {
                                                    ( !utilisateurConnecte ) &&
                                                    <div className=' bg-white rounded-full flex flex-row items-center justify-center '> 
                                                        <FaUserCircle size={40} className=' text-2xl text-slate-200 bg-white font-[800] '/> 
                                                    </div>
                                                }
                                                {
                                                    ( utilisateurConnecte && utilisateurConnecte.photocandidat ) &&
                                                    <div className=' w-[40px] h-[40px] bg-gray-200 rounded-full flex flex-row items-center justify-center '> 
                                                        <img 
                                                            src={`/storage/${ utilisateurConnecte.photocandidat.path}`}
                                                            alt="photo"
                                                            className="w-full h-full object-cover rounded-full "
                                                        />
                                                      
                                                    </div>
                                                }
                                                {
                                                    ( utilisateurConnecte && !utilisateurConnecte.photocandidat ) &&
                                                    <div className=' bg-white rounded-full flex flex-row items-center justify-center '> 
                                                        <FaUserCircle size={40} className=' text-2xl text-slate-200 bg-white font-[800] '/> 
                                                    </div>
                                                }
                                                {
                                                    ( utilisateurConnecte && utilisateurConnecte.role.code=="CANDIDAT" ) &&
                                                    <div className=' hidden sm:flex flex-col '>
                                                        <p className=' text-sm text-gray-500 font-bold '> {utilisateurConnecte && ( utilisateurConnecte.nom+" "+utilisateurConnecte.prenoms )} </p>
                                                        <p className=' text-xs text-gray-500 font-light '> {utilisateurConnecte && utilisateurConnecte.email} </p>
                                                    </div>
                                                }
                                                
                                                <BiCaretDown size={15}/> 
                                            </div>
                                        </div>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content width='48' >
                                        {
                                            ( utilisateurConnecte && utilisateurConnecte.role.code=="CONTROLEUR" ) && 
                                            <Dropdown.Link
                                                href={"/profil"}
                                                as="button"
                                            >
                                                <div className='button-dropdown py-2 text-sm text-gray-600 font-[500] flex flex-row items-center justify-start'>
                                                Contrôleur 
                                                </div>
                                            </Dropdown.Link>
                                        }
                                        
                                        {
                                            user && 
                                            <Dropdown.Link
                                                href={`/recrutementsuperieur/${lien}/profil`}
                                                method="get"
                                                as="button"
                                            >
                                                <div className='button-dropdown py-2 text-sm text-gray-600 font-[500] flex flex-row items-center justify-start'>
                                                <FaRegUser className='text-gray-700 text-lg me-2'/> Mon profil
                                                </div>
                                            </Dropdown.Link>
                                        }
                                        {
                                            user && 
                                            <Dropdown.Link
                                                href={"/sedeconnecter"}
                                                method="get"
                                                as="button"
                                                className=' '
                                            >
                                                <div className='button-dropdown py-2 text-sm text-gray-600 font-[500] flex flex-row items-center justify-start '>
                                                    <GrLogout className=' text-gray-700 text-xl me-2' /> Se déconnecter
                                                </div>
                                            </Dropdown.Link>
                                        }
                                        {
                                            !user && 
                                            <Dropdown.Link
                                                href={"/recrutementsuperieur/connexion"}
                                                method="get"
                                                as="button"
                                                className=' '
                                            >
                                                <div className='button-dropdown py-1 text-[16px] text-gray-900 font-[500] flex flex-row items-center justify-start gap-2 '>
                                                    <span> <FaLock className=' text-gray-500 hover:text-gray-600'/> </span>
                                                    <span className=' text-gray-400 hover:text-gray-600  font-semibold '>Connexion</span>
                                                </div>
                                            </Dropdown.Link>
                                        }

                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                    </div>
                </div>

            </nav>
    );
}

export default Compteutilisateur;