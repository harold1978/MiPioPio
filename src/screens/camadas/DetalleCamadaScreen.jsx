/**
 * ============================================
 * SCREEN DE DETALLE DE CAMADA
 * ============================================
 * Muestra información detallada de una camada
 * con opciones para gestionar sus sub-registros
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Alert,
    RefreshControl,
} from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius, shadow } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { camadaService, muerteService, gastoService } from '../../services/firebase';

// Componentes
import EstadisticasCamada from './EstadisticasCamada';

// Datos de ejemplo (eliminados - ahora usa Firestore)

const DetalleCamadaScreen = ({ navigation, route }) => {
    const camadaId = route?.params?.camadaId || '1';
    const [camada, setCamada] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadCamada();
    }, [camadaId]);

    const loadCamada = async () => {
        try {
            setLoading(true);
            // Cargar camada desde Firestore
            const camadaData = await camadaService.obtenerCamada(camadaId);

            // Cargar subcolecciones (muertes y gastos)
            const [muertes, gastos] = await Promise.all([
                muerteService.obtenerMuertesPorCamada(camadaId).catch(() => []),
                gastoService.obtenerPorCamada(camadaId).catch(() => []),
            ]);

            if (camadaData) {
                // Combinar datos de la camada con subcolecciones
                const camadaCompleta = {
                    ...camadaData,
                    muertes: muertes || [],
                    gastos: gastos || [],
                };
                setCamada(camadaCompleta);
            }
            setLoading(false);
            setRefreshing(false);
        } catch (error) {
            console.error('Error loading camada:', error);
            Alert.alert('Error', 'No se pudieron cargar los datos de la camada');
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadCamada();
    };

    const formatDate = (date) => {
        if (!date) return '-';
        const dateObj = date.toDate ? date.toDate() : new Date(date);
        return dateObj.toLocaleDateString('es-CR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const getDiasActiva = (fechaInicio) => {
        if (!fechaInicio) return 0;
        const dateObj = fechaInicio.toDate ? fechaInicio.toDate() : new Date(fechaInicio);
        const hoy = new Date();
        const diffTime = Math.abs(hoy.getTime() - dateObj.getTime());
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const getEstadoColor = (estado) => {
        return estado === 'activa' ? colors.camadaActiva : colors.camadaFinalizada;
    };

    const getEstadoText = (estado) => {
        return estado === 'activa' ? 'Activa' : 'Finalizada';
    };

    const getCantidadActual = () => {
        if (!camada || !camada.datosGenerales) return 0;
        const cantidadInicial = camada.datosGenerales.cantidadInicial || 0;
        const muertes = camada.muertes?.reduce((sum, m) => sum + (m.cantidad || 0), 0) || 0;
        return cantidadInicial - muertes;
    };

    const getTotalAlimentacion = () => {
        if (!camada || !camada.datosGenerales || !camada.alimentacion) return 0;
        return camada.alimentacion.reduce((sum, a) => sum + (a.cantidadKg || 0), 0);
    };

    const handleFinalizar = () => {
        Alert.alert(
            'Finalizar Camada',
            '¿Está seguro de que desea finalizar esta camada?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Finalizar',
                    onPress: () => {
                        // Lógica para finalizar
                        Alert.alert('Éxito', 'La camada ha sido finalizada');
                    },
                },
            ]
        );
    };

    if (loading || !camada) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Cargando...</Text>
                </View>
            </SafeAreaView>
        );
    }

    const dias = getDiasActiva(camada?.datosGenerales?.fechaInicio);
    const cantidadActual = getCantidadActual();
    const totalAlimentacion = getTotalAlimentacion();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[colors.primary]}
                        tintColor={colors.primary}
                    />
                }
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation?.goBack()}
                    >
                        <Text style={styles.backButtonText}>← Volver</Text>
                    </TouchableOpacity>
                    <View style={styles.titleRow}>
                        <Text style={styles.headerTitle}>Camada #{camada?.id}</Text>
                        <View style={[styles.badge, { backgroundColor: getEstadoColor(camada?.datosGenerales?.estado) }]}>
                            <Text style={styles.badgeText}>{getEstadoText(camada?.datosGenerales?.estado)}</Text>
                        </View>
                    </View>
                </View>


                {/* Información General */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Información General</Text>


                    <View style={styles.card}>
                        <View style={styles.infoGrid}>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Fecha inicio</Text>
                                <Text style={styles.infoValue}>{formatDate(camada?.datosGenerales?.fechaInicio)}</Text>
                            </View>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Días de vida</Text>
                                <Text style={styles.infoValue}>{dias} días</Text>
                            </View>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Pollos iniciales</Text>
                                <Text style={styles.infoValue}>{camada?.datosGenerales?.cantidadInicial || 0}</Text>
                            </View>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Pollos actuales</Text>
                                <Text style={styles.infoValue}>{cantidadActual}</Text>
                            </View>
                        </View>
                        {camada?.datosGenerales?.observaciones && (
                            <View style={styles.observacionesContainer}>
                                <Text style={styles.infoLabel}>Observaciones</Text>
                                <Text style={styles.observacionesText}>
                                    {camada?.datosGenerales?.observaciones}
                                </Text>
                            </View>
                        )}
                    </View>
                    {/* Estadísticas de la camada */}
                    <EstadisticasCamada camadaId={camadaId} />
                </View>

                {/* Acciones Rápidas */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Registros</Text>
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity
                            style={[styles.actionCard, styles.actionCardPrimary]}
                            onPress={() => navigation?.navigate('RegistroMuertes', { camadaId })}
                        >
                            <Text style={styles.actionIcon}>☠️</Text>
                            <Text style={[styles.actionText, styles.actionTextPrimary]}>Muertes</Text>
                            <Text style={styles.actionCount}>
                                {camada?.muertes?.length || 0} registros
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, styles.actionCardSecondary]}
                            onPress={() => navigation?.navigate('RegistroGastos', { camadaId })}
                        >
                            <Text style={styles.actionIcon}>🌾</Text>
                            <Text style={[styles.actionText, styles.actionTextSecondary]}>Alimentación</Text>
                            <Text style={styles.actionCount}>
                                {totalAlimentacion} kg
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, styles.actionCardPrimary]}
                            onPress={() => navigation?.navigate('RegistroDesparasitacion', { camadaId })}
                        >
                            <Text style={styles.actionIcon}>💊</Text>
                            <Text style={[styles.actionText, styles.actionTextPrimary]}>Desparasitación</Text>
                            <Text style={styles.actionCount}>
                                {camada?.desparasitacion?.length || 0} registros
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, styles.actionCardSecondary]}
                            onPress={() => navigation?.navigate('RegistroGastos', { camadaId })}
                        >
                            <Text style={styles.actionIcon}>💰</Text>
                            <Text style={[styles.actionText, styles.actionTextSecondary]}>Gastos</Text>
                            <Text style={styles.actionCount}>
                                {camada?.gastos?.length || 0} registros
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, styles.actionCardPrimary]}
                            onPress={() => navigation?.navigate('RegistroVenta', { camadaId })}
                        >
                            <Text style={styles.actionIcon}>💵</Text>
                            <Text style={[styles.actionText, styles.actionTextPrimary]}>Ventas</Text>
                            <Text style={styles.actionCount}>
                                {camada?.ventas?.length || 0} registros
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionCard, styles.actionCardAccent]}
                            onPress={() => navigation?.navigate('ReporteFinanciero', { camadaId })}
                        >
                            <Text style={styles.actionIcon}>📊</Text>
                            <Text style={[styles.actionText, styles.actionTextAccent]}>Reporte</Text>
                            <Text style={styles.actionCount}>
                                Ver análisis
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Acciones de Capa */}
                {camada?.datosGenerales?.estado === 'activa' && (
                    <View style={styles.section}>
                        <TouchableOpacity
                            style={styles.finalizarButton}
                            onPress={handleFinalizar}
                        >
                            <Text style={styles.finalizarButtonText}>Finalizar Camada</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        ...GlobalStyle.container,
    },
    scrollContent: {
        padding: spacing.md,
        paddingBottom: spacing.xxl,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        ...typography.body,
        color: colors.textSecondary,
    },
    header: {
        marginBottom: spacing.lg,
    },
    backButton: {
        marginBottom: spacing.md,
    },
    backButtonText: {
        ...typography.body,
        color: colors.primary,
        fontWeight: '600',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        ...typography.h2,
    },
    badge: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.round,
    },
    badgeText: {
        ...typography.label,
        color: colors.textOnPrimary,
    },
    section: {
        marginBottom: spacing.lg,
    },
    sectionTitle: {
        ...typography.h4,
        marginBottom: spacing.md,
    },
    card: {
        ...GlobalStyle.card,
    },
    infoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    infoItem: {
        width: '50%',
        paddingVertical: spacing.sm,
    },
    infoLabel: {
        ...typography.caption,
        marginBottom: spacing.xs,
    },
    infoValue: {
        ...typography.body,
        fontWeight: '600',
    },
    observacionesContainer: {
        marginTop: spacing.md,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.divider,
    },
    observacionesText: {
        ...typography.bodySmall,
        marginTop: spacing.xs,
    },
    actionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    actionCard: {
        width: '47%',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        ...shadow.sm,
    },
    actionCardPrimary: {
        borderLeftWidth: 4,
        borderLeftColor: colors.primary,
    },
    actionCardSecondary: {
        borderLeftWidth: 4,
        borderLeftColor: colors.secondary,
    },
    actionCardAccent: {
        borderLeftWidth: 4,
        borderLeftColor: colors.info,
    },
    actionIcon: {
        fontSize: 24,
        marginBottom: spacing.sm,
    },
    actionText: {
        ...typography.label,
        marginBottom: spacing.xs,
    },
    actionTextPrimary: {
        color: colors.primary,
    },
    actionTextSecondary: {
        color: colors.secondary,
    },
    actionTextAccent: {
        color: colors.info,
    },
    actionCount: {
        ...typography.caption,
    },
    finalizarButton: {
        backgroundColor: colors.error,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        alignItems: 'center',
        ...shadow.sm,
    },
    finalizarButtonText: {
        ...typography.button,
        color: colors.textOnPrimary,
    },
});

export default DetalleCamadaScreen;
