import type { Timestamp } from 'firebase/firestore';

export type Workspace = {
  id: string;
  name: string;
  goal: string;
  createdAt: Timestamp;
  notes?: string;
  projectConcepts?: string[];
  featureSuggestions?: string[];
  technologyStack?: string[];
};
