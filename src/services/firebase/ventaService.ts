/**
 * ============================================
 * SERVICIO DE VENTAS - FIRESTORE
 * ============================================
 * CRUD para el registro de ventas por camada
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
} from 'firebase/firestore';
import { db } from './config';
import { Venta, VentaFormData } from '../../types';

const getVentasCollection = (camadaId: string) =>
  collection(db, 'camadas', camadaId, 'ventas');

export const ventaService = {
  /**
   * Registra una venta
   */
  async registrarVenta(camadaId: string, data: VentaFormData): Promise<Venta> {
    const now = new Date();
    const docData = {
      ...data,
      camadaId,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await addDoc(getVentasCollection(camadaId), docData);
    return { id: docRef.id, ...docData } as Venta;
  },

  /**
   * Obtiene todas las ventas de una camada
   */
  async obtenerPorCamada(camadaId: string): Promise<Venta[]> {
    const q = query(getVentasCollection(camadaId), orderBy('fecha', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Venta[];
  },

  /**
   * Obtiene ingresos totales
   */
  async obtenerIngresosTotales(camadaId: string): Promise<number> {
    const ventas = await this.obtenerPorCamada(camadaId);
    return ventas.reduce((total, v) => total + v.kilogramos * v.precioPorKg, 0);
  },

  /**
   * Obtiene kilogramos totales vendidos
   */
  async obtenerKilogramosTotales(camadaId: string): Promise<number> {
    const ventas = await this.obtenerPorCamada(camadaId);
    return ventas.reduce((total, v) => total + v.kilogramos, 0);
  },

  /**
   * Obtiene precio promedio por kg
   */
  async obtenerPrecioPromedio(camadaId: string): Promise<number> {
    const ventas = await this.obtenerPorCamada(camadaId);
    if (ventas.length === 0) return 0;

    const kgTotales = ventas.reduce((t, v) => t + v.kilogramos, 0);
    const ingresoTotal = ventas.reduce(
      (t, v) => t + v.kilogramos * v.precioPorKg,
      0,
    );

    return kgTotales > 0 ? ingresoTotal / kgTotales : 0;
  },

  /**
   * Actualiza una venta
   */
  async actualizar(
    camadaId: string,
    ventaId: string,
    data: Partial<VentaFormData>,
  ): Promise<void> {
    const docRef = doc(getVentasCollection(camadaId), ventaId);
    await updateDoc(docRef, { ...data, updatedAt: new Date() });
  },

  /**
   * Elimina una venta
   */
  async eliminar(camadaId: string, ventaId: string): Promise<void> {
    const docRef = doc(getVentasCollection(camadaId), ventaId);
    await deleteDoc(docRef);
  },
};

export default ventaService;
