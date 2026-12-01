import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  type Auth,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, type Firestore } from 'firebase/firestore';
import type { AdminContentBundle } from './types';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (typeof window !== 'undefined' && isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export async function signInWithGoogleFirebase(): Promise<{
  uid: string;
  name: string;
  email: string;
} | null> {
  if (!auth) return null;
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return {
    uid: result.user.uid,
    name: result.user.displayName || 'A/L Student',
    email: result.user.email || '',
  };
}

export async function signInWithFacebookFirebase(): Promise<{
  uid: string;
  name: string;
  email: string;
} | null> {
  if (!auth) return null;
  const provider = new FacebookAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return {
    uid: result.user.uid,
    name: result.user.displayName || 'A/L Student',
    email: result.user.email || '',
  };
}

export async function fetchCloudContentBundle(): Promise<AdminContentBundle | null> {
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, 'al_study_hub', 'content_bundle'));
    if (snap.exists()) {
      return snap.data() as AdminContentBundle;
    }
  } catch {
    // fallback to API / local
  }
  return null;
}

export async function saveCloudContentBundle(bundle: AdminContentBundle): Promise<boolean> {
  if (!db) return false;
  try {
    await setDoc(doc(db, 'al_study_hub', 'content_bundle'), bundle, { merge: true });
    return true;
  } catch {
    return false;
  }
}
