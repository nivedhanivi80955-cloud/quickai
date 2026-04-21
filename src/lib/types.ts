import { Timestamp } from 'firebase/firestore';

export interface HealthReport {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  disease: string;
  createdAt: Timestamp;
  userId: string;
  analysis?: string;
}
