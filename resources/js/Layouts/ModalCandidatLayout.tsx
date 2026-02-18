import React, { useState } from 'react';
import { X, User, Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { CgClose } from 'react-icons/cg';
import { FaX } from 'react-icons/fa6';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const ModalCandidat: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    
    React.useEffect(() => {
        if (isOpen) {
        // Bloquer le scroll de la page
        document.body.style.overflow = 'hidden';
        } else {
        // Restaurer le scroll de la page
        document.body.style.overflow = 'unset';
        }
        
        // Cleanup
        return () => {
        document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const [showModal, setShowModal]=useState(false)
    const onCloseModal=()=>{
      setShowModal(false)
      return showModal
    }

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="min-h-screen px-4 py-8 flex items-start justify-center">
        <div 
          className="bg-white rounded-lg shadow-2xl w-full max-w-3xl md:max-w-2xl lg:max-w-3xl transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
            <Card>
                <CardHeader className=' border-b border-b-gray-300 bg-slate-50 rounded-tl-lg rounded-tr-lg '>
                    <h2 className='px-2 md:px-8 py-4 text-xl font-[700] flex items-center justify-between '> <span className=' text-gray-700 text-xl '> {title} </span>  <Button onClick={onClose} className=' bg-gray-100 hover:bg-gray-200 p-2 rounded-sm '> <FaX className=' text-2xl '/> </Button></h2>
                </CardHeader>
                <CardContent>
                    {children}
                </CardContent>
                <CardHeader>
                    <div className=' px-2 md:px-8 mb-0 rounded-bl-lg rounded-br-lg bg-slate-50 border-t border-t-gray-300 py-4 flex flex-row items-center justify-end gap-4 '>
                      <Button onClick={onClose} className=' text-sm font-normal text-white border border-gray-400 hover:bg-gray-600 bg-gray-500 px-3 py-0 rounded-lg '> <CgClose /> Fermer  </Button>
                    </div>
                </CardHeader>
            </Card>
              
        </div>
      </div>
    </div>
  );
};

export default ModalCandidat;