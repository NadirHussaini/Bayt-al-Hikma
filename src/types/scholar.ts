export type Discipline =
  | 'Mathematics & Algebra'
  | 'Medicine & Surgery'
  | 'Optics & Physics'
  | 'Astronomy & Instruments'
  | 'Philosophy & Logic'
  | 'Theology & Law'
  | 'History & Sociology'
  | 'Geography & Travel';

export type Region =
  | 'Iraq & Persia'
  | 'Al-Andalus & Maghreb'
  | 'Levant & Egypt'
  | 'Central Asia';

export type EraPeriod =
  | '8th–9th Century'
  | '10th Century'
  | '11th Century'
  | '12th Century'
  | '13th–14th Century';

export interface ScholarWork {
  id: string;
  accessionCode: string;
  title: string;
  arabicTitle: string;
  englishTitle: string;
  yearComposed: string;
  yearNumeric: number;
  subject: Discipline;
  topics: string[];
  synopsis: string;
  impact: string;
}

export interface ScholarMilestone {
  year: string;
  event: string;
}

export interface Scholar {
  id: string;
  accessionId: string;
  name: string;
  fullName: string;
  arabicName: string;
  latinizedName?: string;
  honorific: string;
  birthYear: number;
  deathYear: number;
  lifespanLabel: string;
  hijriLifespan: string;
  era: EraPeriod;
  region: Region;
  cities: string[];
  primaryDiscipline: Discipline;
  disciplines: Discipline[];
  topics: string[];
  summary: string;
  biography: string[];
  quote: {
    text: string;
    source: string;
  };
  works: ScholarWork[];
  milestones: ScholarMilestone[];
  influencedByIds: string[];
  influencedIds: string[];
  plateImage?: string;
  plateCaption?: string;
}

export interface ReadingListEntry {
  kind: 'scholar' | 'work';
  id: string;
  scholarId: string;
  title: string;
  subtitle: string;
  yearLabel: string;
  savedAt: string;
}
