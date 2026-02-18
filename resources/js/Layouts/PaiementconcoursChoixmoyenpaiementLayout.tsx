import React, { useEffect, useMemo, useState } from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { TbFileTypePdf } from "react-icons/tb";
import useStore from '@/store';
import { ArrowRight, ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import TextInput from '@/Components/TextInput';
import Spinner3points from '@/Components/Spoint_3points';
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

interface Paysuemoa {
    id:number;
    code: string;
    indicatiftelephonique:string;
    libelle: string;
    moyenpaiements:Moyenpaiement[]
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

interface PaiementconcoursChoixmoyenpaiementProps {
    pays:Paysuemoa[],
    moyenpaiements:Moyenpaiement[],
    candidat:Candidat,
    informationpaiement:Informationpaiement,
    codeaction:string
}

interface NewsFormData {
    pays_paiement: string,
    moyen_paiement: string,
    telephone_paiement: string,
}
interface FormErrors {
    pays_paiement?: string,
    moyen_paiement?: string,
    telephone_paiement?: string,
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

const PaiementconcoursChoixmoyenpaiement: React.FC<PaiementconcoursChoixmoyenpaiementProps> = ({ pays , candidat , moyenpaiements , informationpaiement , codeaction}) => {
    
    const [searchPays, setSearchPays] = useState('');
    const [searchTermPays, setSearchTermPays] = useState('');
    const [selectedPays, setSelectedPays] = useState<Paysuemoa | null>(null);
    const [moyenpaiementSelectionne, setMoyenpaiementSelectionne] = useState<Moyenpaiement | null>(null);
    const [isOpenPays, setIsOpenPays] = useState(false);
    const dropdownPaysRef = React.useRef<HTMLDivElement>(null);
    const [isCardChoisNumeropaiement, setIsCardNumeropaiement]=useState(false)
    const [isLoading, setIsLoading]=useState(false)
    const [isLoadingDonnee, setIsLoadingDonnee]=useState(false)
    const [montantpaye, setMontantpaye]=useState(0)

    const [moyenpaiements_par_paysuemoa, setMoyenpaiements_par_paysuemoa]=useState<Moyenpaiement[]>([
        {
            id:0,
            libelle:"",
            code:"",
            cree_par:"",
            cree_le:"",
            modifie_par:"",
        }
    ])

    const [formData, setFormData] = useState<NewsFormData>({
        pays_paiement: '',
        moyen_paiement: '',
        telephone_paiement: '',
    });

                  
    const { data, setData, post, errors, processing , reset } = useForm<{
        pays_paiement: string,
        moyen_paiement: string,
        telephone_paiement: string,
        codecandidat:string,
        montantpaye:number,
    }>({
        pays_paiement: '',
        moyen_paiement: '',
        telephone_paiement: '',
        codecandidat:candidat.code,
        montantpaye:0,
    });

    const handleClearPays = () => {
        setSelectedPays(null);
        setSearchTermPays('');
        setIsCardNumeropaiement(false);
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
        }, 2000);
        setFormData(prev => ({
                ...prev,
          ['telephone_paiement']: ''
        }));
        setData('moyen_paiement','')
    };

    const handleClearMoyenpaiement = () => {
        setIsCardNumeropaiement(false);
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
        }, 2000);
        setFormData(prev => ({
            ...prev,
          ['telephone_paiement']: ''
        }));
        setData('telephone_paiement','')
    };

    const handleSelectPays = (country: Paysuemoa) => {
      setSelectedPays(country);
      setData('pays_paiement',country.id?country.id.toString():"")
      setMoyenpaiements_par_paysuemoa(country.moyenpaiements)
      setIsOpenPays(false);
      setSearchTermPays('');
      setSearchPays('')
    };

    const [errors_, setErrors_] = useState<FormErrors>({});

    const selectionnerMoyenpaiement=(moyenpaiementSelectionne:Moyenpaiement)=>{
        setIsCardNumeropaiement(true)
        setMoyenpaiementSelectionne(moyenpaiementSelectionne)
        setData('moyen_paiement',moyenpaiementSelectionne.id.toString())
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
        }, 2000);
    }

    const handleTelephoneChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setData('telephone_paiement',e.target.value)
            // Clear error when user starts typing
        if (errors_[name as keyof NewsFormData]) {
            setErrors_(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownPaysRef.current && !dropdownPaysRef.current.contains(event.target as Node)) {
              setIsOpenPays(false);
              setSearchPays('');
            }
        };
    
        if (isOpenPays) {
            document.addEventListener('mousedown', handleClickOutside);
        }
    
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };

    }, [isOpenPays]);

    const filteredCountries = useMemo(() => {
        return pays.filter(country =>
            country.libelle.toLowerCase().includes(searchTermPays.toLowerCase())
        );
    }, [searchTermPays]);

    React.useEffect(() => {
        if (selectedPays?.libelle) {
            setMoyenpaiements_par_paysuemoa(selectedPays.moyenpaiements)
        }else{
            setMoyenpaiements_par_paysuemoa(moyenpaiements)
            pays.map((item)=>{
                if (item.code==candidat.paysresidence.code) {
                    handleSelectPays(item)
                    setMoyenpaiements_par_paysuemoa(item.moyenpaiements)
                }
            })
        }
       
    }, [moyenpaiements, selectedPays?.libelle , pays]);

    React.useEffect(() => {
        setMontantpaye(informationpaiement.montant+informationpaiement.frais);
        setData('montantpaye',informationpaiement.montant+informationpaiement.frais);
    }, [informationpaiement]);

    const validateForm = (): boolean => {
      const newErrors: FormErrors = {};

      if (!CodeValidator(formData.telephone_paiement)) {
        newErrors.telephone_paiement = 'Le numero de téléphone est incorrect';
      }

      setErrors_(newErrors);
      return Object.keys(newErrors).length === 0;

    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        setIsLoadingDonnee(true);

        if (!validateForm()){
            setTimeout(() => {
                setIsLoadingDonnee(false);
            }, 2000);
            return;
        }
        if (codeaction=="nouvellepostulation") {
            post(route('payerconcours.nouvellepostulation'));
        }else{
            post(route('payerconcours'));
        }
        

    };

  return (
    <div className=" py-10 bg-gray-200 ">
        
        <div className=' sm:min-w-[400px] bg-white rounded-lg shadow-sm px-4 pb-8 '>
            <div className="flex-shrink-0">
                <Link href={"#"} replace={true} >
                    <img className="h-[4rem] md:h-[8rem] me-0 md:me-0  md:w-[14rem]  fill-current " src="/logodrh.png" alt="MESRS Logo"/>
                </Link>
            </div>
            <form onSubmit={handleSubmit} >
                <div className=' '>
                    <h3 className=' text-sm md:text-lg text-gray-900 font-bold font-arial'> {candidat.nom.substring(0,10)+" "+candidat.prenoms.substring(0,15)} </h3>
                    <p className=' text-xs text-gray-600 font-normal '>Choisissez le pays et le moyen de paiement </p>
                    <div className=' mt-6 '>
                        <p className=' text-sm text-gray-600 font-normal '>Total </p>
                        <h1 className='text-sm md:text-3xl text-[#FFAC1C] font-extrabold'> {montantpaye} FCFA</h1>
                    </div>
                    
                    <div className=' mt-6 '>
                        <p className=' text-sm text-gray-600 font-normal '>Pays <span className=' text-red-500 '>*</span></p>

                        <div className="relative mt-1" ref={dropdownPaysRef} >
                            
                            {
                                selectedPays?.code && 
                                <img className="h-[1.5rem] w-[1.5rem] rounded-full me-0 md:me-0  absolute left-3 top-1/2 -translate-y-1/2  fill-current object-cover " src={`/${selectedPays?.indicatiftelephonique+".png"}`} alt=""/>                                                        
                            }
                            <input
                                type="text"
                                id='pays'
                                value={selectedPays?.libelle?selectedPays.libelle:""}
                                onClick={() => setIsOpenPays(!isOpenPays)}
                                name='pays'
                                placeholder="Sélectionnez un pays"
                                autoComplete={'off'}
                                required={true}
                                className={`w-full ${selectedPays?.libelle?'bg-blue-50 pl-14 ':'bg-white'} ${isOpenPays?' ring-4 ring-blue-300 ':''} px-4 py-2 pr-1  border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 text-[14px] font-semibold text-gray-700  focus:ring-4 focus:ring-blue-300 cursor-pointer `}
                            />

                            {selectedPays && (
                                <X
                                    className="absolute right-10 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleClearPays();
                                    }}
                                />
                            )}
                                                            
                            <ChevronDown
                                className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${
                                    isOpenPays ? 'rotate-180' : ''
                                }`}
                            />
                        
                            {/* Dropdown */}
                            {isOpenPays && (
                                <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                    
                                    {/* Champ de recherche */}
                                    <div className="px-3 py-1 border-b border-gray-200">
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input
                                                type="text"
                                                value={searchTermPays}
                                                onChange={(e) => setSearchTermPays(e.target.value)}
                                                placeholder=" "
                                                className="w-full text-sm pl-10 pr-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200"
                                                autoFocus
                                                autoComplete='off'
                                            />
                                        </div>
                                    </div>

                                    {/* Liste des pays */}
                                    <div className="max-h-64 overflow-y-auto">
                                        {filteredCountries.length > 0 ? (
                                            filteredCountries.map((country) => (
                                                <button
                                                    key={country.code}
                                                    type='button'
                                                    onClick={() => handleSelectPays(country)}
                                                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors text-left"
                                                >
                                                    <img className="h-[1.5rem] w-[1.5rem] rounded-full me-0 md:me-0 object-cover " src={`/${country.indicatiftelephonique}.png`} alt=""/>                                                        
                                                    <span className="text-gray-700 ml-3 text-[14px] font-semibold">{country.libelle} </span>
                                                </button>
                                            ))
                                        ) : (
                                            <div className="px-4 py-8 text-center text-gray-500">
                                                Aucun pays trouvé
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        
                    </div>
                </div>

                <div>
                    {
                        ( !isCardChoisNumeropaiement && !isLoading )&& 
                        <div>
                            <div className=' mb-2 '>
                                <h4 className=' text-lg font-arial text-gray-800 font-bold mt-6 '>Moyen de paiement</h4>
                                <p className=' text-xs text-gray-600 font-normal '>Veuillez sélectionner un moyen de paiement </p>
                            </div>
                            <div className=' [&>*:not(:last-child)]:border-b '>
                                {
                                    moyenpaiements_par_paysuemoa.map((moyen, index)=>(
                                        <button onClick={()=>selectionnerMoyenpaiement(moyen)} key={index} className=' hover:bg-gray-100 flex flex-row items-center justify-between  w-full px-3 py-3 '> 
                                            <span className=' text-[14px] text-gray-800 font-semibold flex flex-row items-center justify-start gap-4 '> 
                                            <img className="h-[2rem] w-[2rem] rounded-full me-0 md:me-0 object-cover " src={`/${moyen.code}.png`} alt="img moyen paiement"/> {moyen.libelle} </span> <span title='Changer le moyen de paiement' className=' text-gray-500 '><ChevronRight  size={20} /></span> 
                                        </button>
                                    ))
                                }
                                
                            </div>
                        </div>
                    }
                    {
                        ( isCardChoisNumeropaiement && !isLoading )&& 
                        <div>
                            <div className=" mb-2 mt-4 "  >
                                <label htmlFor='moyen_paiement' className=' text-sm font-normal text-gray-600 '> Moyen de paiement <span className=' text-red-500 '>*</span> </label>
                                <div className="relative mt-1" >
                                    {
                                        moyenpaiementSelectionne?.code && 
                                        <img className="h-[1.5rem] w-[1.5rem] rounded-full me-0 md:me-0  absolute left-3 top-1/2 -translate-y-1/2  fill-current object-cover " src={moyenpaiementSelectionne?.code+".png"} alt="MESRS Logo"/>                                                        
                                    }
                                    <input
                                        type="text"
                                        id='moyen_paiement'
                                        value={moyenpaiementSelectionne?.libelle?moyenpaiementSelectionne.libelle:""}
                                        name='moyen_paiement'
                                        placeholder=" "
                                        autoComplete={'off'}
                                        required={true}
                                        className={`w-full ${moyenpaiementSelectionne?.libelle?'bg-blue-50 pl-14 ':'bg-white'} px-4 py-2 pr-1  border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 text-[14px] font-semibold text-gray-700  focus:ring-4 focus:ring-blue-300 cursor-pointer `}

                                    />

                                    <X
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform text-gray-400 hover:text-red-500 cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleClearMoyenpaiement();
                                        }}
                                    />
                                </div>
                            </div>
                            
                            <div className="relative  mb-2 mt-4 " >
                                <label htmlFor='telephone_paiement' className=' text-sm font-normal text-gray-600 '> Téléphone <span className=' text-red-500 '>*</span> </label>
                                <div className="relative mt-1" >
                                
                                    <span className="h-full bg-blue-200 w-[3rem] rounded-tl-lg rounded-bl-lg text-center pl-0.5 pt-2 me-0 md:me-0  absolute left-0 top-1/2 -translate-y-1/2  fill-current object-cover " >{`+${selectedPays?.indicatiftelephonique}`}</span>
                                    <input
                                        type="text"
                                        id='telephone_paiement'
                                        value={formData.telephone_paiement}
                                        name='telephone_paiement'
                                        placeholder=" "
                                        autoComplete={'off'}
                                        pattern="[0-9]*"
                                        required={true}
                                        onChange={handleTelephoneChange}
                                        className={`w-full ${formData.telephone_paiement?'bg-blue-50 pl-14 ':'bg-white'} px-4 py-2 pr-1  border rounded-lg placeholder:text-sm placeholder:text-normal placeholder:text-gray-40 text-[14px] font-semibold text-gray-700  focus:ring-4 focus:ring-blue-300 cursor-pointer `}

                                    />
                                </div>
                                {errors_.telephone_paiement && <p className="mt-1 text-xs text-red-600">{errors_.telephone_paiement}</p>}

                            </div>
                            <div>
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="text-white flex flex-row items-center justify-center uppercase w-full mt-6 bg-blue-600 font-semibold hover:bg-blue-700 hover:text-white border-[#E4761B] focus:ring-2 focus:outline-none focus:ring-blue-700 rounded-lg text-lg text-center py-2  mb-2"
                                >
                                    {isLoadingDonnee ? (
                                        <div className=' flex flex-row items-center justify-center gap-4'>
                                            <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Payer
                                        </div>
                                    ) : (
                                        <>
                                            Payer
                                            <ArrowRight className="ml-4 mr-2 md:mr-0 md:ml-2 w-5 h-5" />
                                        </>
                                    )}
                                
                                </button>
                            </div>
                            
                        </div>
                        
                    }
                    {
                        isLoading &&
                        <div className=' mt-8 '>
                            <Spinner3points/>
                        </div>
                    }
                    
                </div>

            </form>
            
        </div>

    </div>
  );
};

export default PaiementconcoursChoixmoyenpaiement;