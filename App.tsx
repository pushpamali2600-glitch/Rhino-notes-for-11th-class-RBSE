import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SubjectCard } from './components/SubjectCard';
import { ChapterList } from './components/ChapterList';
import { SUBJECTS_DATA } from './constants';
import { Subject, Chapter } from './types';

// --- Icon Components ---
const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const DownloadIconModal: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

// --- PDF Preview Modal Component ---
interface PdfPreviewModalProps {
  url: string;
  title: string;
  onClose: () => void;
}

const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({ url, title, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex justify-center items-center p-4 transition-opacity duration-300 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="pdf-title">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
          <h2 id="pdf-title" className="text-xl font-bold text-gray-800 truncate pr-4">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors"
            aria-label="Close PDF preview"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="flex-grow">
          <iframe
            src={url}
            title={title}
            className="w-full h-full border-0"
          />
        </div>
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
          <a
            href={url}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105"
          >
            <DownloadIconModal />
            Download PDF
          </a>
        </div>
      </div>
    </div>
  );
};

// --- Language Selection Modal ---
interface LanguageSelectionModalProps {
  chapter: Chapter;
  onClose: () => void;
  onSelectEnglish: () => void;
  onSelectHindi: () => void;
}
const LanguageSelectionModal: React.FC<LanguageSelectionModalProps> = ({ chapter, onClose, onSelectEnglish, onSelectHindi }) => {
    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex justify-center items-center p-4 transition-opacity duration-300 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="lang-select-title">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all duration-300 scale-95 opacity-0 animate-fade-in">
                 <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
                    <h2 id="lang-select-title" className="text-xl font-bold text-gray-800">Choose Note Language</h2>
                    <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors" aria-label="Close language selection">
                        <CloseIcon />
                    </button>
                </div>
                <div className="p-6">
                    <p className="text-center text-gray-600 mb-2">You selected:</p>
                    <p className="text-center font-semibold text-lg text-blue-800 mb-6">{chapter.title}</p>
                    <div className="flex flex-col space-y-4">
                        <button onClick={onSelectEnglish} className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
                            View in English (Original PDF)
                        </button>
                        <button onClick={onSelectHindi} className="w-full px-6 py-3 bg-gray-700 text-white font-semibold rounded-lg shadow-md hover:bg-gray-800 transition-all duration-300 transform hover:scale-105">
                            View in Hindi (AI Summary)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- AI Summary Modal ---
interface AiSummaryModalProps {
    title: string;
    content: string;
    isLoading: boolean;
    onClose: () => void;
}

const AiSummaryModal: React.FC<AiSummaryModalProps> = ({ title, content, isLoading, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex justify-center items-center p-4 transition-opacity duration-300 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="ai-summary-title">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col overflow-hidden">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
                    <h2 id="ai-summary-title" className="text-xl font-bold text-gray-800 truncate pr-4">{title}</h2>
                     <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors" aria-label="Close AI Summary">
                        <CloseIcon />
                    </button>
                </div>
                <div className="flex-grow p-6 overflow-y-auto">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center h-full">
                            <div className="w-12 h-12 border-4 border-t-transparent border-blue-600 rounded-full animate-spin"></div>
                            <p className="mt-4 text-gray-600">Generating Hindi summary with AI...</p>
                        </div>
                    ) : (
                        <div className="prose max-w-none text-gray-700 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: content }} />
                    )}
                </div>
            </div>
        </div>
    );
};


// --- Main App Component ---
const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [viewingPdf, setViewingPdf] = useState<{ url: string; title: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapterForLanguage, setSelectedChapterForLanguage] = useState<Chapter | null>(null);
  const [aiSummary, setAiSummary] = useState<{ title: string; content: string; isLoading: boolean } | null>(null);

  const handleSubjectSelect = (subject: Subject) => {
    setSearchQuery('');
    setSelectedSubject(subject);
  };

  const handleBack = () => {
    setSelectedSubject(null);
  };

  const handleSelectChapter = (chapter: Chapter) => {
    setSelectedChapterForLanguage(chapter);
  };

  const handleClosePdf = () => setViewingPdf(null);
  const handleCloseLanguageModal = () => setSelectedChapterForLanguage(null);
  const handleCloseAiSummary = () => setAiSummary(null);

  const handleGenerateHindiSummary = async (chapterTitle: string) => {
      setSelectedChapterForLanguage(null);
      setAiSummary({ title: `AI Summary for ${chapterTitle}`, content: '', isLoading: true });
      try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          const prompt = `Please provide a detailed summary of the key concepts from the chapter titled "${chapterTitle}" for a class 11 student in India. The summary must be in Hindi. Structure the response clearly with headings and bullet points if necessary. Use markdown for formatting.`;
          
          const response = await ai.models.generateContent({
              model: 'gemini-2.5-flash',
              contents: prompt,
          });

          setAiSummary({
              title: `AI Summary: ${chapterTitle}`,
              content: response.text,
              isLoading: false
          });
      } catch (error) {
          console.error("Error generating Hindi summary:", error);
          setAiSummary({
              title: `Error`,
              content: 'Sorry, the AI summary could not be generated at this time. Please check your network connection or try again later.',
              isLoading: false
          });
      }
  };

  const filteredSubjects = SUBJECTS_DATA.filter(subject =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white font-sans text-gray-800">
      <Header />
      <main className="container mx-auto px-6 py-12">
        {!selectedSubject ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Choose Your Subject</h1>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Select a subject to view and download high-quality notes for all chapters, absolutely free.
              </p>
            </div>
            
            <div className="mb-12 px-4">
              <div className="relative max-w-lg mx-auto">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  placeholder="Search for a subject..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-gray-200 border rounded-full shadow-sm bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                  aria-label="Search subjects"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSubjects.length > 0 ? (
                filteredSubjects.map((subject) => (
                  <SubjectCard 
                    key={subject.id} 
                    subject={subject} 
                    onClick={() => handleSubjectSelect(subject)} 
                  />
                ))
              ) : (
                <p className="text-center text-gray-500 col-span-full">
                  No subjects found matching your search.
                </p>
              )}
            </div>
          </>
        ) : (
          <ChapterList 
            subject={selectedSubject} 
            onBack={handleBack}
            onSelectChapter={handleSelectChapter}
          />
        )}
      </main>
      <Footer />

      {selectedChapterForLanguage && (
        <LanguageSelectionModal
          chapter={selectedChapterForLanguage}
          onClose={handleCloseLanguageModal}
          onSelectEnglish={() => {
            setViewingPdf({ url: selectedChapterForLanguage.pdfUrl, title: selectedChapterForLanguage.title });
            handleCloseLanguageModal();
          }}
          onSelectHindi={() => handleGenerateHindiSummary(selectedChapterForLanguage.title)}
        />
      )}

      {viewingPdf && (
        <PdfPreviewModal 
          url={viewingPdf.url}
          title={viewingPdf.title}
          onClose={handleClosePdf}
        />
      )}

      {aiSummary && (
        <AiSummaryModal
            title={aiSummary.title}
            content={aiSummary.content}
            isLoading={aiSummary.isLoading}
            onClose={handleCloseAiSummary}
        />
      )}
    </div>
  );
};

export default App;
