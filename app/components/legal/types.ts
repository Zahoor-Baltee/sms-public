export interface LegalSubsection {
  heading?: string;
  body: string;
}

export interface LegalSectionItem {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: LegalSubsection[];
}