import React from 'react';
import { Subject } from '../types';

interface SubjectCardProps {
  subject: Subject;
  onClick: () => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onClick }) => {
  const Icon = subject.icon;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 cursor-pointer overflow-hidden group border border-gray-200/80"
    >
      <div className="p-6 flex flex-col items-center text-center">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
          <Icon className="h-12 w-12 text-white" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-blue-900">{subject.name}</h3>
        <p className="mt-2 text-gray-600 text-sm">{subject.description}</p>
      </div>
      <div className="bg-blue-600 h-1.5 w-0 group-hover:w-full transition-all duration-500"></div>
    </div>
  );
};
