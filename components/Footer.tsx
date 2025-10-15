import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent text-gray-500 pt-12">
      <div className="container mx-auto px-6 py-4 text-center">
        <p>&copy; {new Date().getFullYear()} Rhino Notes. All Rights Reserved.</p>
        <p className="text-sm mt-1">Providing quality education materials for all students.</p>
      </div>
    </footer>
  );
};