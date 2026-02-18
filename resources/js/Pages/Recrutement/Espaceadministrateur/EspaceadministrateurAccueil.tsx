import React, { useEffect, useMemo, useState } from "react";
import {
    Menu,
    Home,
    FileText,
    Settings,
    Users,
    Search,
    Bell,
    User,
    X,
    LucidePencilLine,
} from "lucide-react";
import HeadermainEspacecompte from "@/Layouts/HeadermainEspacecompteLayout";
import useStore from "@/store";
import { Link, usePage } from "@inertiajs/react";
import { AiFillFilePdf, AiOutlineCheck, AiOutlineFilePdf, AiOutlineForm } from "react-icons/ai";
import {
    BsDatabaseFill,
    BsFileEarmarkPdf,
    BsFillInfoCircleFill,
    BsHouseDoor,
    BsPencilSquare,
} from "react-icons/bs";
import { FaCheck, FaCog, FaDatabase, FaFolder, FaFolderOpen, FaGraduationCap, FaHome, FaPencilAlt, FaUserFriends, FaUsers } from "react-icons/fa";
import { FaFilePen, FaHouse } from "react-icons/fa6";
import FootermainRecrutement from "@/Layouts/FootermainRecrutementLayout";
import FootermainEspacecompte from "@/Layouts/FootermainEspacecompteLayout";
import CarouselEspacecandidat from "@/Layouts/CarouselEspacecandidatLayout";
import AsidemainEspacecompte from "@/Layouts/AsidemainEspacecompteLayout";

interface PropsEspaceadministrateur {
    utilisateurConnecte: User;
    currentPage: string;
    sessionrecrutement: Sessionrecrutement;
    concourslance:Concourslance
}

interface Role {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    modifie_le: string;
    mode: number;
    menuitems: Menuitem[];
}

interface Menuitem {
    id: number;
    libelle: string;
    code: string;
    path: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    modifie_le: string;
    mode: number;
    groupeitem: Groupeitem;
}

interface Groupeitem {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    modifie_le: string;
    mode: number;
}

interface User {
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
    mode: number;
    etapeinscription: string;
    code_activation: string;
    expires_at: string;
    cree_le: string;
    modifie_le: string;
    cree_par: string;
    modifie_par: string;
    typeconcours: Typeconcours;
    inscription: Inscription;
    role: Role;
    photocandidat: Photocandidat_data;
}

interface Photocandidat_data {
    id: number;
    filename: string;
    extension: string;
    code: string;
    url: string;
    path: string;
    thumb_url: string;
    thumb_path: string;
    taille: number;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    modifie_le: string;
    mode: number;
}

interface Inscription {
    id: number;
    telephone_paiement: string;
    code: string;
    codecandidat: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    modifie_le: string;
    mode: number;
    payspaiement: Pays;
    moyenpaiement: Moyenpaiement;
    montantpaye: number;
    is_active: number;
}

interface Moyenpaiement {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
}

interface Typeconcours {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    domainereesaos: Domainereesao[];
}

interface Domainereesao {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    disciplines: Discipline[];
}

interface Discipline {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    specialites: Specialite[];
}

interface Specialite {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
}

interface Pays {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
}

interface Sessionrecrutement {
    id: number;
    libelle: string;
    code: string;
    datedebut: string;
    datefin: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
    modifie_le: string;
    mode: number;
    typesession: Typesession;
}

interface Typesession {
    id: number;
    libelle: string;
    code: string;
    cree_par: string;
    cree_le: string;
    modifie_par: string;
}

