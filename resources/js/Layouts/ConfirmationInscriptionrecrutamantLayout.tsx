import TextInput from '@/Components/TextInput';
import { formatFrenchDate } from '@/utils/FonctionUtils';
import { Link, useForm } from '@inertiajs/react';
import { Dot, Eye, EyeOff , Search, ChevronDown, X,TriangleAlert , ChevronsLeft, ArrowRight } from 'lucide-react';
import React, { useState , useMemo } from 'react';
import { BiSolidFilePdf } from 'react-icons/bi';
import toast, { Toaster } from 'react-hot-toast';
import { Card } from '@/Components/ui/card';
import { Button } from '@headlessui/react';
import { BsCreditCard2BackFill } from "react-icons/bs";
import CodeValidator from '@/utils/CodeValidator';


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
    diplome: Diplome;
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
    grade:Grade;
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
interface Diplome{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}
interface Grade{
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

interface Naturepiece {
  id:number;
  code: string;
  libelle: string;
}

interface Typerecrutement{
  id:number;
  code: string;
  libelle: string;
}

interface Emploi{
  id:number;
  code: string;
  libelle: string;
  grade: string;
}

interface Handicap{
  id:number;
  code: string;
  libelle: string;
}

interface Nationalite{
    id:number;
    libelle:string;
    code:string;
    cree_par:string;
    cree_le:string;
    modifie_par:string;
}

interface FormErrors {
  codevalidation?: string;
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

                   
interface NewsFormErrorsData {
  codevalidation: string;
}

interface NewsFormData {
    codevalidation: string;
}


interface InformationsgeneralesaurecrutementProps {
  candidat:Candidat,
  informationpaiement:Informationpaiement,
  resultatverificationcode:string
}
                   
const ConfirmationInscriptionrecrutement: React.FC<InformationsgeneralesaurecrutementProps> = ({ candidat ,informationpaiement , resultatverificationcode }) => {
    
    const [isLoading, setIsLoading] = useState(false);
    //console.log(resultatverificationcode)
    const [nom, setNom]=useState('');
    const [prenoms, setPrenoms]=useState('');
    const [email, setEmail]=useState('');
    const [telephone, setTelephone]=useState('');
    const [codecandidat, setCodecandidat]=useState('');
    const [sexe, setSexe]=useState('');
    const [paysresidence, setPaysresidence]=useState('');
    const [lieuresidence, setLieuresidence]=useState('');
    const [datenaissance, setDatenaissance]=useState('');
    const [lieunaissance, setLieunaissance]=useState('');
    const [nationalite, setNationalite]=useState('');
    const [naturepieceidentite, setNaturepieceidentite]=useState('');
    const [numeropiece, setNumeropiece]=useState('');
    const [situationmatrimoniale, setSituationmatrimoniale]=useState('');
    const [typerecrutement, setTyperecrutement]=useState('');
    const [typerecrutementCode, setTyperecrutementCode]=useState('');
    const [emploi, setEmploi]=useState('');
    const [datenominationemploiactuel, setDatenominationemploiactuel]=useState('');
    const [matricule, setMatricule]=useState('');
    const [grade, setGrade]=useState('');
    const [ministere_institutionorigine, setMinistere_institutionorigine]=useState('');
    const [diplome, setDiplome]=useState('');
    const [dateobtentiondiplome, setDateobtentiondiplome]=useState('');
    const [paysobtentiondiplome, setPaysobtentiondiplome]=useState('');
    const [themesoutenance, setThemesoutenance]=useState('');
    const [ecoledilivrediplome, setEcoledelivrediplome]=useState('');
    const [nombrepublication, setNombrepublication]=useState(0);
    const [affirmationhandicap, setAffirmationhandicap]=useState('');
    const [handicap, setHandicap]=useState('');
    const [affirmationpostulation, setaffirmationpostulation]=useState('');
    const [affirmationcandidaturevalidee, setAffirmationcandidaturevalidee]=useState('');
    const [numeroinscriptionsessionprecedente, setNumeroinscriptionsessionprecedente]=useState('');
    const [typeconcours, setTypeconcours]=useState('');
    const [domainereesao, setDomainereesao]=useState('');
    const [discipline, setDiscipline]=useState('');
    const [specialite, setSpecialite]=useState('');

    const [montant, setMontant]=useState(0);
    const [frais, setFrais]=useState(0);
    const [totalapayer, setTotalapayer]=useState(0);

    const [errorverificationcode, setErrorverificationcode]=useState("")

    const handleCodevalidationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      setData('codevalidation',e.target.value)
            // Clear error when user starts typing
      if (errors_[name as keyof NewsFormData]) {
        setErrors_(prev => ({
          ...prev,
          [name]: undefined
        }));
      }
    };

