import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Lock, EyeOff, Eye, TriangleAlert } from 'lucide-react';
import TextInput from '@/Components/TextInput';
import { Link , useForm } from '@inertiajs/react';


export default function Passwordforgetrecrutementformulaire({ status }: { status?: string }) {

    const [formData, setFormData] = useState({
        email: '',
    });

    const { data, setData, post, processing, errors, reset } = useForm(
        {
            email:'',
            erorConnexion:'',
        }
    );

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData('email',e.target.value)
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('store.mot.de.passe.oublie'));
    };

  return (
    <div className="bg-gray-100 py-6 ">
        
        {
        !status && 
        <div className="max-w-2xl bg-white shadow-xl mx-auto mb-12 ">
            <div className=' '>
                <div className=' py-8 border-b-2 border-gray-100 px-4 '>
                    <h2 className=' font-arial text-lg font-semibold text-gray-500 uppercase '> Mot de passe oublié </h2>
                    <h4 className=' font-arial text-sm font-norma text-gray-400 '> Entrez votre adresse email pour réinitialiser votre mot de passe </h4>
                </div>
                { errors.email &&
                    <div className=' grid grid-cols-1  mt-2 mb-3 ' >
                        <div className="p-4 w-[26rem] mx-auto bg-red-50 mb-0 mt-4 text-sm font-bold text-red-800 rounded-lg flex flex-row items-center justify-start" role="alert">
                            <span className="font-normal text-lg me-2"><TriangleAlert/> </span> { errors.email }
                        </div>
                    </div>
                }
                <div className=' px-4 pb-8 mt-8 ' >
                    <form className=' ' onSubmit={handleSubmit} >
                        
                        
                        <div className=' grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mt-4 ' >
                            
                            <div className=' text-left md:text-right flex flex-row items-center md:justify-end justify-start '> 
                                <label className=' text-sm font-semibold text-gray-500 '>Adresse Email</label> 
                            </div>
                            <div className=' text-start md:col-span-2 '>
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    className="mt-1 py-2.5 placeholder:text-gray-400 placeholder:text-sm text-gray-900 font-semibold placeholder:font-normal text-sm col-span-2 border-1 border-gray-500 block w-full md:w-3/4 outline-none focus:outline-none focus:border-1 focus:ring-4 focus:ring-blue-300 "
                                    placeholder='Entrer votre adresse Email'
                                    autoComplete='off'
                                    required={true}
                                    onChange={handleEmailChange}
                                />
                            </div>
                            
                        </div>

                        <div className=' grid grid-cols-1  md:grid-cols-3 gap-2 md:gap-4 mt-3 ' >
                            <div className=' text-right flex flex-row items-center justify-end '> <label></label> </div>
                            
                            <button disabled={processing} type="submit" className="text-white uppercase col-span-2 mt-2 bg-[#e57f2b] font-bold hover:bg-[#e76e0a] hover:text-white border-[#E4761B] focus:ring-4 focus:ring-[#e5a169] rounded-lg w-full md:w-3/4 text-sm text-center py-2.5  mb-2">
                                Envoyer
                            </button>
                            
                        </div>
                    </form>
                </div>
            </div>
        </div>
        }
        {
            ( status && status=="succes" ) &&
            <div className="w-11/12 shadow-sm text-sm lg:text-lg mx-auto mb-12 mt-8 py-3 px-2 bg-green-200 rounded-md " >
                Veuillez consulter votre boîte de réception des e-mails pour la suite de l'opération !!!
            </div>
        }
        {
            ( status && status=="echec" ) &&
            <div className="w-11/12 shadow-sm text-sm lg:text-lg mx-auto mb-12 mt-8 py-3 px-2 bg-red-300 rounded-md " >
                Echec de réinitialisation de mot de passe. Veuillez réessayer plus tard .
            </div>
        }

    </div>
  );
};

