export interface EmotionNote {
  id: string;
  tagline: string;
  feeling: string;
  reflection: string;
}

export interface PaperFragment {
  id: string;
  type: 'folded_note' | 'paper_slip' | 'diary_fragment' | 'wax_sealed_slip';
  title: string;
  subtitle: string;
  content: string;
  handwrittenFootnote?: string;
}

export interface MarginNote {
  id: string;
  text: string;
}

export interface LetterParagraph {
  id: string;
  text: string;
  marginNote?: string;
  hasUnderline?: boolean;
}

export type PlaybackState = 'envelope' | 'opening' | 'reading' | 'closing_surrender';


