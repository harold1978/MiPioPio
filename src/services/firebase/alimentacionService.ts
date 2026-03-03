/**
 * ============================================
 * SERVICIO DE ALIMENTACIÓN - FIRESTORE
 * ============================================
 * CRUD para el registro de alimentación por camada
 */

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  orderBy,
  where,
} from 'firebase/firestore';
import { db } from './config';
import { Alimentacion, AlimentacionFormData, TipoAlimento } from '../../types';

/**
 * Obtiene referencia a subcolección de alimentación de una camada
 */
const getAlimentacionCollection = (camadaId: string) =>
  collection(db, 'camadas', camadaId, 'alimentacion');

/**
 * Servicio de Alimentación
 */
export const alimentacionService = {
  /**
   * Registra alimentación en una camada
   */
  async registrarAlimentacion(
    camadaId: string,
    data: AlimentacionFormData,
  ): Promise<Alimentacion> {
    const now = new Date();
    const docData = {
      ...data,
      camadaId,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await addDoc(getAlimentacionCollection(camadaId), docData);

    return {
      id: docRef.id,
      ...docData,
    } as Alimentacion;
  },

  /**
   * Obtiene toda la alimentación de una camada
   */
  async obtenerAlimentacionPorCamada(
    camadaId: string,
  ): Promise<Alimentacion[]> {
    const q = query(
      getAlimentacionCollection(camadaId),
      orderBy('fecha', 'desc'),
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Alimentacion[];
  },

  /**
   * Obtiene alimentación por tipo
   */
  async obtenerAlimentacionPorTipo(
    camadaId: string,
    tipo: TipoAlimento,
  ): Promise<Alimentacion[]> {
    const q = query(
      getAlimentacionCollection(camadaId),
      where('tipo', '==', tipo),
      orderBy('fecha', 'desc'),
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Alimentacion[];
  },

  /**
   * Obtiene costo total de alimentación de una camada
   */
  async obtenerCostoTotalAlimentacion(camadaId: string): Promise<number> {
    const alimentacion = await this.obtenerAlimentacionPorCamada(camadaId);
    return alimentacion.reduce((total, a) => total + a.costo, 0);
  },

  /**
   * Obtiene cantidad total de alimento en kg
   */
  async obtenerCantidadTotalAlimento(camadaId: string): Promise<number> {
    const alimentacion = await this.obtenerAlimentacionPorCamada(camadaId);
    return alimentacion.reduce((total, a) => total + a.cantidadKg, 0);
  },

  /**
   * Actualiza un registro de alimentación
   */
  async actualizarAlimentacion(
    camadaId: string,
    alimentacionId: string,
    data: Partial<AlimentacionFormData>,
  ): Promise<void> {
    const docRef = doc(getAlimentacionCollection(camadaId), alimentacionId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: new Date(),
    });
  },

  /**
   * Elimina un registro de alimentación
   */
  async eliminarAlimentacion(
    camadaId: string,
    alimentacionId: string,
  ): Promise<void> {
    const docRef = doc(getAlimentacionCollection(camadaId), alimentacionId);
    await deleteDoc(docRef);
  },
};

export default alimentacionService;
