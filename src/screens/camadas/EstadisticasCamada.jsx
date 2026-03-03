/**
 * ============================================
 * COMPONENTE DE ESTADÍSTICAS DE CAMADA
 * ============================================
 * Muestra 3 cards con estadísticas importantes:
 * - Total de gastos
 * - Total de pollos muertos
 * - Estimado de precio por kilogramo
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { colors, spacing } from '../../styles/index';
import { muerteService, gastoService, ventaService } from '../../services/firebase';

const EstadisticasCamada = ({ camadaId }) => {
    const [stats, setStats] = useState({
        totalGastos: 0,
        totalMuertos: 0,
        pollosActuales: 0,
        pesoTotal: 0,
        totalVentas: 0,
        precioEstimadoKg: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (camadaId) {
            loadStats();
        }
    }, [camadaId]);

    const loadStats = async () => {
        try {
            setLoading(true);

            // Cargar datos de Firebase
            const [muertes, gastos, ventas] = await Promise.all([
                muerteService.obtenerMuertesPorCamada(camadaId),
                gastoService.obtenerPorCamada(camadaId),
                ventaService.obtenerPorCamada(camadaId),
            ]);

            // Calcular estadísticas
            const totalGastos = gastos.reduce((sum, g) => sum + (g.cantidad || 0), 0);
            const totalMuertos = muertes.reduce((sum, m) => sum + (m.cantidad || 0), 0);
            const totalVentas = ventas.reduce(
                (sum, v) => sum + ((v.kilogramos || 0) * (v.precioPorKg || 0)),
                0
            );

            // Obtener datos de la camada para peso
            // const camada = await camadaService.obtenerPorId(camadaId);
            // Por ahora usamos valores por defecto
            const cantidadInicial = 500;
            const pesoPromedio = 2.5;

            const pollosActuales = cantidadInicial - totalMuertos;
            const pesoTotal = pollosActuales * pesoPromedio;

            // Calcular precio estimado por kg
            // (Ventas - Gastos) / Peso total
            const ganancia = totalVentas - totalGastos;
            const precioEstimadoKg = pesoTotal > 0 ? ganancia / pesoTotal : 0;

            setStats({
                totalGastos,
                totalMuertos,
                pollosActuales,
                pesoTotal,
                totalVentas,
                precioEstimadoKg,
            });
        } catch (error) {
            console.error('Error loading stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (amount) => {
        return `₡${(amount || 0).toLocaleString('es-CR')}`;
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <Text style={GlobalStyle.loadingText}>Cargando...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Card 1: Total de Gastos */}
            <View style={[GlobalStyle.cardElevated, styles.card]}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardIcon}>💰</Text>
                    <Text style={styles.cardTitle}>Total Gastos</Text>
                </View>
                <Text style={styles.cardValue}>{formatCurrency(stats.totalGastos)}</Text>
                <Text style={styles.cardSubtext}>
                    Inversión en la camada
                </Text>
            </View>

            {/* Card 2: Pollos Muertos */}
            <View style={[GlobalStyle.cardElevated, styles.card]}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardIcon}>💀</Text>
                    <Text style={styles.cardTitle}>Pollos Muertos</Text>
                </View>
                <Text style={[styles.cardValue, { color: colors.error }]}>
                    {stats.totalMuertos}
                </Text>
                <Text style={styles.cardSubtext}>
                    {stats.pollosActuales} pollos actuales
                </Text>
            </View>

            {/* Card 3: Precio Estimado por KG */}
            <View style={[GlobalStyle.cardElevated, styles.card]}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardIcon}>⚖️</Text>
                    <Text style={styles.cardTitle}>Precio x KG</Text>
                </View>
                <Text
                    style={[
                        styles.cardValue,
                        { color: stats.precioEstimadoKg >= 0 ? colors.success : colors.error },
                    ]}
                >
                    {formatCurrency(stats.precioEstimadoKg)}
                </Text>
                <Text style={styles.cardSubtext}>
                    {stats.precioEstimadoKg >= 0
                        ? `Ganancia: ${formatCurrency(stats.totalVentas - stats.totalGastos)}`
                        : 'Pérdida en la camada'}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        marginBottom: spacing.md,
    },
    card: {
        flex: 1,
        marginHorizontal: spacing.xs,
        padding: spacing.sm,
        alignItems: 'center',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    cardIcon: {
        fontSize: 16,
        marginRight: spacing.xs,
    },
    cardTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    cardValue: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.xs,
    },
    cardSubtext: {
        fontSize: 10,
        color: colors.textSecondary,
        textAlign: 'center',
    },
});

export default EstadisticasCamada;
