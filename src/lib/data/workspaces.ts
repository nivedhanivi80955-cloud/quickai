import { db } from '@/lib/firebase';
import type { Case } from '@/lib/types';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  query,
  orderBy,
  serverTimestamp,
  type DocumentSnapshot,
} from 'firebase/firestore';

const casesCollection = collection(db, 'cases');

const fromFirestore = (snapshot: DocumentSnapshot): Case => {
  const data = snapshot.data();
  if (!data) throw new Error('Document data is empty');
  return {
    id: snapshot.id,
    name: data.name,
    goal: data.goal,
    createdAt: data.createdAt,
    notes: data.notes,
    possibleConditions: data.possibleConditions,
    recommendedTests: data.recommendedTests,
    lifestyleSuggestions: data.lifestyleSuggestions,
  };
};

export async function getCases(): Promise<Case[]> {
  try {
    const q = query(casesCollection, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(fromFirestore);
  } catch (error) {
    console.error("Error fetching cases: ", error);
    return [];
  }
}

export async function getCaseById(id: string): Promise<Case | null> {
  try {
    const docRef = doc(db, 'cases', id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      return null;
    }
    return fromFirestore(snapshot);
  } catch (error) {
    console.error(`Error fetching case ${id}: `, error);
    return null;
  }
}

export async function createCase(data: {
  name: string;
  goal: string;
  possibleConditions: string[];
  recommendedTests: string[];
  lifestyleSuggestions: string[];
}): Promise<string> {
  const docRef = await addDoc(casesCollection, {
    ...data,
    notes: '',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateCaseNotes(id: string, notes: string): Promise<void> {
  const docRef = doc(db, 'cases', id);
  await updateDoc(docRef, { notes });
}
