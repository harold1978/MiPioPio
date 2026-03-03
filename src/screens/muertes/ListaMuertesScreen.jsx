/**
 * ============================================
 * SCREEN DE LISTA DE MUERTES
 * ============================================
 * Muestra todas las muertes registradas de una camada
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
import { muerteService } from '../../services/firebase';

const ListaMuertesScreen = ({ navigation, route }) => {
    const camadaId = route?.params?.camadaId;
    const [muertes, setMuertes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadMuertes = useCallback(async () => {
        if (!camadaId) return;
        try {
            const data = await muerteService.obtenerMuertesPorCamada(camadaId);
            setMuertes(data);
        } catch (error) {
            console.error('Error loading muertes:', error);
            Alert.alert('Error', 'No se pudieron cargar las muertes');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [camadaId]);

    useEffect(() => {
        loadMuertes();
    }, [loadMuertes]);

    useFocusEffect(
        useCallback(() => {
            if (camadaId) {
                loadMuertes();
            }
        }, [loadMuertes, camadaId])
    );

    const onRefresh = () => {
        setRefreshing(true);
        loadMuertes();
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

    const getTotalMuertes = () => {
        return muertes.reduce((sum, m) => sum + (m.cantidad || 0), 0);
    };

    const renderItem = ({ item }) => {
        return (
            <TouchableOpacity
                style={GlobalStyle.card}
                onPress={() => navigation?.navigate('DetalleMuerte', { muerteId: item.id, camadaId })}
                activeOpacity={0.7}
            >
                <View style={GlobalStyle.rowBetween}>
                    <View>
                        <Text style={GlobalStyle.subtitle}>{formatDate(item.fecha)}</Text>
                        <Text style={GlobalStyle.textSecondary}>Motivo: {item.motivo}</Text>
                    </View>
                    <View style={GlobalStyle.row}>
                        <Text style={[GlobalStyle.textHighlight, { marginRight: spacing.md }]}>
                            {item.cantidad}
                        </Text>
                        <TouchableOpacity
                            style={GlobalStyle.editButton}
                            onPress={() => navigation?.navigate('EditarMuerte', { muerteId: item.id, camadaId })}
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
            <Text style={GlobalStyle.emptyIcon}>💀</Text>
            <Text style={GlobalStyle.emptyTitle}>No hay muertes registradas</Text>
            <Text style={GlobalStyle.emptySubtitle}>
                Registra las muertes de pollos para llevar un control
            </Text>
        </View>
    );

    const renderHeader = () => (
        <View style={GlobalStyle.headerContainer}>
            <View style={GlobalStyle.rowBetween}>
                <View>
                    <Text style={GlobalStyle.headerTitle}>Muertes</Text>
                    <Text style={GlobalStyle.headerSubtitle}>
                        Camada #{camadaId?.slice(0, 8)}
                    </Text>
                </View>
                <View style={GlobalStyle.statCard}>
                    <Text style={GlobalStyle.textHighlight}>{getTotalMuertes()}</Text>
                    <Text style={GlobalStyle.textSecondary}>Total pollos</Text>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={GlobalStyle.container}>
            <FlatList
                data={muertes}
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
                onPress={() => navigation?.navigate('CrearMuerte', { camadaId })}
                activeOpacity={0.8}
            >
                <Text style={GlobalStyle.fabText}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ListaMuertesScreen;