interface Concourslance{
    id:number,
    anneeconcours:string,
    libelle:string,
    code:string,
    typesession:Typesession,
    assistant_type_concours:Assistant_type_concours,
    attache_recherche_type_concours:Attache_recherche_type_concours,
    assistant_chef_clinique_type_concours:Assistant_chef_clinique_type_concours,
    communique_periode_entretien:Communique_periode_entretien,
    liste_ue_fondamentale_assistant:Liste_ue_fondamentale_assistant,
    liste_ue_fondamentale_attaches_recherche:Liste_ue_fondamentale_attaches_recherche,
    liste_ue_fondamentale_assistants_chef_clinique:liste_ue_fondamentale_assistants_chef_clinique,
    guide_notation_entretien1:Guide_notation_entretien1,
    guide_notation_entretien2:Guide_notation_entretien2,
    autre_document1:Autre_document1,
    autre_document2:Autre_document2,
    procedure_inscription:Procedure_inscription,
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:string,
    is_active:string,
    statut_assistants:number,
    statut_assistant_chef_clinique:number,
    statut_attaches_recherche:number,
    deuxieme_phase_date_debut:string,
    premiere_phase_date_fin:string,
    premiere_phase_date_debut:string,
    deuxieme_phase_date_fin:string,
    troisieme_phase_date_debut:string,
    troisieme_phase_date_fin:string,
    lieu_reception_dossier:string,
    lieu_entretien:string,
    lieu_deliberation:string,
}

interface Assistant_type_concours{
    id:number,
    filename_condition_candidature:string,
    extension_condition_candidature:string,
    libelle_condition_candidature:string,
    code_condition_candidature:string,
    url_condition_candidature:string,
    path_condition_candidature:string,
    thumb_url_condition_candidature:string,
    thumb_path_condition_candidature:string,
    nom_personalise_condition_candidature:string,
    taille_condition_candidature:number,
    filename_piece_fournir:string,
    extension_piece_fournir:string,
    libelle_piece_fournir:string,
    code_piece_fournir:string,
    url_piece_fournir:string,
    path_piece_fournir:string,
    thumb_url_piece_fournir:string,
    thumb_path_piece_fournir:string,
    nom_personalise_piece_fournir:string,
    taille_piece_fournir:number
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
}
interface Attache_recherche_type_concours{
    id:number,
    filename_condition_candidature:string,
    extension_condition_candidature:string,
    libelle_condition_candidature:string,
    code_condition_candidature:string,
    url_condition_candidature:string,
    path_condition_candidature:string,
    thumb_url_condition_candidature:string,
    thumb_path_condition_candidature:string,
    nom_personalise_condition_candidature:string,
    taille_condition_candidature:number,
    filename_piece_fournir:string,
    extension_piece_fournir:string,
    libelle_piece_fournir:string,
    code_piece_fournir:string,
    url_piece_fournir:string,
    path_piece_fournir:string,
    thumb_url_piece_fournir:string,
    thumb_path_piece_fournir:string,
    nom_personalise_piece_fournir:string,
    taille_piece_fournir:number
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
}
interface Assistant_chef_clinique_type_concours{
    id:number,
    filename_condition_candidature:string,
    extension_condition_candidature:string,
    libelle_condition_candidature:string,
    code_condition_candidature:string,
    url_condition_candidature:string,
    path_condition_candidature:string,
    thumb_url_condition_candidature:string,
    thumb_path_condition_candidature:string,
    nom_personalise_condition_candidature:string,
    taille_condition_candidature:number,
    filename_piece_fournir:string,
    extension_piece_fournir:string,
    libelle_piece_fournir:string,
    code_piece_fournir:string,
    url_piece_fournir:string,
    path_piece_fournir:string,
    thumb_url_piece_fournir:string,
    thumb_path_piece_fournir:string,
    nom_personalise_piece_fournir:string,
    taille_piece_fournir:number
    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    mode:number
}

