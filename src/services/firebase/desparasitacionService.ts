/**
 * ============================================
 * SERVICIO DE DESPARASITACIÓN - FIRESTORE
 * ============================================
 * CRUD para el registro de desparasitación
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
import { Desparasitacion, DesparasitacionFormData } from '../../types';

const getDesparasitacionCollection = (camadaId: string) =>
  collection(db, 'camadas', camadaId, 'desparasitacion');

export const desparasitacionService = {
  /**
   * Registra desparasitación en una camada
   */
  async registrarDesparasitacion(
    camadaId: string,
    data: DesparasitacionFormData,
  ): Promise<Desparasitacion> {
    const now = new Date();
    const docData = {
      ...data,
      camadaId,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await addDoc(
      getDesparasitacionCollection(camadaId),
      docData,
    );
    return { id: docRef.id, ...docData } as Desparasitacion;
  },

  /**
   * Obtiene toda la desparasitación de una camada
   */
  async obtenerPorCamada(camadaId: string): Promise<Desparasitacion[]> {
    const q = query(
      getDesparasitacionCollection(camadaId),
      orderBy('fecha', 'desc'),
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Desparasitacion[];
  },

  /**
   * Obtiene costo total de desparasitación
   */
  async obtenerCostoTotal(camadaId: string): Promise<number> {
    const registros = await this.obtenerPorCamada(camadaId);
    return registros.reduce((total, r) => total + r.costo, 0);
  },

  /**
   * Obtiene recordatorios de desparasitación futura
   */
  async obtenerRecordatorios(): Promise<Desparasitacion[]> {
    // Esta función buscaría en todas las camadas
    // Por ahora retorna un array vacío - implementar con Cloud Functions
    return [];
  },

  /**
   * Actualiza un registro
   */
  async actualizar(
    camadaId: string,
    id: string,
    data: Partial<DesparasitacionFormData>,
  ): Promise<void> {
    const docRef = doc(getDesparasitacionCollection(camadaId), id);
    await updateDoc(docRef, { ...data, updatedAt: new Date() });
  },

  /**
   * Elimina un registro
   */
  async eliminar(camadaId: string, id: string): Promise<void> {
    const docRef = doc(getDesparasitacionCollection(camadaId), id);
    await deleteDoc(docRef);
  },
};

export default desparasitacionService;
