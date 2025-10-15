import { Subject } from './types';
import { BusinessIcon, AccountancyIcon, EconomicsIcon, HindiIcon, EnglishIcon } from './components/IconComponents';

const SAMPLE_PDF_URL = 'https://arxiv.org/pdf/2212.08011.pdf';

export const SUBJECTS_DATA: Subject[] = [
  {
    id: 'business-studies',
    name: 'Business Studies (व्यावसायिक अध्ययन)',
    description: 'Explore the fundamentals of business, trade, and commerce.',
    icon: BusinessIcon,
    chapters: [
      { id: 1, title: 'Chapter 1: Business, Trade and Commerce', pdfUrl: SAMPLE_PDF_URL },
      { id: 2, title: 'Chapter 2: Forms of Business Organisation', pdfUrl: SAMPLE_PDF_URL },
      { id: 3, title: 'Chapter 3: Private, Public and Global Enterprises', pdfUrl: SAMPLE_PDF_URL },
      { id: 4, title: 'Chapter 4: Business Services', pdfUrl: SAMPLE_PDF_URL },
      { id: 5, title: 'Chapter 5: Emerging Modes of Business', pdfUrl: SAMPLE_PDF_URL },
      { id: 6, title: 'Chapter 6: Social Responsibilities of Business and Business Ethics', pdfUrl: SAMPLE_PDF_URL },
    ],
  },
  {
    id: 'accountancy',
    name: 'Accountancy (लेखाशास्त्र)',
    description: 'Learn the principles of financial accounting and reporting.',
    icon: AccountancyIcon,
    chapters: [
      { id: 1, title: 'Chapter 1: Introduction to Accounting', pdfUrl: SAMPLE_PDF_URL },
      { id: 2, title: 'Chapter 2: Theory Base of Accounting', pdfUrl: SAMPLE_PDF_URL },
      { id: 3, title: 'Chapter 3: Recording of Transactions - I', pdfUrl: SAMPLE_PDF_URL },
      { id: 4, title: 'Chapter 4: Recording of Transactions - II', pdfUrl: SAMPLE_PDF_URL },
      { id: 5, title: 'Chapter 5: Bank Reconciliation Statement', pdfUrl: SAMPLE_PDF_URL },
    ],
  },
  {
    id: 'economics',
    name: 'Economics (अर्थशास्त्र)',
    description: 'Understand microeconomics, macroeconomics, and Indian economic development.',
    icon: EconomicsIcon,
    chapters: [
      { id: 1, title: 'Chapter 1: Indian Economy on the Eve of Independence', pdfUrl: SAMPLE_PDF_URL },
      { id: 2, title: 'Chapter 2: Indian Economy 1950-1990', pdfUrl: SAMPLE_PDF_URL },
      { id: 3, title: 'Chapter 3: Liberalisation, Privatisation and Globalisation: An Appraisal', pdfUrl: SAMPLE_PDF_URL },
      { id: 4, title: 'Chapter 4: Poverty', pdfUrl: SAMPLE_PDF_URL },
    ],
  },
  {
    id: 'hindi',
    name: 'Hindi (हिन्दी)',
    description: 'Master Hindi literature, grammar, and composition skills.',
    icon: HindiIcon,
    chapters: [
      { id: 1, title: 'Chapter 1: नमक का दारोगा', pdfUrl: SAMPLE_PDF_URL },
      { id: 2, title: 'Chapter 2: मियाँ नसीरुद्दीन', pdfUrl: SAMPLE_PDF_URL },
      { id: 3, title: 'Chapter 3: अपू के साथ ढाई साल', pdfUrl: SAMPLE_PDF_URL },
      { id: 4, title: 'Chapter 4: विदाई-संभाषण', pdfUrl: SAMPLE_PDF_URL },
    ],
  },
  {
    id: 'english',
    name: 'English',
    description: 'Enhance your English language proficiency and literary analysis.',
    icon: EnglishIcon,
    chapters: [
      { id: 1, title: 'Chapter 1: The Portrait of a Lady', pdfUrl: SAMPLE_PDF_URL },
      { id: 2, title: 'Chapter 2: We\'re Not Afraid to Die... if We Can All Be Together', pdfUrl: SAMPLE_PDF_URL },
      { id: 3, title: 'Chapter 3: Discovering Tut: the Saga Continues', pdfUrl: SAMPLE_PDF_URL },
      { id: 4, title: 'Chapter 4: The Ailing Planet: the Green Movement\'s Role', pdfUrl: SAMPLE_PDF_URL },
    ],
  },
];