    React.useEffect(() => {
      setNom(candidat.nom?candidat.nom:"")
      setPrenoms(candidat.prenoms?candidat.prenoms:"")
      setEmail(candidat.email?candidat.email:"")
      setTelephone(candidat.telephone?candidat.telephone:"");
      setSexe(candidat.sexe?candidat.sexe:"");
      setPaysresidence(candidat.paysresidence?candidat.paysresidence.libelle:"")
      setLieuresidence(candidat.lieunaissance);
      setDatenaissance(candidat.datenaissance);
      setLieunaissance(candidat.lieunaissance);
      setNationalite(candidat.nationalite?candidat.nationalite.libelle:"");
      setNaturepieceidentite(candidat.naturepieceidentite?candidat.naturepieceidentite.libelle:"");
      setNumeropiece(candidat.numeropiece)
      setSituationmatrimoniale(candidat.situationmatrimoniale?candidat.situationmatrimoniale.libelle:"");
      setTyperecrutement(candidat.typerecrutement?candidat.typerecrutement.libelle:"");
      setTyperecrutementCode(candidat.typerecrutement?candidat.typerecrutement.code:"")
      setEmploi(candidat.emploi?candidat.emploi.libelle:"");
      setDatenominationemploiactuel(candidat.datenominationemploiactuel);
      setMatricule(candidat.matricule);
      setGrade(candidat.grade?candidat.grade.libelle:"")
      setMinistere_institutionorigine(candidat.ministereinstitutiondorigine);
      setDiplome(candidat.diplome?candidat.diplome.libelle:"");
      setDateobtentiondiplome(candidat.dateobtentiondiplome);
      setPaysobtentiondiplome(candidat.paysobtentiondiplome?candidat.paysobtentiondiplome.libelle:"");
      setThemesoutenance(candidat.themesoutenance);
      setEcoledelivrediplome(candidat.ecoledelivrediplome);
      setNombrepublication(candidat.nombrepublication)
      setAffirmationhandicap(candidat.affirmationcandidaturevalidee)
      setHandicap(candidat.handicap?candidat.handicap.libelle:"")
      setaffirmationpostulation(candidat.affirmationpostulation);
      setAffirmationcandidaturevalidee(candidat.affirmationcandidaturevalidee);
      setNumeroinscriptionsessionprecedente(candidat.numeroinscriptionsessionprecedente);
      setTypeconcours(candidat.typeconcours?candidat.typeconcours.libelle:"");
      setDomainereesao(candidat.domainereesao?candidat.domainereesao.libelle:"");
      setDiscipline(candidat.discipline?candidat.discipline.libelle:"");
      setSpecialite(candidat.specialite?candidat.specialite.libelle:"")
      setCodecandidat(candidat.code);
      setData('codecandidat',candidat.code)
    }, [candidat]);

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

    React.useEffect(() => {
      setErrorverificationcode(resultatverificationcode);
      const newErrors: FormErrors = {};
      if (resultatverificationcode=="codeerrone") {
        notify_message("Le code est erroné")
        errors_.codevalidation='Le code est erroné';
      }else if(resultatverificationcode=="codeexpire"){
        notify_message("Le code a expiré")
      }
      console.log(resultatverificationcode)
    }, [resultatverificationcode,candidat]);
       

      React.useEffect(() => {
        setMontant(informationpaiement.montant)
        setFrais(informationpaiement.frais)
        setTotalapayer(informationpaiement.montant+informationpaiement.frais)
      }, [informationpaiement]);
       
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmpassword, setShowConfirmpassword] = useState(false);

    const [formData, setFormData] = useState<NewsFormData>({
        codevalidation: '',
    });
                     
