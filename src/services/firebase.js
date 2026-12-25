import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXXBMz7KuD8TOQkNatqrrJ5C-bsNV6fFI",
  authDomain: "ytmchinita.firebaseapp.com",
  projectId: "ytmchinita",
  appId: "1:290070207388:web:4e65bfd216c72190910659",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
