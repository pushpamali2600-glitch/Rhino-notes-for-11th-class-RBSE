
import { FC, SVGProps } from 'react';

export interface Chapter {
  id: number;
  title: string;
  pdfUrl: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  chapters: Chapter[];
}
