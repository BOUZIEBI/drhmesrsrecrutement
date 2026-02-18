import { Store } from "lucide-react";
import {create} from "zustand"

interface Role{
    id:number;
    libelle:string,
    description:string,
    code:string,
}


//Zustand implementation
type Store={
    rolesajoutes:Role[],
    emailenvoicode:string,
    isSidebarOpen:boolean,
    ajouterRoles:(rolestrouves:Role[])=>void;
    ajouterSidebarOpen:(open:boolean)=>void;
}

const useStore=create<Store>((set)=>({
    isSidebarOpen:true,
    rolesajoutes:[{
        id:0,
        libelle:'',
        description:'',
        code:'',
    }],
    
    utilisateurconnecte:{
        id: 0,
        nom: '',
        prenoms: '',
        telephone:'',
        code:'',
        email: '',
        fonction:'',
        sexe: '',
        statut:0,
        is_active:0,
        role:{
            id:0,
            libelle:'',
            description:'',
            code:'',
        },
        concoursencharge:[{
            id:0,
            titre:'',
            description:'',
            objectif:'',
            prerequis:'',
            imageconcours:'',
            coursconcours:'',
            code:'',
            cree_par:'',
            cree_le:'',
            date_ouverture:'',
            date_cloture:'',
            modifie_par:'',
            modifie_le:'',
            publie_le:'',
            nouveau_prix:0,
            mode:0,
            ispublish:0,
            active:0,
            nombrevue:0,
            grade:{
                id:0,
                libelle:'',
                description:'',
                code:'',
                mode:0
            },
            categorie:{
                id:0,
                libelle:'',
                description:'',
                code:'',
                mode:0
            },
            typeconcours:{
                id:0,
                libelle:'',
                description:'',
                code:'',
                mode:0
            },
            themes:[{
                id:0,
                titre:'',
                code:'',
            }],
            epreuves:[{
                id:0,
                libelle:'',
                code:'',
            }]
        }]
       
    },
    
    codeverificationemail:"",
    codeverificationpassword:"",
    emailenvoicode:"",
   
    quantiteconcoursPanier:0,
    ajouterRoles:(rolestrouves:Role[])=>set((state)=>(
        {
            rolesajoutes:rolestrouves
        }
    )),

    ajouterEmailenvoicode:(code:string)=>set((state)=>(
        {
            emailenvoicode:code
        }
    )),

    ajouterSidebarOpen:(open:boolean)=>set((state)=>(
        {
            isSidebarOpen:open
        }
    )),

}))

export default useStore;