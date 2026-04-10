import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "dummy-api-key",
  authDomain: "dummy-auth-domain.firebaseapp.com",
  projectId: "dummy-project-id",
  storageBucket: "dummy-storage-bucket.appspot.com",
  messagingSenderId: "dummy-sender-id",
  appId: "dummy-app-id"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
