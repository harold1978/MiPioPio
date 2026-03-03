/**
 * ============================================
 * SERVICIO DE MUERTES - FIRESTORE
 * ============================================
 * CRUD para el registro de muertes por camada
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
} from 'firebase/firestore';
import { db } from './config';
import { Muerte, MuerteFormData } from '../../types';

/**
 * Obtiene referencia a subcolección de muertes de una camada
 */
const getMuertesCollection = (camadaId: string) =>
  collection(db, 'camadas', camadaId, 'muertes');

/**
 * Servicio de Muertes
 */
export const muerteService = {
  /**
   * Registra una muerte en una camada
   */
  async registrarMuerte(
    camadaId: string,
    data: MuerteFormData,
  ): Promise<Muerte> {
    const now = new Date();
    const docData = {
      ...data,
      camadaId,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await addDoc(getMuertesCollection(camadaId), docData);
    const docSnap = await getDoc(docRef);

    return {
      id: docSnap.id,
      ...docData,
    } as Muerte;
  },

  /**
   * Obtiene todas las muertes de una camada
   */
  async obtenerMuertesPorCamada(camadaId: string): Promise<Muerte[]> {
    const q = query(getMuertesCollection(camadaId), orderBy('fecha', 'desc'));

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Muerte[];
  },

  /**
   * Obtiene total de muertes de una camada
   */
  async obtenerTotalMuertes(camadaId: string): Promise<number> {
    const muertes = await this.obtenerMuertesPorCamada(camadaId);
    return muertes.reduce((total, m) => total + m.cantidad, 0);
  },

  /**
   * Obtiene una muerte por ID
   */
  async obtenerMuerte(
    camadaId: string,
    muerteId: string,
  ): Promise<Muerte | null> {
    const docRef = doc(getMuertesCollection(camadaId), muerteId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Muerte;
    }
    return null;
  },

  /**
   * Actualiza un registro de muerte
   */
  async actualizarMuerte(
    camadaId: string,
    muerteId: string,
    data: Partial<MuerteFormData>,
  ): Promise<void> {
    const docRef = doc(getMuertesCollection(camadaId), muerteId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: new Date(),
    });
  },

  /**
   * Elimina un registro de muerte
   */
  async eliminarMuerte(camadaId: string, muerteId: string): Promise<void> {
    const docRef = doc(getMuertesCollection(camadaId), muerteId);
    await deleteDoc(docRef);
  },

  /**
   * Obtiene historial de muertes de varias camadas
   */
  async obtenerHistorialGlobal(camadasIds: string[]): Promise<
    {
      camadaId: string;
      muertes: Muerte[];
    }[]
  > {
    const resultados = await Promise.all(
      camadasIds.map(async (camadaId) => {
        const muertes = await this.obtenerMuertesPorCamada(camadaId);
        return { camadaId, muertes };
      }),
    );

    return resultados.filter((r) => r.muertes.length > 0);
  },
};

export default muerteService;
