export type CraftChoice = 'knit' | 'crochet' | 'either';

export type MoodChoice = 'quick win' | 'use it up' | 'practical' | 'cute' | 'pick for me';

export type YarnWeight =
  | 'lace'
  | 'fingering'
  | 'sport'
  | 'dk'
  | 'worsted'
  | 'bulky'
  | 'super bulky';

export type YarnInput = {
  weight: YarnWeight;
  yardage: number;
  skeins: number;
  fiber?: string;
};

export type SuggestionCard = {
  label: 'Best Fit' | 'Stretch Option' | 'Creative Option';
  title: string;
  reason: string;
  patternType: string;
};
