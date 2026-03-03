/**
 * ============================================
 * MODELO DE DATOS - FIRESTORE
 * ============================================
 * Estructura de datos optimizada para la gestión
 * de pollos de engorde
 */

// ============================================
// ENUMS Y TIPOS BÁSICOS
// ============================================

/** Estado de una camada */
export type EstadoCamada = 'activa' | 'finalizada';

/** Tipo de alimento según etapa de crecimiento */
export type TipoAlimento = 'inicio' | 'crecimiento' | 'engorde';

/** Categoría de gasto */
export type CategoriaGasto =
  | 'operativo'
  | 'produccion'
  | 'alimentacion'
  | 'veterinario'
  | 'otro';

/** Tipo de venta */
export type TipoVenta = 'mayoreo' | 'menudeo' | 'canal';

/** ============================================
 * ESTRUCTURA DE CAMADAS
 * ============================================ */

/** Datos generales de una camada */
export interface DatosGeneralesCamada {
  fechaInicio: Date;
  cantidadInicial: number;
  estado: EstadoCamada;
  observaciones: string;
  fechaFinalizacion?: Date;
  pesoPromedioFinal?: number;
}

/** Subcolección: Muertes */
export interface Muerte {
  id: string;
  fecha: Date;
  cantidad: number;
  motivo: string;
  camadaId: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Subcolección: Alimentación */
export interface Alimentacion {
  id: string;
  fecha: Date;
  cantidadKg: number;
  tipo: TipoAlimento;
  costo: number;
  camadaId: string;
  observaciones?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Subcolección: Desparasitación */
export interface Desparasitacion {
  id: string;
  fecha: Date;
  producto: string;
  costo: number;
  camadaId: string;
  observaciones?: string;
  recordatorioProxima?: Date;
  createdAt: Date;
  updatedAt: Date;
}

/** Subcolección: Gastos */
export interface Gasto {
  id: string;
  fecha: Date;
  cantidad: number;
  categoria: CategoriaGasto;
  descripcion: string;
  camadaId: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Subcolección: Ventas */
export interface Venta {
  id: string;
  fecha: Date;
  kilogramos: number;
  precioPorKg: number;
  tipo: TipoVenta;
  camadaId: string;
  observaciones?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Documento principal de Camada (con subcolecciones) */
export interface Camada {
  id: string;
  datosGenerales: DatosGeneralesCamada;
  // Subcolecciones
  muertes?: Muerte[];
  alimentacion?: Alimentacion[];
  desparasitacion?: Desparasitacion[];
  gastos?: Gasto[];
  ventas?: Venta[];
  // Metadatos
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// TIPOS PARA REPORTES Y CÁLCULOS
// ============================================

/** Resumen financiero de una camada */
export interface ResumenFinancieroCamada {
  camadaId: string;
  camadaNombre: string;
  // Ingresos
  ventasTotales: number;
  kilogramosVendidos: number;
  precioPromedioKg: number;
  // Costos
  costoAlimentacion: number;
  costoDesparasitacion: number;
  costoGastos: number;
  costoPollosMuertos: number;
  costoTotal: number;
  // Ganancias
  gananciaNeta: number;
  rentabilidadPorcentaje: number;
  costoRealPorKg: number;
}

/** Estadísticas de camada */
export interface EstadisticasCamada {
  camadaId: string;
  cantidadInicial: number;
  cantidadMuertes: number;
  cantidadActual: number;
  porcentajeSupervivencia: number;
  consumoAlimentoTotal: number;
  costoAlimentoTotal: number;
  promedioConsumoPorPollito: number;
}

/** Registro de deaths history */
export interface HistorialMuertes {
  camadaId: string;
  camadaNombre: string;
  fechaInicio: Date;
  muertes: Muerte[];
  totalMuertes: number;
  cantidadInicial: number;
  porcentajeMortandad: number;
}

// ============================================
// TIPOS PARA NAVEGACIÓN
// ============================================

/** Parámetros de navegación para Stack Navigator */
export type RootStackParamList = {
  MainTabs: undefined;
  // Camadas
  CrearCamada: undefined;
  EditarCamada: { camadaId: string };
  DetalleCamada: { camadaId: string };
  // Pollos
  RegistroMuertes: { camadaId: string };
  // Alimentación
  RegistroAlimentacion: { camadaId: string };
  // Desparasitación
  RegistroDesparasitacion: { camadaId: string };
  RegistroDesparasitacionGlobal: undefined;
  // Gastos
  RegistroGastos: { camadaId: string };
  // Ventas
  RegistroVenta: { camadaId: string };
  // Reportes
  ReporteFinanciero: { camadaId: string };
  ReporteGeneral: undefined;
  HistorialMuertes: undefined;
  ConsumoAlimento: undefined;
  Rentabilidad: undefined;
};

/** Parámetros de navegación para Bottom Tabs */
export type MainTabParamList = {
  Inicio: undefined;
  Camadas: undefined;
  Alimentacion: undefined;
  Desparasitacion: undefined;
  Gastos: undefined;
  Ventas: undefined;
  Reportes: undefined;
};

/** Parámetros de navegación para Drawer Navigator */
export type DrawerParamList = {
  Inicio: undefined;
  CamadasStack: undefined;
  AlimentacionStack: undefined;
  DesparasitacionStack: undefined;
  GastosStack: undefined;
  VentasStack: undefined;
  ReportesStack: undefined;
};

// ============================================
// TIPOS PARA FORMULARIOS
// ============================================ */

/** Datos para crear/editar camada */
export interface CamadaFormData {
  fechaInicio: Date;
  cantidadInicial: number;
  observaciones: string;
}

/** Datos para registro de muerte */
export interface MuerteFormData {
  fecha: Date;
  cantidad: number;
  motivo: string;
}

/** Datos para registro de alimentación */
export interface AlimentacionFormData {
  fecha: Date;
  cantidadKg: number;
  tipo: TipoAlimento;
  costo: number;
  observaciones?: string;
}

/** Datos para registro de desparasitación */
export interface DesparasitacionFormData {
  fecha: Date;
  producto: string;
  costo: number;
  observaciones?: string;
  recordatorioProxima?: Date;
}

/** Datos para registro de gasto */
export interface GastoFormData {
  fecha: Date;
  cantidad: number;
  categoria: CategoriaGasto;
  descripcion: string;
}

/** Datos para registro de venta */
export interface VentaFormData {
  fecha: Date;
  kilogramos: number;
  precioPorKg: number;
  tipo: TipoVenta;
  observaciones?: string;
}

// ============================================
// TIPOS PARA UTILIDADES
// ============================================

/** Información del alimento según etapa */
export interface InfoAlimento {
  tipo: TipoAlimento;
  nombre: string;
  semanasInicio: number;
  semanasFin: number;
  descripcion: string;
}

/** Constantes de alimentos */
export const ALIMENTOS: InfoAlimento[] = [
  {
    tipo: 'inicio',
    nombre: 'Alimento Inicio',
    semanasInicio: 1,
    semanasFin: 3,
    descripcion: 'Primeras 3 semanas de vida',
  },
  {
    tipo: 'crecimiento',
    nombre: 'Alimento Crecimiento',
    semanasInicio: 4,
    semanasFin: 6,
    descripcion: 'Semanas 4 a 6 de vida',
  },
  {
    tipo: 'engorde',
    nombre: 'Alimento Engorde',
    semanasInicio: 7,
    semanasFin: 8,
    descripcion: 'Últimas 2 semanas antes de venta',
  },
];

/** Calcula el tipo de alimento según semanas de vida */
export const obtenerTipoAlimento = (semanasVida: number): TipoAlimento => {
  if (semanasVida <= 3) return 'inicio';
  if (semanasVida <= 6) return 'crecimiento';
  return 'engorde';
};

/** Calcula las semanas de vida desde la fecha de inicio */
export const obtenerSemanasVida = (fechaInicio: Date): number => {
  const hoy = new Date();
  const diffTime = Math.abs(hoy.getTime() - fechaInicio.getTime());
  const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7));
  return diffWeeks;
};
