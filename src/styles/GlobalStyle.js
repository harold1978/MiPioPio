/**
 * ============================================
 * ESTILOS GLOBALES
 * ============================================
 * Estilos base reutilizables en toda la app
 */

import { StyleSheet, StatusBar, Platform } from 'react-native';
import { colors } from './colors';
import { spacing, borderRadius, shadow } from './spacing';

/**
 * Objeto GlobalStyle con estilos reutilizables
 */
export const GlobalStyle = StyleSheet.create({
  // ============================================
  // CONTENEDORES
  // ============================================

  /** Contenedor principal con padding */
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  /** Contenedor con padding estándar */
  containerPadding: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },

  /** Contenedor centrado */
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },

  /** Contenedor de pantalla con safe area */
  screenContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  // ============================================
  // CARDS
  // ============================================

  /** Card básico */
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.sm,
  },

  /** Card elevado */
  cardElevated: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.md,
  },

  /** Card de estadísticas */
  statCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
    ...shadow.sm,
  },

  // ============================================
  // TEXTOS
  // ============================================

  /** Título principal */
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },

  /** Subtítulo */
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  /** Texto body */
  bodyText: {
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  /** Texto secundario */
  textSecondary: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  /** Texto de precio/valor destacado */
  textHighlight: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },

  /** Texto de error */
  textError: {
    fontSize: 14,
    color: colors.error,
  },

  // ============================================
  // FORMULARIOS
  // ============================================

  /** Input base */
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },

  /** Input con error */
  inputError: {
    borderColor: colors.error,
  },

  /** Label de formulario */
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },

  /** Grupo de formulario */
  formGroup: {
    marginBottom: spacing.md,
  },

  // ============================================
  // BOTONES
  // ============================================

  /** Botón primario */
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /** Texto de botón primario */
  buttonPrimaryText: {
    color: colors.textOnPrimary,
    fontSize: 16,
    fontWeight: '600',
  },

  /** Botón secundario */
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /** Texto de botón secundario */
  buttonSecondaryText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },

  /** Botón de peligro */
  buttonDanger: {
    backgroundColor: colors.error,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /** Botón deshabilitado */
  buttonDisabled: {
    backgroundColor: colors.textDisabled,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ============================================
  // FLEX
  // ============================================

  /** Fila */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  /** Fila con espacio entre */
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  /** Columna */
  column: {
    flexDirection: 'column',
  },

  /** Center flex */
  flexCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ============================================
  // LISTAS
  // ============================================

  /** Item de lista */
  listItem: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  /** Item de lista con táctil */
  listItemTouchable: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  // ============================================
  // ESTADOS
  // ============================================

  /** Badge de estado activo */
  badgeActivo: {
    backgroundColor: colors.camadaActiva,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },

  /** Badge de estado finalizado */
  badgeFinalizado: {
    backgroundColor: colors.camadaFinalizada,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },

  /** Texto de badge */
  badgeText: {
    color: colors.textOnPrimary,
    fontSize: 12,
    fontWeight: '600',
  },

  // ============================================
  // DIVISORES
  // ============================================

  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.md,
  },

  // ============================================
  // ICONOS Y ESPACIOS
  // ============================================

  iconSmall: {
    width: 20,
    height: 20,
  },

  iconMedium: {
    width: 24,
    height: 24,
  },

  iconLarge: {
    width: 32,
    height: 32,
  },

  marginTopSm: {
    marginTop: spacing.sm,
  },

  marginTopMd: {
    marginTop: spacing.md,
  },

  marginTopLg: {
    marginTop: spacing.lg,
  },

  marginBottomSm: {
    marginBottom: spacing.sm,
  },

  marginBottomMd: {
    marginBottom: spacing.md,
  },

  marginBottomLg: {
    marginBottom: spacing.lg,
  },

  // ============================================
  // LISTA CAMADAS SCREEN
  // ============================================

  listContent: {
    padding: spacing.md,
    paddingBottom: 100,
  },

  headerContainer: {
    marginBottom: spacing.lg,
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  editButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.md,
  },

  editButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },

  cardBody: {
    padding: spacing.md,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },

  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textPrimary,
  },

  observacionesContainer: {
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  observacionesText: {
    fontSize: 14,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },

  finalizadaContainer: {
    marginTop: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.md,
  },

  finalizadaText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fabText: {
    fontSize: 32,
    color: colors.textOnPrimary,
    lineHeight: 36,
  },

  // ============================================
  // FORMULARIOS (CREAR/EDITAR)
  // ============================================

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },

  backButton: {
    marginBottom: spacing.md,
  },

  backButtonText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },

  inputGroup: {
    marginBottom: spacing.lg,
  },

  textArea: {
    height: 100,
    paddingTop: spacing.md,
  },

  dateInput: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },

  dateText: {
    fontSize: 16,
    color: colors.textPrimary,
  },

  helperText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  buttonContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
  },

  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
  },

  submitButtonDisabled: {
    backgroundColor: colors.textDisabled,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 2,
  },

  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },

  // ============================================
  // DETALLE Y CARGANDO
  // ============================================

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  infoItem: {
    width: '50%',
    paddingVertical: spacing.sm,
  },

  sectionDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.md,
  },

  actionButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },

  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },

  deleteButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },

  deleteButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.error,
  },
});

/**
 * Exporta los colores para uso directo
 */
export { colors, spacing, borderRadius, shadow };
