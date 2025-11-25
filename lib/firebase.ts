// Create a .env file in your project root with the following variables:
// EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
// EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
// EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
// EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
// EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
// EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp); 