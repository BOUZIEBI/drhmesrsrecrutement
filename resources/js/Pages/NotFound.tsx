"use client"; 
import { Head, Link, router, usePage } from '@inertiajs/react';
import { AlertTriangle} from 'lucide-react';


export default function PageError( ) {

    return (
        <>
            <Head title="Page introuvable " />
            <div className=" bg-[#FFF]  min-h-screen p-0 m-0 flex flex-col justify-between ">
               
                <div className="relative h-full">
                    
                   
                   <div className=" w-full h-full flex flex-row items-center justify-center">
                       
                        <div className=" mt-[40px]">
                           
                            <div className="max-w-2xl mx-auto text-center">

                                {/* Icône d'erreur animée */}
                                <div className="mb-8 relative">
                                    <div className="w-32 h-32 mx-auto mb-6 relative">
                                        <div className="absolute inset-0 bg-red-100 rounded-full animate-pulse"></div>
                                        <div className="absolute inset-4 bg-red-200 rounded-full animate-pulse delay-75"></div>
                                        <div className="absolute inset-8 bg-red-300 rounded-full flex items-center justify-center">
                                        <AlertTriangle className="w-12 h-12 text-red-600" />
                                        </div>
                                    </div>
                                </div>

                                {/* Message d'erreur */}
                                <div className="mb-[2rem]">
                                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                                        Cette page n'existe pas
                                    </h2>
                                    <h4 className="text-md font-normal text-gray-800 mb-2" >
                                        Vérifiez l'URL utilisée pour accéder à cette page ou rendez-vous sur votre page d'accueil. 
                                    </h4>
                                </div>
                                <div><Link href={route('recrutement')} className="btn btn-custom bg-white border-2 border-blue-600 px-4 py-2 text-blue-600 font-medium rounded-lg shadow-sm mb-4">Accéder à la page d'accueil</Link></div>
                            </div>

                        </div>
                   </div>

                </div>

               
            </div>

        </>
    );
}
