import { createUserWithEmailAndPassword, signOut as firebaseSignOut, getAuth, onAuthStateChanged, signInWithEmailAndPassword, User } from 'firebase/auth';
import { create } from 'zustand';
import { firebaseApp } from '../lib/firebase';

interface AuthState {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
}

const auth = getAuth(firebaseApp);

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: true,

  signIn: async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      set({ user: userCredential.user });
      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  },

  signUp: async (email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      set({ user: userCredential.user });
      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  },

  signOut: async () => {
    await firebaseSignOut(auth);
    set({ user: null });
  },

  initialize: async () => {
    set({ loading: true });
    onAuthStateChanged(auth, (user) => {
      set({ user: user ?? null, loading: false });
    });
  },
})); 