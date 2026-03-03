/**
 * ============================================
 * CONFIGURACIÓN DE FIREBASE
 * ============================================
 * Inicialización de Firebase Firestore para la
 * aplicación de gestión de pollos de engorde
 */

import { initializeApp, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  Firestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';

// ============================================
// CONFIGURACIÓN - REEMPLAZAR CON TUS PROPIOS DATOS
// ============================================

// Configuración de Firebase (reemplazar con tus credenciales)
const firebaseConfig = {
  apiKey: 'AIzaSyBB4v_YZP7GFieCUDrFpCLrupzyz_pc_gw',
  authDomain: 'pollazo2026.firebaseapp.com',
  projectId: 'pollazo2026',
  storageBucket: 'pollazo2026.firebasestorage.app',
  messagingSenderId: '353877323795',
  appId: '1:353877323795:web:447d3295cd403b5cd88fe6',
  measurementId: 'G-N9BV4BB24H',
};

// Inicializar Firebase
let app: FirebaseApp;
let db: Firestore;
let auth: Auth;

// Inicializar solo una vez
try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);

  // Descomenta para usar emuladores en desarrollo
  // connectFirestoreEmulator(db, 'localhost', 8080);
} catch (error) {
  console.error('Error initializing Firebase:', error);
  throw error;
}

export { app, db, auth };
