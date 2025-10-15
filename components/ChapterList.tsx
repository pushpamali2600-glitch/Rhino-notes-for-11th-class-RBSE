import React from 'react';
import { Subject, Chapter } from '../types';

interface ChapterListProps {
  subject: Subject;
  onBack: () => void;
  onSelectChapter: (chapter: Chapter) => void;
}

const ViewIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const BackIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

export const ChapterList: React.FC<ChapterListProps> = ({ subject, onBack, onSelectChapter }) => {
  const Icon = subject.icon;

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <button
        onClick={onBack}
        className="mb-8 flex items-center px-4 py-2 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 border border-gray-200"
      >
        <BackIcon />
        Back to Subjects
      </button>

      <div className="bg-white/95 backdrop-blur-lg rounded-xl shadow-xl overflow-hidden border border-gray-200/80">
        <div className="p-8">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-full shadow-lg mr-5">
              <Icon className="h-10 w-10 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-blue-900">{subject.name}</h2>
              <p className="text-gray-600">{subject.description}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            {subject.chapters.map((chapter, index) => (
              <div key={chapter.id} className="p-4 rounded-lg flex justify-between items-center transition-all duration-300 hover:shadow-sm hover:bg-blue-50/70 hover:scale-[1.02] border-b border-gray-200/80 last:border-b-0">
                <div className="flex items-center">
                  <span className="text-blue-600 font-bold text-lg mr-4 w-8 text-center">{index + 1}.</span>
                  <span className="text-gray-700">{chapter.title}</span>
                </div>
                <button
                  onClick={() => onSelectChapter(chapter)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105"
                >
                  <ViewIcon />
                  View Notes
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};