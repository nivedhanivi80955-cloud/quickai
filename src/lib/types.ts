import type { Timestamp } from 'firebase/firestore';

export type Case = {
  id: string;
  name: string;
  goal: string;
  createdAt: Timestamp;
  notes?: string;
  possibleConditions?: string[];
  recommendedTests?: string[];
  lifestyleSuggestions?: string[];
};
