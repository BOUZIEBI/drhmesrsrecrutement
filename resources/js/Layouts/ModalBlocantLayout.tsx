import { Button } from '@headlessui/react';
import React, { useState } from 'react';
import { FaX } from 'react-icons/fa6';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const ModalBlocant: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay qui bloque l'écran */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      
      {/* Contenu du modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 pb-6 z-10">
        {/* Header */}
        {title && (
          <div className="mb-4 flex flex-row items-center justify-between bg-slate-100 px-6 py-3 ">
            <h2 className="text-sm font-medium text-gray-600">{title}</h2>
            <Button onClick={onClose} className=' bg-gray-100 hover:bg-gray-200 p-2 rounded-sm '> <FaX className=' text-sm '/> </Button>
          </div>
        )}
        
        {/* Contenu */}
        <div className="text-gray-700">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ModalBlocant;