    const { data, setData, post, errors, processing , reset } = useForm<{
        codevalidation: string,
        codecandidat:string,
    }>({
        codevalidation: '',
        codecandidat:codecandidat,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const statutOptions = [
      { value: "MASCULIN", label: 'MASCULIN' },
      { value: "FEMININ" , label: 'FEMININ' }
    ];

    const affirmationhandicapOptions = [
      { value: "OUI", label: 'OUI' },
      { value: "NON" , label: 'NON' }
    ];

    const affirmationpostulationprecedenteOptions = [
      { value: "OUI", label: 'OUI' },
      { value: "NON" , label: 'NON' }
    ];

    const affirmationcandidaturevalideeOptions = [
      { value: "OUI", label: 'OUI' },
      { value: "NON" , label: 'NON' }
    ];
                  

    const retourner=()=>{
      history.back()
    }

    const [errors_, setErrors_] = useState<FormErrors>({});
    const validateForm = (): boolean => {
      const newErrors: FormErrors = {};

      if (!formData.codevalidation.trim()) {
        newErrors.codevalidation = 'Le code est requis';
      }else if (formData.codevalidation.length!=6 || !CodeValidator(formData.codevalidation)) {
        newErrors.codevalidation = 'Le code est erroné';
      }
     
      setErrors_(newErrors);
      return Object.keys(newErrors).length === 0;

    };

    const notify = () => toast.error("Erreur sur des informations , veuillez corriger et ressayer.");
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        if (!validateForm()){
          notify();
          setTimeout(() => {
            setIsLoading(false);
          }, 2000);
          return;
        }

        post(route('codevalidationpaiement'));
        setTimeout(() => {
          //setIsLoading(false);
        }, 2000);

    };
             
    return (
      <div className=" shadow-lg mt-4 mb-8 bg-white mx-4 lg:mx-0 ">
            <div><Toaster  position="top-center" reverseOrder={false} /></div>                
            <input id="toast" name="toast" type='hidden' />
            <div className=' px-8 pb-8'>
                <div className=' border-b border-b-gray-200 pb-4 px-4 '>
                    <div className=' '>
                        <h5 className=' text-[12px] font-semibold uppercase font-arial text-gray-500 text-center pt-4 '> recapitulatif des informations </h5>        
                    </div>
                    <div>
                        <a onClick={retourner} className=' text-red-500 font-bold font-arial mt-3 flex flex-row items-center justify-start text-[10px] cursor-pointer hover:text-red-600 '> <span className=' flex flex-row items-center justify-start '><ChevronsLeft  size={20} className=' -ml-2.5 ' /><ChevronsLeft size={20} className=' -ml-2 '/></span> Retour</a>
                    </div>
                </div> 

                <div className=' grid grid-cols-1 md:grid-cols-2  gap-4 gap-md-5 md:gap-8 pt-4 px-2 md:px-8 lg:px-16 py-2 '>

                    <div className=' '>
                        <h2 className=' text-lg md:text-xl text-green-700 uppercase text-start font-bold font-arial mb-3 '>Informations genarales</h2>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase  '> Nom : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {nom} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Prenoms : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {prenoms} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> email : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {email} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> telephone : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {telephone} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> genre : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {sexe=="MASCULIN" && "Masculin"} {sexe=="FEMININ" && "Feminin"}</span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Pays de residence : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {paysresidence} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Lieu de residence : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {lieuresidence} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Date de naissance : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {datenaissance && formatFrenchDate(datenaissance)} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Lieu de naissance : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {lieunaissance} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Nationalite : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {nationalite} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Nature de la piece : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {naturepieceidentite} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Numero de la piece : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {numeropiece} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Situation matrimoniale : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {situationmatrimoniale} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Type de recrutement : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {typerecrutement} </span>
                        </div>
                        { typerecrutementCode=="GC" &&
                          <>
                            <div className='  mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> emploi : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {emploi} </span>
                            </div>
                            <div className=' mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Date d'effet de la nomination dans l'emploi actuel  : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {datenominationemploiactuel && formatFrenchDate(datenominationemploiactuel)}  </span>
                            </div>
                            <div className=' mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> matricule : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {matricule} </span>
                            </div>
                            <div className=' mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Grade : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {grade} </span>
                            </div>
                            <div className=' mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> ministere ou institution d'orinine : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {ministere_institutionorigine} </span>
                            </div>
                          </>
                        }
                        
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Diplôme : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold uppercase '> {diplome} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Date d'obtention du diplôme : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {dateobtentiondiplome && formatFrenchDate(dateobtentiondiplome)} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Pays d'obtention du diplôme : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {paysobtentiondiplome} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Theme de Soutenance : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {themesoutenance} </span>
                        </div>
                        <div className=' mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Ecole ou Université ayant Délivré Le Diplôme: </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-bold '> {ecoledilivrediplome} </span>
                        </div>
                        <div className=' flex flex-row items-start justify-start gap-2 mb-3 '>
                            <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Nombre de publication : </label>
                            <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {nombrepublication} publication(s) </span>
                        </div>
                        {
                          affirmationhandicap=="OUI" &&
                          <div className=' mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Handicap : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {handicap} </span>
                          </div>
                        }
                        {
                          affirmationhandicap=="NON" &&
                          <div className=' mb-3 '>
                              <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Handicap : </label>
                              <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {affirmationhandicap} </span>
                          </div>
                        }

                        <div className=' mb-3 mt-8 '>
                          <h2 className=' text-lg md:text-xl text-green-700 uppercase text-start font-bold font-arial mb-3 '>postulation</h2>
                        </div>
                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-medium uppercase '> Type de recrutement : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {typerecrutement} </span>
                        </div>
                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Domaine reesao : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {domainereesao} </span>
                        </div>
                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Discipline : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {discipline} </span>
                        </div>
                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Specialite : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semi '> {specialite} </span>
                        </div>
                    </div>          
                    <div className=' '>
                        <h2 className=' text-lg md:text-xl text-green-700 uppercase text-start font-bold font-arial mb-3 '>Informations paiement</h2>
                        
                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Montant : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {montant} FCFA </span>
                        </div>

                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Frais : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {frais} FCFA </span>
                        </div>

                        <div className=' mb-3 '>
                          <label className=' text-sm md:text-lg text-gray-800 font-normal uppercase '> Total a payer : </label>
                          <span className=' text-sm md:text-lg text-[#FFAC1C] font-semibold '> {totalapayer} FCFA </span>
                        </div>
                        <p className='text-[13px] text-gray-700 font-normal '>
                          Un code vous a été envoyé à l'adresse <span className=' text-black font-arial font-bold '> {email} </span>, <br/> Veuillez saisir ce code pour pouvoir effectuer le paiement. 
                        </p>
                        {
                          resultatverificationcode=="codeexpire" &&
                          <div className="flex items-center flex-row justify-start p-4 mb-4 text-sm text-bg-danger-strong rounded-base bg-danger-soft bg-green-100 rounded-md mt-2" role="alert">
                            <span>
                              <svg className="w-4 h-4 me-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>
                            </span>
                            <span className="font-medium me-1">L'ancien code a expiré, un nouveau code est envoyé à l'adresse <span className=' text-black font-arial font-bold ml-1 '> {email} </span> </span> 
                          </div>
                        }
                        
                        <form className='' onSubmit={handleSubmit} >
                          <TextInput
                            id="codevalidation"
                            type="text"
                            name="codevalidation"
                            value={formData.codevalidation}
                            className={` placeholder:text-gray-600 placeholder:font-medium placeholder:uppercase text-gray-700 font-semibold mt-2 shadow-lg placeholder:text-sm text-sm border-1 block w-full
                              ${
                                errors_.codevalidation
                                ? 'border-red-500 focus:ring-1 ' 
                                : 'border-gray-500 focus:ring-3 focus:ring-blue-300 '
                              }
                            `} 
                            placeholder='Entrer votre code de validation'
                            autoComplete='off'
                            maxLength={6}
                            pattern="[0-9]*"
                            minLength={6}
                            onChange={handleCodevalidationChange}
                            required={true}
                            
                          />
                          {errors_.codevalidation && <p className="mt-1 text-xs text-red-600">{errors_.codevalidation}</p>}
                            
                          <Button type='submit' disabled={processing} className={ ' inline-flex flex-row items-center justify-start gap-2 bg-red-700 text-white text-sm font-bold px-4 py-2 rounded-lg mt-2 hover:bg-red-800 focus:ring-red-300 focus:ring-4'}>
                            <BsCreditCard2BackFill/> Procéder au paiement
                          </Button> 
                                               
                        </form>
                        <div>
                          <p className=' text-lg text-red-600 font-medium mt-6 '><span className=' underline '>NB:</span> Aucun remboursement ne sera autorisé une fois le paiement effectué. </p>
                        </div>
                        <div className=' grid grid-cols-1 py-1 pt-1 '>
                            
                                        
                        </div>

                    </div>
                                        
                </div>
            
            </div>
      </div>
    );
  };
                   
export default ConfirmationInscriptionrecrutement;