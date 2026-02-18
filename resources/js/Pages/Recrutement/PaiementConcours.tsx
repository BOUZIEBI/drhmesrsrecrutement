"use client";
import * as React from "react";
import { useState } from "react";
import PaiementconcoursChoixmoyenpaiement from "@/Layouts/PaiementconcoursChoixmoyenpaiementLayout";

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
  paysuemoas:Pays[],
  moyenpaiements:Moyenpaiement[],
  codeaction:string,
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

interface Moyenpaiement{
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

interface Pays {
    id:number;
    code: string;
    indicatiftelephonique:string;
    libelle: string;
    moyenpaiements:Moyenpaiement[]
}

function Index({  currentpage , informationpaiement , candidat , codeaction , paysuemoas , moyenpaiements }:PropsInscriptionrecrutement) {
  
  const [currentPage, setCurrentPage] = useState(currentpage);

  React.useEffect(()=>{
    setCurrentPage(currentpage)
  },[currentpage])

  return (
    <div className="min-h-screen bg-gray-200 ">
        <div className="min-h-screen max-w-6xl xl:max-w-7xl mx-auto shadow-non ">
            <div className=" min-h-screen  flex flex-col justify-between ">
                <div className="min-h-screen flex flex-row items-center justify-center ">
                    <PaiementconcoursChoixmoyenpaiement codeaction={codeaction} candidat={candidat} informationpaiement={informationpaiement}  moyenpaiements={moyenpaiements} pays={paysuemoas} />
                </div>
                
            </div>
          
        </div>
        
    </div>
  );
}

export default Index;
