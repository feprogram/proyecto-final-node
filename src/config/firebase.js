// Inicializa la conexión con Firebase Firestore.
import dotenv from "dotenv"
dotenv.config();//Carga las variables de entorno desde el archivo .env
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.API_KEY,
  authDomain: process.env.AUTH_DOMAIN,
  projectId: process.env.PROJECT_ID,
  storageBucket: process.env.STORAGE_BUCKET,
  messagingSenderId: process.env.MESSAGING_SENDER_ID,
  appId: process.env.APP_ID,
};

// Initializa Firebase
const app = initializeApp(firebaseConfig);

// Initializa Firestore

const db = getFirestore(app);

export default db;