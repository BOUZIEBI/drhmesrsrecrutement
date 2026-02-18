import React, { useEffect, useState } from 'react';
import { EyeOff, Eye, TriangleAlert } from 'lucide-react';
import { Link , useForm } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

interface FormErrors {
  password?: string;
  password_confirmation?: string;
}

export default function Resetpasswordformulaire({ token, email, status }: { token: string; email: string; status?:string } ) {

    const [showPassword, setShowPassword] = useState(false);
    const [showPassword_confirmation, setShowPassword_confirmation] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        password_confirmation:'',
    });

    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        //setData('email',e.target.value)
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

    const handlePassword_confirmationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData('password_confirmation',e.target.value)
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));
    };

    const [errors_, setErrors_] = useState<FormErrors>({});
    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
    
        if (formData.password !== formData.password_confirmation) {
            newErrors.password_confirmation = 'Les mots de passe ne correspondent pas';
        }
    
        setErrors_(newErrors);
        return Object.keys(newErrors).length === 0;
    
    };
  
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()){
          return;
        }

        post(route('password.store'));

    };

  return (
    <div className="bg-gray-100 py-6 px-8 md:px-0 ">
      <div className=" md:max-w-2xl bg-white shadow-xl mx-auto mb-12 ">
        
        <div className=' '>
            <div className=' py-4 border-b-2 border-gray-100 px-4 '>
                <p className=' font-arial text-lg font-semibold text-gray-500 uppercase '>Réinitialiser le mot de passe</p>
            </div>
            <div className=' px-4 pb-8' >
                <form className=' ' onSubmit={handleSubmit} >
                    { errors.email &&
                    <div className=' grid grid-cols-1 px-8 mt-2 mb-3 ' >
                        <div className="p-4 mb-0 mt-4 text-sm font-bold text-red-800 rounded-lg bg-red-50 flex flex-row items-center justify-start" role="alert">
                            <span className="font-normal text-lg me-2"><TriangleAlert/> </span> Echec de réinitialisation de mot de passe.
                        </div>
                    </div>
                    }
                    { errors.password &&
                    <div className=' grid grid-cols-1 px-8 mt-2 mb-3 ' >
                        <div className="p-4 mb-0 mt-4 text-sm font-bold text-red-800 rounded-lg bg-red-50 flex flex-row items-center justify-start" role="alert">
                            <span className="font-normal text-lg me-2"><TriangleAlert/> </span> { errors.password}
                        </div>
                    </div>
                    }
                    { errors_.password_confirmation &&
                    <div className=' grid grid-cols-1 px-8 mt-2 mb-3 ' >
                        <div className="p-4 mb-0 mt-4 text-sm font-semibold text-red-800 rounded-lg bg-red-50 flex flex-row items-center justify-start" role="alert">
                            <span className="font-normal text-lg me-2"><TriangleAlert/> </span> {errors_.password_confirmation }
                        </div>
                    </div>
                    }

                    <div className=' grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mt-6 ' >
                        <div className=' text-left md:text-right flex flex-row items-center md:justify-end justify-start '> <label className=' text-sm font-semibold text-gray-500 '>Adresse email</label> </div>
                        <div className=" md:col-span-2 ">
                            <div className=' w-full md:w-3/4  relative '>
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full"
                                    min={4}
                                    max={191}
                                    autoComplete="username"
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                            </div>
                            
                        </div>

                    </div>

                    <div className=' grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mt-4 ' >
                        <div className=' text-left md:text-right flex flex-row items-center md:justify-end justify-start '> <label className=' text-sm font-semibold text-gray-500 '>Nouveau mot de passe</label> </div>
                        <div className=" md:col-span-2 ">
                            <div className=' w-full md:w-3/4  relative '>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    min={4}
                                    max={191}
                                    value={formData.password}
                                    onChange={handlePasswordChange}
                                    required={true}
                                    minLength={4}
                                    placeholder="Entrer le nouveau mot de passe"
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

                    <div className=' grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mt-4 ' >
                        <div className=' text-left md:text-right flex flex-row items-center md:justify-end justify-start '> <label className=' text-sm font-semibold text-gray-500 '> Confirmer nouveau mot de passe</label> </div>
                        <div className=" md:col-span-2 ">
                            <div className=' w-full md:w-3/4  relative '>
                                <input
                                    type={showPassword_confirmation ? 'text' : 'password'}
                                    id="password"
                                    name="password_confirmation"
                                    value={formData.password_confirmation}
                                    onChange={handlePassword_confirmationChange}
                                    required={true}
                                    minLength={4}
                                    placeholder="Confirmer le nouveau mot de passe"
                                    autoComplete='off'
                                    className={` mt-1 py-2.5 ${formData.password_confirmation?'bg-blue-50':''} ${showPassword_confirmation?'text-sm font-medium ':' font-arial text-sm font-extrabold text-gray-800 '} rounded-lg placeholder:text-gray-400 placeholder:font-normal placeholder:text-sm text-md-start col-span-2 border-1 border-gray-500 block w-full outline-none focus:ring-4 border-1 focus:ring-blue-300 `}
                                    
                                />
                                 <button
                                    type="button"
                                    onClick={() => setShowPassword_confirmation(!showPassword_confirmation)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                >
                                    {showPassword_confirmation ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                            
                        </div>

                    </div>
                    
                    <div className="grid grid-cols-1  md:grid-cols-3 gap-2 md:gap-4 mt-2 ">
                        <div className=' text-right flex flex-row items-center justify-end '> </div>
                        <PrimaryButton type='submit' className="text-white text-center col-span-2 mt-2 bg-[#e57f2b] font-bold hover:bg-[#e76e0a] hover:text-white border-[#E4761B] focus:ring-4 focus:ring-[#e5a169] rounded-lg w-full md:w-3/4 text-sm py-2.5  mb-2" disabled={processing}>
                            Réinitialiser le mot de passe
                        </PrimaryButton>
                    </div>

                </form>
            </div>
        </div>

       
      </div>
    </div>
  );
};
