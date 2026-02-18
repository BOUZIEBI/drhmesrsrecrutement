import React, { useEffect } from 'react';
import { Menu, X, User, Bell , House, Home , LogIn } from 'lucide-react';
import { BiSolidFilePdf } from "react-icons/bi";
import { Link, router, usePage } from '@inertiajs/react';
import { BsBuildingFill } from "react-icons/bs";
import useStore from '@/store';


interface DataExcel{
    nom:string;
    prenoms:string;
}
interface ExcelgeneratorProps{
    dataExcel:DataExcel[],
}



const ExcelGenerator: React.FC<ExcelgeneratorProps> = ({ dataExcel }) => {

  return (
    <div className="">
        
        
        
    </div>
  );
};

export default ExcelGenerator;