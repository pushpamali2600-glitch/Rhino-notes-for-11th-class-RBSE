import React from 'react';
import { RhinoIcon } from './RhinoIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white/95 backdrop-blur-lg shadow-sm sticky top-0 z-50 border-b border-gray-200/80">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RhinoIcon className="h-8 w-8 text-blue-600" />
            <div className="text-2xl font-bold text-blue-800">
              Rhino Notes
            </div>
          </div>
          <div className="hidden sm:block text-gray-500">
            RBSE 11th Class | Free High-Quality PDFs
          </div>
        </div>
      </div>
    </header>
  );
};