"use client";

import * as React from "react";
import Headermain from "@/Layouts/HeadermainLayout";
import Conditionscandidature from "@/Layouts/ConditionscandidatureLayout";
import Resultatsrecrutement from "@/Layouts/ResultatsrecrutementLayout";
import { useState } from "react";
import Footermain from "@/Layouts/FootermainLayout";
import CarouselDrh from "@/Layouts/CarouselDrhLayout";
import Actualites from "@/Layouts/ActualitesLayout";
import Communiqueancien from "@/Layouts/CommuniqueanncienLayout";
import Marquee from "@/Layouts/MarqueeLayout";

interface PropsConcours{
    concours:Concours[],
    unconcours:Concours,
    currentpage:string,
    concoursMemetype:Concours[],
    listeconcourspanier:Concours[],
    userconnecte:Utilisateur,
    associationconcoursepreuvethemes:Associationconcoursepreuvetheme[],
    statutpreparation:string,
    typeabonnement:Typeabonnment,
    enregistrementmessage:string
}

interface Typeabonnment{
    id:number,
    code:string,
    libelle:string,
    nombremois:number,
    montant:number,
    statut:number
}

interface Utilisateur{
    id: number;
    nom: string;
    code: string;
    prenoms: string;
    telephone:string;
    email: string;
    fonction:string;
    sexe: string;
    statut:number,
    is_active:number,
    role:Role
}

interface Role{
    id: number;
    libelle: string;
    description: string;
    code: string;
}

interface Concours{
    id:number,
    code:string,
    titre:string,
    description:string,
    objectif:string,
    prerequis:string,
    imageconcours:string,
    coursconcours:string,
    date_ouverture:string,
    date_cloture:string,

    cree_par:string,
    cree_le:string,
    modifie_par:string,
    modifie_le:string,
    publie_le:string,

    contenu:string,
    slug:string,
    ancien_prix:number,
    nouveau_prix:number,
    mode:number,
    ispublish:number,
    active:number,
    nombrevue:number,
    grade:Grade,
    categorie:Categorie
    typeconcours:Typeconcours,
    epreuves:Epreuve[],
    themes:Theme[]
}

interface Grade{
  id: number;
  libelle: string;
  description: string;
  code: string;
  mode:number
}
interface Categorie{
  id:number,
  libelle:string,
  description:string,
  code:string,
  mode:number
}

interface Typeconcours{
  id:number,
  libelle:string,
  description:string,
  code:string,
  mode:number
}

interface Epreuve{
  id:number,
  libelle:string,
  description:string,
  code:string,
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

interface Typeconcours{
  id:number,
  libelle:string,
  description:string,
  code:string
}

interface Epreuve{
  id:number,
  libelle:string,
  description:string,
  code:string,
}

interface Associationconcoursepreuvetheme{
    id:number,
    concours:Concours,
    epreuve:Epreuve,
    theme:Theme
}

interface Associationconcoursepreuvetheme{
    concours:Concours,
    epreuve:Epreuve,
    theme:Theme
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

function Index({  currentpage }:PropsConcours) {
  
  const [currentPage, setCurrentPage] = useState(currentpage);

  //const {ajouterAssociationconcoursepreuvethemesajoutes , associationconcoursepreuvethemesajoutes, ajouterEmailenvoicode , ajouterCodeverificationemail , ajouterCodeverificationpassword , ajouterQuestions, ajouterRoles , ajouterCodeepreuve, ajouterCodetheme , ajouterConcours , ajouterThemes, ajouterEpreuves , rolesajoutes , ajouterUtilisateurs , ajouterUtilisateur , ajouterTypeconcours , ajouterCategorieconcours , ajouterGradeconcours , ajouterUnconcours , ajouterUtilisateurconnecte ,  }=useStore()
  
  React.useEffect(()=>{
    setCurrentPage(currentpage)
  },[currentpage])


  const renderPage = () => {
    switch (currentPage) {
      
      case 'accueil':
        return (
          <>
            {/* Hero Section with Carousel */}
            <section id="accueil">
                <CarouselDrh/>
                <Actualites/>
                <Communiqueancien/>
            </section>
            
          </>
        );
    }
  };

  return (
    <div className=" min-h-screen p-0 m-0 bg-gray-100 ">
      <div className=" max-w-6xl mx-auto shadow-2xl ">
          <div className=" min-h-screen flex flex-col justify-between ">
              <div>
                <Headermain
                  currentPage={currentPage} 
                  setCurrentPage={setCurrentPage}
                  onContestSelect={(id) => {
                  //setSelectedContestId(id);
                  setCurrentPage('contest-details');
                  }}
                />
                {renderPage()}
              </div>
              <div className=" ">
                <Footermain/>
              </div>
          </div>
      </div>
    </div>
  );
}

export default Index;
