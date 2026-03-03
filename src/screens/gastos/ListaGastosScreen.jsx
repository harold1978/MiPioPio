/**
 * ============================================
 * SCREEN DE LISTA DE GASTOS
 * ============================================
 * Muestra todos los gastos registrados de una camada
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    Alert,
    RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing } from '../../styles/index';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { gastoService } from '../../services/firebase';

const CATEGORIAS = {
    operativo: { label: 'Operativo', icon: '🔧', color: '#9E9E9E' },
    produccion: { label: 'Producción', icon: '🏭', color: '#795548' },
    alimentacion: { label: 'Alimentación', icon: '🌾', color: '#FF9800' },
    veterinario: { label: 'Veterinario', icon: '💊', color: '#F44336' },
    otro: { label: 'Otro', icon: '📦', color: '#607D8B' },
};

const ListaGastosScreen = ({ navigation, route }) => {
    const camadaId = route?.params?.camadaId;
    const [gastos, setGastos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadGastos = useCallback(async () => {
        if (!camadaId) return;
        try {
            const data = await gastoService.obtenerPorCamada(camadaId);
            setGastos(data);
        } catch (error) {
            console.error('Error loading gastos:', error);
            Alert.alert('Error', 'No se pudieron cargar los gastos');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [camadaId]);

    useEffect(() => {
        loadGastos();
    }, [loadGastos]);

    useFocusEffect(
        useCallback(() => {
            if (camadaId) {
                loadGastos();
            }
        }, [loadGastos, camadaId])
    );

    const onRefresh = () => {
        setRefreshing(true);
        loadGastos();
    };

    const formatDate = (date) => {
        if (!date) return '-';
        // Manejar Timestamp de Firestore o Date de JavaScript
        const dateObj = date.toDate ? date.toDate() : new Date(date);
        if (isNaN(dateObj.getTime())) return '-';
        return dateObj.toLocaleDateString('es-CR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const formatCurrency = (amount) => {
        return `₡${(amount || 0).toLocaleString('es-CR')}`;
    };

    const getTotalGastos = () => {
        return gastos.reduce((sum, g) => sum + (g.cantidad || 0), 0);
    };

    const getGastosPorCategoria = () => {
        const porCategoria = {};
        gastos.forEach((g) => {
            const cat = g.categoria || 'otro';
            if (!porCategoria[cat]) {
                porCategoria[cat] = 0;
            }
            porCategoria[cat] += g.cantidad || 0;
        });
        return porCategoria;
    };

    const renderItem = ({ item }) => {
        const categoriaInfo = CATEGORIAS[item.categoria] || CATEGORIAS.otro;
        return (
            <TouchableOpacity
                style={GlobalStyle.card}
                onPress={() => navigation?.navigate('DetalleGasto', { gastoId: item.id, camadaId })}
                activeOpacity={0.7}
            >
                <View style={GlobalStyle.rowBetween}>
                    <View style={GlobalStyle.row}>
                        <Text style={{ fontSize: 24, marginRight: spacing.sm }}>
                            {categoriaInfo.icon}
                        </Text>
                        <View>
                            <Text style={GlobalStyle.subtitle}>{categoriaInfo.label}</Text>
                            <Text style={GlobalStyle.textSecondary} numberOfLines={1}>
                                {item.descripcion}
                            </Text>
                        </View>
                    </View>
                    <View style={GlobalStyle.row}>
                        <Text style={[GlobalStyle.textHighlight, { marginRight: spacing.md }]}>
                            {formatCurrency(item.cantidad)}
                        </Text>
                        <TouchableOpacity
                            style={GlobalStyle.editButton}
                            onPress={() => navigation?.navigate('EditarGasto', { gastoId: item.id, camadaId })}
                        >
                            <Text style={GlobalStyle.editButtonText}>Editar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    const renderEmptyList = () => (
        <View style={GlobalStyle.emptyContainer}>
            <Text style={GlobalStyle.emptyIcon}>💰</Text>
            <Text style={GlobalStyle.emptyTitle}>No hay gastos registrados</Text>
            <Text style={GlobalStyle.emptySubtitle}>
                Registra los gastos de la camada para llevar un control
            </Text>
        </View>
    );

    const renderHeader = () => {
        const porCategoria = getGastosPorCategoria();
        return (
            <View style={GlobalStyle.headerContainer}>
                <View style={GlobalStyle.rowBetween}>
                    <View>
                        <Text style={GlobalStyle.headerTitle}>Gastos</Text>
                        <Text style={GlobalStyle.headerSubtitle}>
                            Camada #{camadaId?.slice(0, 8)}
                        </Text>
                    </View>
                    <View style={GlobalStyle.statCard}>
                        <Text style={GlobalStyle.textHighlight}>{formatCurrency(getTotalGastos())}</Text>
                        <Text style={GlobalStyle.textSecondary}>Total</Text>
                    </View>
                </View>

                {/* Resumen por categoría */}
                {Object.keys(porCategoria).length > 0 && (
                    <View style={[GlobalStyle.cardElevated, { marginTop: spacing.md }]}>
                        <Text style={GlobalStyle.sectionTitle}>Por Categoría</Text>
                        {Object.entries(porCategoria).map(([cat, total]) => {
                            const info = CATEGORIAS[cat] || CATEGORIAS.otro;
                            return (
                                <View key={cat} style={[GlobalStyle.rowBetween, { marginBottom: spacing.sm }]}>
                                    <View style={GlobalStyle.row}>
                                        <Text style={{ marginRight: spacing.sm }}>{info.icon}</Text>
                                        <Text style={GlobalStyle.textSecondary}>{info.label}</Text>
                                    </View>
                                    <Text style={GlobalStyle.infoValue}>{formatCurrency(total)}</Text>
                                </View>
                            );
                        })}
                    </View>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView style={GlobalStyle.container}>
            <FlatList
                data={gastos}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={GlobalStyle.listContent}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={!loading ? renderEmptyList : null}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[colors.primary]}
                        tintColor={colors.primary}
                    />
                }
            />

            <TouchableOpacity
                style={GlobalStyle.fab}
                onPress={() => navigation?.navigate('CrearGasto', { camadaId })}
                activeOpacity={0.8}
            >
                <Text style={GlobalStyle.fabText}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ListaGastosScreen;
