import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseAuthConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);

function getConfiguredAuth() {
  if (!isFirebaseAuthConfigured) {
    throw new Error('Firebase Auth is not configured. Check client/.env.local.');
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return getAuth(app);
}

export function signInWithGoogle() {
  return signInWithPopup(getConfiguredAuth(), new GoogleAuthProvider());
}

export async function getFirebaseIdToken() {
  const user = getConfiguredAuth().currentUser;

  if (!user) {
    throw new Error('Sign in before sending a message.');
  }

  return user.getIdToken();
}
