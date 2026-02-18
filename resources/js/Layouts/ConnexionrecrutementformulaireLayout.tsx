import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Lock, EyeOff, Eye, TriangleAlert } from 'lucide-react';
import TextInput from '@/Components/TextInput';
import { Link , useForm } from '@inertiajs/react';


const Connexionrecrutementformulaire: React.FC = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const { data, setData, post, processing, errors, reset } = useForm(
        {
            email:'',
            password:'',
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

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData('password',e.target.value)
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('seconnecter'));
    };

  return (
    <div className="bg-gray-100 py-6 px-4 md:px-0 ">
      <div className="max-w-2xl bg-white shadow-xl mx-auto mb-12 ">
        
        <div className=' '>
            <div className=' py-4 border-b-2 border-gray-100 px-4 '>
                <p className=' font-arial text-lg font-semibold text-gray-500 uppercase '>Connexion à mon espace candidat</p>
            </div>
            <div className=' px-4 pb-8' >
                <form className=' ' onSubmit={handleSubmit} >
                    { errors.erorConnexion &&
                    <div className=' grid grid-cols-1 px-8 mt-2 mb-3 ' >
                        <div className="p-4 mb-0 mt-4 text-sm font-bold text-red-800 rounded-lg bg-red-50 flex flex-row items-center justify-start" role="alert">
                            <span className="font-normal text-lg me-2"><TriangleAlert/> </span> { errors.erorConnexion}
                        </div>
                    </div>
                    
                    }
                    
                    <div className=' grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mt-4 ' >
                        
                        <div className=' text-left md:text-right flex flex-row items-center md:justify-end justify-start text-gray-700 '> <label className=' text-sm font-semibold text-gray-500 '>Adresse Email</label> </div>
                        <div className=' text-start md:col-span-2 '>
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                className={` ${formData.email?'bg-blue-50':''} mt-1 py-2.5 placeholder:text-gray-400 placeholder:text-sm text-gray-900 font-semibold placeholder:font-normal text-sm col-span-2 border-1 border-gray-500 block w-full md:w-3/4 outline-none focus:outline-none focus:border-1 focus:ring-4 focus:ring-blue-300`}
                                placeholder='Entrer votre adresse Email'
                                autoComplete='off'
                                required={true}
                                onChange={handleEmailChange}
                            />
                        </div>
                        
                    </div>

                    <div className=' grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mt-6 ' >
                        <div className=' text-left md:text-right flex flex-row items-center md:justify-end justify-start text-gray-700 '> <label className=' text-sm font-semibold text-gray-500 '>Mot de passe</label> </div>
                        <div className=" md:col-span-2 ">
                            <div className=' w-full md:w-3/4  relative '>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handlePasswordChange}
                                    required={true}
                                    minLength={4}
                                    placeholder="Entrer votre mot de passe"
                                    autoComplete='off'
                                    className={` mt-1 py-2.5 ${formData.password?'bg-blue-50':''} ${showPassword?'text-sm font-medium ':' font-arial text-sm font-extrabold text-gray-800 '} rounded-lg placeholder:text-gray-400 placeholder:font-normal placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:ring-4 border-1 focus:ring-blue-300 `}
                                    
                                />
                                 <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                            
                        </div>

                        
                    </div>
                    <div className=' grid grid-cols-3 gap-4 mt-3 ' >
                        <div className=' text-right flex flex-row items-center justify-end '> <label></label> </div>
                        <div className=' text-end w-full md:w-3/4  col-span-2 '>
                            <Link href={"/recrutementsuperieur/mot-de-passe-oublie"} className=' text-sm text-blue-600 hover:text-blue-700 font-semibold hover:underline '>Mot de passe oublié ?</Link>
                        </div>
                    </div>
                    <div className=' grid grid-cols-1  md:grid-cols-3 gap-2 md:gap-4 mt-2 ' >
                        <div className=' text-right flex flex-row items-center justify-end '> <label></label> </div>

                        <button 
                            type="submit" 
                            disabled={processing}
                            className="text-white col-span-2 mt-2 bg-[#e57f2b] font-bold hover:bg-[#e76e0a] hover:text-white border-[#E4761B] focus:ring-4 focus:ring-[#e5a169] rounded-lg w-full md:w-3/4 text-sm text-center py-2  mb-2"
                        >
                            {processing ? (
                                <div className=' flex flex-row items-center justify-center gap-4'>
                                    <div className="w-6 h-6 border-2 mr-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Connexion en cours
                                </div>                 
                            ) : (
                                <span className=' uppercase '>
                                    Connexion
                                </span>
                            )}
                        </button>
                        
                    </div>
                </form>
            </div>
        </div>

       
      </div>
    </div>
  );
};

export default Connexionrecrutementformulaire;