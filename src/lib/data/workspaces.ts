import { db } from '@/lib/firebase';
import type { Workspace } from '@/lib/types';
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

const workspacesCollection = collection(db, 'workspaces');

const fromFirestore = (snapshot: DocumentSnapshot): Workspace => {
  const data = snapshot.data();
  if (!data) throw new Error('Document data is empty');
  return {
    id: snapshot.id,
    name: data.name,
    goal: data.goal,
    createdAt: data.createdAt,
    notes: data.notes,
    projectConcepts: data.projectConcepts,
    featureSuggestions: data.featureSuggestions,
    technologyStack: data.technologyStack,
  };
};

export async function getWorkspaces(): Promise<Workspace[]> {
  try {
    const q = query(workspacesCollection, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(fromFirestore);
  } catch (error) {
    console.error("Error fetching workspaces: ", error);
    return [];
  }
}

export async function getWorkspaceById(id: string): Promise<Workspace | null> {
  try {
    const docRef = doc(db, 'workspaces', id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      return null;
    }
    return fromFirestore(snapshot);
  } catch (error) {
    console.error(`Error fetching workspace ${id}: `, error);
    return null;
  }
}

export async function createWorkspace(data: {
  name: string;
  goal: string;
  projectConcepts: string[];
  featureSuggestions: string[];
  technologyStack: string[];
}): Promise<string> {
  const docRef = await addDoc(workspacesCollection, {
    ...data,
    notes: '',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateWorkspaceNotes(id: string, notes: string): Promise<void> {
  const docRef = doc(db, 'workspaces', id);
  await updateDoc(docRef, { notes });
}
