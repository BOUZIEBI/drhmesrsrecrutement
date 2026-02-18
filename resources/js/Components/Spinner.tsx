import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className=" flex items-center justify-center">
      <div className="text-center">
        <div className="relative inline-block">
          {/* Spinner principal */}
          <div className="w-10 h-10 border-4 border-purple-200 border-t-orange-600 rounded-full animate-spin"></div>
          
          {/* Spinner secondaire pour effet double */}
          <div className="absolute top-0 left-0 w-10 h-10 border-4 border-transparent border-b-blue-600 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
        </div>
        
        <p className="mt-6 text-gray-600 font-medium">Chargement en cours...</p>
      </div>
    </div>
  );
};

export default Spinner;