interface Communique_periode_entretien{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Liste_ue_fondamentale_assistant{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Liste_ue_fondamentale_attaches_recherche{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface liste_ue_fondamentale_assistants_chef_clinique{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}
interface Guide_notation_entretien1{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}    
interface Guide_notation_entretien2{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}    
interface Autre_document1{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}  
interface Autre_document2{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}   
interface Procedure_inscription{
    id:number,
    filename:string,
    extension:string,
    libelle:string,
    code:string,
    url:string,
    path:string,
    thumb_url:string,
    thumb_path:string,
    nom_personalise:string,
    taille:number,
    cree_par:string,
    cree_l:string,
    modifie_par:string,
    modifie_le:string,
    mode:number,
}  


export default function Index({
    utilisateurConnecte,
    currentPage,
    sessionrecrutement,
    concourslance
}: PropsEspaceadministrateur) {
    const user = usePage().props.auth.user;

    const [acces_tableaubord_groupe, setAcces_tableaubord_groupe]=useState(false);
    const [acces_administration_groupe, setAcces_administration_groupe]=useState(false);
    const [acces_parametrage_groupe, setAcces_parametrage_groupe]=useState(false);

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


    const { ajouterSidebarOpen, isSidebarOpen } = useStore();

    useEffect(() => {
        ajouterSidebarOpen(true);
    }, [utilisateurConnecte]);

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
            {/* Header fixe */}
            <HeadermainEspacecompte
                utilisateurConnecte={utilisateurConnecte}
                titrerecrutement=""
                soustitrerecrutement=""
            />

            <div className="flex pt-16 h-full overflow-hidden">
                {/* Aside fixe à gauche */}
                <div className=" hidden lg:block ">
                    <AsidemainEspacecompte utilisateurConnecte={utilisateurConnecte} currentPage={currentPage} />
                </div>
                
                {/* Contenu principal */}
                <main
                    className={`flex-1 lg:ml-16 overflow-auto transition-all duration-300 bg-slate-100 ${
                        isSidebarOpen ? " lg:ml-[18rem]  " : " lg:ml-16 "
                    }`}
                >
                    <div className=" min-h-screen flex flex-col justify-between ">
                        <div className=" p-8">
                            <h2 className="text-3xl font-bold text-gray-800 mb-6">
                                Bienvenue,{" "}
                                {utilisateurConnecte.nom +
                                    " " +
                                    utilisateurConnecte.prenoms}{" "}
                            </h2>

                            <div className="grid grid-cols-1 mb-8">
                                <div className="bg-slate-50 p-6 rounded-xl shadow-slate-50 transition-shadow border border-gray-100 flex flex-row items-center justify-start gap-4">
                                    <div className=" bg-white p-2 shadow-card rounded-lg flex items-center justify-center mb-4">
                                        <FaHome className="w-6 h-6 md:w-12 md:h-12 text-yellow-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-600 mb-2">
                                            RECRUTEMENT DU MINISTERE DE
                                            L'ENSEIGNEMENT SUPERIEUR ET DE LA
                                            RECHERCHE SCIENTIFIQUE
                                        </h3>
                                        <p className="text-gray-400 text-sm">
                                            DRH MESRS -{" "}
                                            {concourslance.anneeconcours}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="p-6 rounded-sm shadow-card border border-gray-100 bg-white">
                                    <h3 className="text-sm uppercase  font-bold text-gray-700 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                                        RECRUTEMENT DRH MESRS -{" "}
                                        {concourslance.anneeconcours}
                                    </h3>
                                    <CarouselEspacecandidat />
                                </div>
                                <div className="px-4 py-6 rounded-sm shadow-card shadow-cyan-500/50 border border-gray-100 bg-white">
                                    <h3 className="text-sm uppercase  font-bold text-red-500 mb-4 flex flex-row items-center justify-start gap-1 font-arial">
                                        <span>
                                            <BsFillInfoCircleFill size={16} />
                                        </span>
                                        FELICITATION POUR L’OUVERTURE DE VOTRE
                                        COMPTE
                                    </h3>
                                    <p className=" text-lg text-gray-600 font-medium ">
                                        Plateforme de la Direction des
                                        Ressources Humaines (DRH) du Ministère
                                        de l'Enseignement Supérieur et de la
                                        Recherche Scientifique (MESRS).
                                    </p>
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
