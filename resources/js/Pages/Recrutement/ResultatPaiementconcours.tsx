"use client";
import * as React from "react";
import Conditionscandidature from "@/Layouts/ConditionscandidatureLayout";
import { useState } from "react";
import HeadermainRecrutement from "@/Layouts/HeadermainRecrutementLayout";
import FootermainRecrutement from "@/Layouts/FootermainRecrutementLayout";
import ConfirmationInscriptionrecrutement from "@/Layouts/ConfirmationInscriptionrecrutamantLayout";
import Messageeffectuerpaiement from "@/Layouts/MessageeffectuerpaiementLayout";
import PaiementconcoursChoixmoyenpaiement from "@/Layouts/PaiementconcoursChoixmoyenpaiementLayout";
import ResultatPaiementconcours from "@/Layouts/ResultatPaiementconcoursLayout";

interface PropsInscriptionrecrutement{
    currentpage:string,
    utilisateur:User,
    coderesultat:string,
    postulation:Postulation,
    codeaction:string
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
}

interface Postulation{
  id:number,
  ordre:number,
  code:string,
  specialite:Specialite,
  typeconcours:Typeconcours_,
  domainereesao:Domainereesao_,
  discipline:Discipline_
  telephone_paiement:string,
  codepaiement:string,
  payspaiement:Pays,
  moyenpaiement:Moyenpaiement,
  montantpaye:number,
  etatpaiement:number,
  utilisateur:User,
  cree_le:string,
}

interface Typeconcours_{
  id:number;
  libelle:string;
  code:string;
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


interface Situationmatrimoniale {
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

interface Pays{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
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

interface Pays {
    id:number;
    code: string;
    indicatiftelephonique:string;
    libelle: string;
    moyenpaiements:Moyenpaiement[]
}

function Index({  currentpage  , utilisateur , coderesultat , postulation , codeaction }:PropsInscriptionrecrutement) {

  const [currentPage, setCurrentPage] = useState(currentpage);

  React.useEffect(()=>{
    setCurrentPage(currentpage)
  },[currentpage])

  return (
    <div className="min-h-screen bg-gray-200 ">
        <div className="min-h-screen w-full px-[5%] mx-auto shadow-non ">
            <div className=" min-h-screen  flex flex-col justify-between ">
                <div className="min-h-screen flex flex-row items-center justify-center ">
                    <ResultatPaiementconcours codeaction={codeaction} utilisateur={utilisateur} postulation={postulation} coderesultat={coderesultat}  />
                </div>
                
            </div>
          
        </div>
        
    </div>
  );
}

export default Index;
