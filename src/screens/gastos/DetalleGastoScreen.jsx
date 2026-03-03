/**
 * ============================================
 * SCREEN DE DETALLE DE GASTO
 * ============================================
 * Muestra información detallada de un gasto
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Alert,
    RefreshControl,
} from 'react-native';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { colors, spacing } from '../../styles/index';
import { gastoService } from '../../services/firebase';

// Datos de ejemplo (eliminados - ahora usa Firestore)

const CATEGORIAS = {
    operativo: { label: 'Operativo', icon: '🔧', color: '#9E9E9E' },
    produccion: { label: 'Producción', icon: '🏭', color: '#795548' },
    alimentacion: { label: 'Alimentación', icon: '🌾', color: '#FF9800' },
    veterinario: { label: 'Veterinario', icon: '💊', color: '#F44336' },
    otro: { label: 'Otro', icon: '📦', color: '#607D8B' },
};

const DetalleGastoScreen = ({ navigation, route }) => {
    const { gastoId, camadaId } = route?.params || {};
    const [gasto, setGasto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadGasto();
    }, [gastoId]);

    const loadGasto = async () => {
        try {
            setLoading(true);
            // Cargar gasto desde Firestore
            const gastoData = await gastoService.obtenerGasto(camadaId, gastoId);
            if (gastoData) {
                setGasto(gastoData);
            }
            setLoading(false);
            setRefreshing(false);
        } catch (error) {
            Alert.alert('Error', 'No se pudo cargar el gasto');
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadGasto();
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

    const formatCurrency = (amount) => {
        if (!amount) return '₡0';
        return `₡${amount.toLocaleString('es-CR')}`;
    };

    const handleDelete = async () => {
        Alert.alert(
            'Confirmar eliminación',
            '¿Está seguro de eliminar este gasto?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            // Eliminar de Firestore
                            await gastoService.eliminar(camadaId, gastoId);
                            Alert.alert('Éxito', 'Gasto eliminado correctamente');
                            navigation?.goBack();
                        } catch (error) {
                            Alert.alert('Error', 'No se pudo eliminar el gasto');
                        }
                    },
                },
            ]
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={GlobalStyle.container}>
                <View style={GlobalStyle.loadingContainer}>
                    <Text style={GlobalStyle.loadingText}>Cargando...</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (!gasto) {
        return (
            <SafeAreaView style={GlobalStyle.container}>
                <View style={GlobalStyle.loadingContainer}>
                    <Text style={GlobalStyle.textError}>No se encontró el gasto</Text>
                    <TouchableOpacity
                        style={[GlobalStyle.buttonPrimary, { marginTop: spacing.md }]}
                        onPress={() => navigation?.goBack()}
                    >
                        <Text style={GlobalStyle.buttonPrimaryText}>Volver</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const categoriaInfo = CATEGORIAS[gasto?.categoria] || CATEGORIAS.otro;

    return (
        <SafeAreaView style={GlobalStyle.container}>
            <ScrollView
                contentContainerStyle={GlobalStyle.scrollContent}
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
                <View style={GlobalStyle.headerContainer}>
                    <TouchableOpacity
                        style={GlobalStyle.backButton}
                        onPress={() => navigation?.goBack()}
                    >
                        <Text style={GlobalStyle.backButtonText}>← Volver</Text>
                    </TouchableOpacity>
                    <Text style={GlobalStyle.title}>Detalle de Gasto</Text>
                </View>

                {/* Información Principal */}
                <View style={GlobalStyle.cardElevated}>
                    <View style={GlobalStyle.row}>
                        <Text style={{ fontSize: 40, marginRight: spacing.md }}>
                            {categoriaInfo.icon}
                        </Text>
                        <View>
                            <Text style={[GlobalStyle.subtitle, { color: categoriaInfo.color }]}>
                                {categoriaInfo.label}
                            </Text>
                            <Text style={GlobalStyle.textSecondary}>Camada #{gasto?.camadaId}</Text>
                        </View>
                    </View>

                    <View style={GlobalStyle.sectionDivider} />

                    <View style={GlobalStyle.infoGrid}>
                        <View style={GlobalStyle.infoItem}>
                            <Text style={GlobalStyle.textSecondary}>Fecha</Text>
                            <Text style={GlobalStyle.infoValue}>{formatDate(gasto?.fecha)}</Text>
                        </View>
                        <View style={GlobalStyle.infoItem}>
                            <Text style={GlobalStyle.textSecondary}>Monto</Text>
                            <Text style={[GlobalStyle.infoValue, { color: colors.error }]}>
                                {formatCurrency(gasto?.cantidad)}
                            </Text>
                        </View>
                    </View>

                    <View style={GlobalStyle.sectionDivider} />

                    <View>
                        <Text style={GlobalStyle.textSecondary}>Descripción</Text>
                        <Text style={GlobalStyle.bodyText}>{gasto?.descripcion}</Text>
                    </View>
                </View>

                {/* Acciones */}
                <View style={GlobalStyle.row}>
                    <TouchableOpacity
                        style={[GlobalStyle.buttonSecondary, { flex: 1, marginRight: spacing.sm }]}
                        onPress={() => navigation?.navigate('EditarGasto', { gastoId: gasto?.id, camadaId })}
                    >
                        <Text style={GlobalStyle.buttonSecondaryText}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[GlobalStyle.buttonDanger, { flex: 1 }]}
                        onPress={handleDelete}
                    >
                        <Text style={GlobalStyle.buttonPrimaryText}>Eliminar</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default DetalleGastoScreen;
