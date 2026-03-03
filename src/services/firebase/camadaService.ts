/**
 * ============================================
 * SERVICIO DE CAMADAS - FIRESTORE
 * ============================================
 * CRUD completo para la gestión de camadas
 * en Firebase Firestore
 */

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  FirestoreError,
} from 'firebase/firestore';
import { db } from './config';
import {
  Camada,
  CamadaFormData,
  DatosGeneralesCamada,
  EstadoCamada,
} from '../../types';

/**
 * Referencia a la colección de camadas
 */
const camadasCollection = collection(db, 'camadas');

/**
 * Convierte datos del formulario a formato Firestore
 */
const toFirestoreData = (data: CamadaFormData): Omit<Camada, 'id'> => {
  const now = new Date();
  return {
    datosGenerales: {
      fechaInicio: data.fechaInicio,
      cantidadInicial: data.cantidadInicial,
      estado: 'activa' as EstadoCamada,
      observaciones: data.observaciones || '',
    },
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Convierte documento de Firestore a tipo Camada
 */
const fromFirestoreDoc = (docSnap: any): Camada | null => {
  if (!docSnap.exists()) return null;

  const data = docSnap.data();
  return {
    id: docSnap.id,
    datosGenerales: data.datosGenerales as DatosGeneralesCamada,
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || new Date(),
  };
};

/**
 * Servicio de Camadas
 */
export const camadaService = {
  /**
   * Crea una nueva camada
   */
  async crearCamada(data: CamadaFormData): Promise<Camada> {
    try {
      const docRef = await addDoc(camadasCollection, toFirestoreData(data));
      const docSnap = await getDoc(docRef);
      return fromFirestoreDoc(docSnap)!;
    } catch (error) {
      console.error('Error creando camada:', error);
      throw new Error('No se pudo crear la camada');
    }
  },

  /**
   * Obtiene una camada por ID
   */
  async obtenerCamada(id: string): Promise<Camada | null> {
    try {
      const docRef = doc(camadasCollection, id);
      const docSnap = await getDoc(docRef);
      return fromFirestoreDoc(docSnap);
    } catch (error) {
      console.error('Error obteniendo camada:', error);
      throw new Error('No se pudo obtener la camada');
    }
  },

  /**
   * Obtiene todas las camadas ordenadas por fecha de inicio
   */
  async obtenerTodasCamadas(): Promise<Camada[]> {
    try {
      const q = query(
        camadasCollection,
        orderBy('datosGenerales.fechaInicio', 'desc'),
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs
        .map(fromFirestoreDoc)
        .filter(Boolean) as Camada[];
    } catch (error) {
      console.error('Error obteniendo camadas:', error);
      throw new Error('No se pudieron obtener las camadas');
    }
  },

  /**
   * Obtiene solo las camadas activas
   */
  async obtenerCamadasActivas(): Promise<Camada[]> {
    try {
      const q = query(
        camadasCollection,
        where('datosGenerales.estado', '==', 'activa'),
        orderBy('datosGenerales.fechaInicio', 'desc'),
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs
        .map(fromFirestoreDoc)
        .filter(Boolean) as Camada[];
    } catch (error) {
      console.error('Error obteniendo camadas activas:', error);
      throw new Error('No se pudieron obtener las camadas activas');
    }
  },

  /**
   * Obtiene solo las camadas finalizadas
   */
  async obtenerCamadasFinalizadas(): Promise<Camada[]> {
    try {
      const q = query(
        camadasCollection,
        where('datosGenerales.estado', '==', 'finalizada'),
        orderBy('datosGenerales.fechaInicio', 'desc'),
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs
        .map(fromFirestoreDoc)
        .filter(Boolean) as Camada[];
    } catch (error) {
      console.error('Error obteniendo camadas finalizadas:', error);
      throw new Error('No se pudieron obtener las camadas finalizadas');
    }
  },

  /**
   * Actualiza una camada
   */
  async actualizarCamada(
    id: string,
    data: Partial<DatosGeneralesCamada>,
  ): Promise<void> {
    try {
      const docRef = doc(camadasCollection, id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error actualizando camada:', error);
      throw new Error('No se pudo actualizar la camada');
    }
  },

  /**
   * Finaliza una camada
   */
  async finalizarCamada(id: string, pesoPromedioFinal?: number): Promise<void> {
    try {
      const docRef = doc(camadasCollection, id);
      await updateDoc(docRef, {
        'datosGenerales.estado': 'finalizada',
        'datosGenerales.fechaFinalizacion': new Date(),
        ...(pesoPromedioFinal && {
          'datosGenerales.pesoPromedioFinal': pesoPromedioFinal,
        }),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error finalizando camada:', error);
      throw new Error('No se pudo finalizar la camada');
    }
  },

  /**
   * Elimina una camada (y todas sus subcolecciones)
   */
  async eliminarCamada(id: string): Promise<void> {
    try {
      // Nota: Las subcolecciones deben eliminarse manualmente
      // o usar una función de Cloud Functions
      const docRef = doc(camadasCollection, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error eliminando camada:', error);
      throw new Error('No se pudo eliminar la camada');
    }
  },
};

export default camadaService;
