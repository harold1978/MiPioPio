/**
 * ============================================
 * SERVICIO DE GASTOS - FIRESTORE
 * ============================================
 * CRUD para el registro de gastos por camada
 */

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  orderBy,
  where,
} from 'firebase/firestore';
import { db } from './config';
import { Gasto, GastoFormData, CategoriaGasto } from '../../types';

const getGastosCollection = (camadaId: string) =>
  collection(db, 'camadas', camadaId, 'gastos');

export const gastoService = {
  /**
   * Registra un gasto en una camada
   */
  async registrarGasto(camadaId: string, data: GastoFormData): Promise<Gasto> {
    const now = new Date();
    const docData = {
      ...data,
      camadaId,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await addDoc(getGastosCollection(camadaId), docData);
    return { id: docRef.id, ...docData } as Gasto;
  },

  /**
   * Obtiene todos los gastos de una camada
   */
  async obtenerPorCamada(camadaId: string): Promise<Gasto[]> {
    const q = query(getGastosCollection(camadaId), orderBy('fecha', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Gasto[];
  },

  /**
   * Obtiene gastos por categoría
   */
  async obtenerPorCategoria(
    camadaId: string,
    categoria: CategoriaGasto,
  ): Promise<Gasto[]> {
    const q = query(
      getGastosCollection(camadaId),
      where('categoria', '==', categoria),
      orderBy('fecha', 'desc'),
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Gasto[];
  },

  /**
   * Obtiene un gasto por ID
   */
  async obtenerGasto(camadaId: string, gastoId: string): Promise<Gasto | null> {
    const docRef = doc(getGastosCollection(camadaId), gastoId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Gasto;
    }
    return null;
  },

  /**
   * Obtiene costo total de gastos
   */
  async obtenerCostoTotal(camadaId: string): Promise<number> {
    const gastos = await this.obtenerPorCamada(camadaId);
    return gastos.reduce((total, g) => total + g.cantidad, 0);
  },

  /**
   * Obtiene costo por categoría
   */
  async obtenerCostosPorCategoria(
    camadaId: string,
  ): Promise<Record<CategoriaGasto, number>> {
    const gastos = await this.obtenerPorCamada(camadaId);
    const costos: Record<string, number> = {
      operativo: 0,
      produccion: 0,
      alimentacion: 0,
      veterinario: 0,
      otro: 0,
    };

    gastos.forEach((gasto) => {
      costos[gasto.categoria] = (costos[gasto.categoria] || 0) + gasto.cantidad;
    });

    return costos as Record<CategoriaGasto, number>;
  },

  /**
   * Actualiza un gasto
   */
  async actualizar(
    camadaId: string,
    gastoId: string,
    data: Partial<GastoFormData>,
  ): Promise<void> {
    const docRef = doc(getGastosCollection(camadaId), gastoId);
    await updateDoc(docRef, { ...data, updatedAt: new Date() });
  },

  /**
   * Elimina un gasto
   */
  async eliminar(camadaId: string, gastoId: string): Promise<void> {
    const docRef = doc(getGastosCollection(camadaId), gastoId);
    await deleteDoc(docRef);
  },
};

export default gastoService;
