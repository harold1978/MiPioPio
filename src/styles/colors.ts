/**
 * ============================================
 * COLORES DEL SISTEMA
 * ============================================
 * Paleta de colores profesional para la app
 * de gestión de pollos de engorde
 */

export const colors = {
  // Colores primarios
  primary: '#2E7D32', // Verde oscuro - principal
  primaryLight: '#4CAF50', // Verde claro
  primaryDark: '#1B5E20', // Verde más oscuro

  // Colores secundarios
  secondary: '#FF9800', // Naranja - acentos
  secondaryLight: '#FFB74D',
  secondaryDark: '#F57C00',

  // Colores neutros
  background: '#F5F5F5', // Fondo general
  surface: '#FFFFFF', // Superficies/cards
  surfaceVariant: '#E8F5E9',

  // Colores de texto
  textPrimary: '#212121',
  textSecondary: '#757575',
  textDisabled: '#BDBDBD',
  textOnPrimary: '#FFFFFF',

  // Colores de estado
  success: '#4CAF50', // Éxito
  warning: '#FFC107', // Advertencia
  error: '#F44336', // Error
  info: '#2196F3', // Información

  // Colores específicos del dominio
  camadaActiva: '#4CAF50', // Verde para activas
  camadaFinalizada: '#9E9E9E', // Gris para finalizadas

  // Estados de pollo
  vivo: '#4CAF50',
  muerto: '#F44336',

  // Bordes y divisores
  border: '#E0E0E0',
  divider: '#EEEEEE',

  // Sombras
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export type ColorKeys = keyof typeof colors;
