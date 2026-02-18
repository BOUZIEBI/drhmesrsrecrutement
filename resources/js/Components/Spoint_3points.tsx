import React from 'react';

const Spinner3points: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="text-center">
        <div className="flex space-x-2">
          <div 
            className="w-4 h-4 bg-orange-600 rounded-full animate-bounce"
            style={{ animationDelay: '0s' }}
          ></div>
          <div 
            className="w-4 h-4 bg-orange-500 rounded-full animate-bounce"
            style={{ animationDelay: '0.2s' }}
          ></div>
          <div 
            className="w-4 h-4 bg-orange-400 rounded-full animate-bounce"
            style={{ animationDelay: '0.4s' }}
          ></div>
        </div>
        
        <p className="mt-6 text-sm text-gray-600 font-medium">Chargement en cours...</p>
      </div>
    </div>
  );
};

export default Spinner3points;