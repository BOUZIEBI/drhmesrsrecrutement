import React from 'react';

export default function BlueSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-24 h-24">
        {/* Cercle animé qui s'agrandit */}
        <div className="absolute inset-0 rounded-full border-4 border-blue-500 animate-ping"></div>
        
        {/* Cercle de base fixe */}
        <div className="absolute inset-0 rounded-full border-4 border-blue-500 opacity-75"></div>
        
        {/* Cercle intérieur rotatif */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin"></div>
      </div>
    </div>
  );
}