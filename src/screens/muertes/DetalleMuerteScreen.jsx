/**
 * ============================================
 * SCREEN DE DETALLE DE MUERTE
 * ============================================
 * Muestra información detallada de una muerte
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
import { muerteService } from '../../services/firebase';

// Datos de ejemplo (eliminados - ahora usa Firestore)

const DetalleMuerteScreen = ({ navigation, route }) => {
    const { muerteId, camadaId } = route?.params || {};
    const [muerte, setMuerte] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadMuerte();
    }, [muerteId]);

    const loadMuerte = async () => {
        try {
            setLoading(true);
            // Cargar muerte desde Firestore
            const muerteData = await muerteService.obtenerMuerte(camadaId, muerteId);
            if (muerteData) {
                setMuerte(muerteData);
            }
            setLoading(false);
            setRefreshing(false);
        } catch (error) {
            Alert.alert('Error', 'No se pudo cargar la muerte');
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadMuerte();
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

    const handleDelete = async () => {
        Alert.alert(
            'Confirmar eliminación',
            '¿Está seguro de eliminar este registro de muerte?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            // Eliminar de Firestore
                            await muerteService.eliminarMuerte(camadaId, muerteId);
                            Alert.alert('Éxito', 'Registro eliminado correctamente');
                            navigation?.goBack();
                        } catch (error) {
                            Alert.alert('Error', 'No se pudo eliminar el registro');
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

    if (!muerte) {
        return (
            <SafeAreaView style={GlobalStyle.container}>
                <View style={GlobalStyle.loadingContainer}>
                    <Text style={GlobalStyle.textError}>No se encontró el registro</Text>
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
                    <Text style={GlobalStyle.title}>Detalle de Muerte</Text>
                </View>

                {/* Información Principal */}
                <View style={GlobalStyle.cardElevated}>
                    <Text style={GlobalStyle.sectionTitle}>Información Principal</Text>

                    <View style={GlobalStyle.infoGrid}>
                        <View style={GlobalStyle.infoItem}>
                            <Text style={GlobalStyle.textSecondary}>Fecha</Text>
                            <Text style={GlobalStyle.infoValue}>{formatDate(muerte?.fecha)}</Text>
                        </View>
                        <View style={GlobalStyle.infoItem}>
                            <Text style={GlobalStyle.textSecondary}>Cantidad</Text>
                            <Text style={[GlobalStyle.infoValue, { color: colors.error }]}>
                                {muerte?.cantidad} pollos
                            </Text>
                        </View>
                    </View>

                    <View style={GlobalStyle.sectionDivider} />

                    <View>
                        <Text style={GlobalStyle.textSecondary}>Motivo</Text>
                        <Text style={GlobalStyle.infoValue}>{muerte?.motivo}</Text>
                    </View>

                    {muerte?.observaciones && (
                        <>
                            <View style={GlobalStyle.sectionDivider} />
                            <View>
                                <Text style={GlobalStyle.textSecondary}>Observaciones</Text>
                                <Text style={GlobalStyle.bodyText}>{muerte?.observaciones}</Text>
                            </View>
                        </>
                    )}
                </View>

                {/* Acciones */}
                <View style={GlobalStyle.row}>
                    <TouchableOpacity
                        style={[GlobalStyle.buttonSecondary, { flex: 1, marginRight: spacing.sm }]}
                        onPress={() => navigation?.navigate('EditarMuerte', { muerteId: muerte?.id, camadaId })}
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

export default DetalleMuerteScreen;
