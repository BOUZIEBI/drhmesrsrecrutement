"use client";
import * as React from "react";
import { useState } from "react";
import Spinner from "@/Components/Spinner";
import { Link, useForm } from '@inertiajs/react';

interface PropsInscriptionrecrutement{
  naturepieceidentites:Naturepiece[],
  situationmatrimoniales:Situationmatrimoniale[],
  typerecrutements:Typerecrutement[],
  enregistrementmessage:string,
  currentpage:string,
  emplois:Emploi[],
  handicaps:Handicap[],
  candidatsessionprecedentes:Candidatsessionprecedente[],
  typeconcours:Typeconcours[],
  candidat:Candidat,
  informationpaiement:Informationpaiement,
  resultatverificationcode:string,
  codeaction:string,
}

interface Naturepiece {
  id:number;
  code: string;
  libelle: string;
}

interface Situationmatrimoniale {
  id:number;
  code: string;
  libelle: string;
}

interface Typerecrutement {
  id:number;
  code: string;
  libelle: string;
}

interface Emploi {
  id:number;
  code: string;
  libelle: string;
  grade: string;
}

interface Handicap {
  id:number;
  code: string;
  libelle: string;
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

interface Informationpaiement{
  id:number;
  montant:number;
  frais:number;
  cree_par:string;
  cree_le:string;
  modifie_par:string;
  modifie_le:string;
  mode:number;
}


interface Candidat{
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
    nationalite: Nationalite;
    numeropiece: string;
    datenominationemploiactuel: string;
    matricule: string;
    ministereinstitutiondorigine: string;
    diplome: string;
    dateobtentiondiplome: string;
    themesoutenance: string;
    ecoledelivrediplome: string;
    nombrepublication: number;
    handicap: Handicap;
    affirmationpostulation: string;
    affirmationcandidaturevalidee: string;
    affirmationhandicap: string;
    numeroinscriptionsessionprecedente: string;
    codestatut: string;
    statut: number;
    role: Role;
    paysresidence: Pays;
    naturepieceidentite: Naturepieceidentite;
    situationmatrimoniale: Situationmatrimoniale;
    typerecrutement: Typerecrutement;
    emploi: Emploi;
    paysobtentiondiplome: Pays;
    typeconcours: Typeconcours;
    domainereesao: Domainereesao;
    discipline: Discipline;
    mode: number
    specialite: Specialite;
    etapeinscription: string;
    code_activation: string;
    expires_at: string;
    cree_le: string;
    modifie_le: string;
    cree_par: string;
    modifie_par: string;
}
interface Specialite{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}
interface Discipline{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}
interface Domainereesao{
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
interface Emploi{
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

interface Role{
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

interface Candidatsessionprecedente{
    id: number;
    nom: string;
    prenoms: string;
    code: string;
    matricule: string;
    telephone:string;
    email: string;
    datenaissance:string;
    lieunaissance:string;
    sexe: string;
    statut:number,
}


interface Proposition{
    id:number,
    libelle:string,
    imageproposition:string,
    souslibelle:string,
    code:string,
    identifiant:string,
    mode:number,
    reponse:string,
}


export interface Question {
  id:number,
  libelle:string,
  souslibelle:string,
  imagequestion:string,
  correctanswer:number,
  pistesolution:string,
  imageexplication:string,
  code:string,
  typexercice:string,
  propositions:Proposition[]
}

export interface Theme {
  id:number,
  titre:string,
  code:string,
  mode:number,
  questions: Question[];
}


function Index({  currentpage , informationpaiement , candidat , resultatverificationcode , codeaction }:PropsInscriptionrecrutement) {
  
    const [currentPage, setCurrentPage] = useState(currentpage);
    const [isLoading, setIsLoading] = useState(false);
  //const {ajouterAssociationconcoursepreuvethemesajoutes , associationconcoursepreuvethemesajoutes, ajouterEmailenvoicode , ajouterCodeverificationemail , ajouterCodeverificationpassword , ajouterQuestions, ajouterRoles , ajouterCodeepreuve, ajouterCodetheme , ajouterConcours , ajouterThemes, ajouterEpreuves , rolesajoutes , ajouterUtilisateurs , ajouterUtilisateur , ajouterTypeconcours , ajouterCategorieconcours , ajouterGradeconcours , ajouterUnconcours , ajouterUtilisateurconnecte ,  }=useStore()
  
    React.useEffect(()=>{
        setCurrentPage(currentpage)
        setData('country',candidat.paysresidence.code)
        setData('phone',candidat.telephone)
        //setData('codeaction',codeaction)
        setTimeout(() => {
            setIsLoading(false);
            if ( codeaction=="nouvellepostulation" ) {
              get(route('voirpaiement.concours.nouvellepostulation'));
            }else{
              get(route('voir.paymentconcours.index'));
            }
            
        }, 4000);
    },[candidat])

    

    const { data, setData, get, errors, processing , reset } = useForm<{
        country:string,
        phone: string,
        //codeaction:string
    }>({
        country: candidat.paysresidence.code,
        phone: candidat.telephone,
        //codeaction:''
    });

  return (
    <div className="min-h-screen bg-gray-200 ">
        <div className=" max-w-6xl xl:max-w-7xl mx-auto shadow-non ">
            <div className=" min-h-screen flex flex-row justify-center items-center ">
                <div className=" flex flex-row items-center justify-center gap-4 ">
                    <Spinner />
                </div>
            </div>
          
        </div>
        
    </div>
  );
}

export default Index;
