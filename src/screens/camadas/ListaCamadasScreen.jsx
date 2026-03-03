/**
 * ============================================
 * SCREEN DE LISTA DE CAMADAS
 * ============================================
 * Muestra todas las camadas con su estado,
 * permite crear, editar y ver detalles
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
import { colors } from '../../styles/colors';
import { spacing } from '../../styles/spacing';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { camadaService } from '../../services/firebase';

const ListaCamadasScreen = ({ navigation }) => {
    const [camadas, setCamadas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadCamadas = useCallback(async () => {
        try {
            const data = await camadaService.obtenerTodasCamadas();
            setCamadas(data);
        } catch (error) {
            console.error('Error loading camadas:', error);
            Alert.alert('Error', 'No se pudieron cargar las camadas');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Cargar camadas al montar el componente
    useEffect(() => {
        loadCamadas();
    }, [loadCamadas]);

    // Recargar camadas al volver a la pantalla
    useFocusEffect(
        useCallback(() => {
            loadCamadas();
        }, [loadCamadas])
    );

    const onRefresh = () => {
        setRefreshing(true);
        loadCamadas();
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

    const renderItem = ({ item }) => {
        const dias = getDiasActiva(item.datosGenerales?.fechaInicio);

        return (
            <TouchableOpacity
                style={GlobalStyle.cardElevated}
                onPress={() => navigation?.navigate('DetalleCamada', { camadaId: item.id })}
                activeOpacity={0.7}
            >
                <View style={GlobalStyle.rowBetween}>
                    <View style={GlobalStyle.cardTitleContainer}>
                        <Text style={GlobalStyle.cardTitle}>Camada #{item.id.slice(0, 8)}</Text>
                        <View style={[GlobalStyle.badgeActivo, { backgroundColor: getEstadoColor(item.datosGenerales?.estado) }]}>
                            <Text style={GlobalStyle.badgeText}>{getEstadoText(item.datosGenerales?.estado)}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={GlobalStyle.editButton}
                        onPress={() => navigation?.navigate('EditarCamada', { camadaId: item.id })}
                    >
                        <Text style={GlobalStyle.editButtonText}>Editar</Text>
                    </TouchableOpacity>
                </View>

                <View style={[GlobalStyle.cardBody, { marginTop: spacing.md }]}>
                    <View style={GlobalStyle.infoRow}>
                        <Text style={GlobalStyle.infoLabel}>Fecha inicio:</Text>
                        <Text style={GlobalStyle.infoValue}>{formatDate(item.datosGenerales?.fechaInicio)}</Text>
                    </View>

                    <View style={GlobalStyle.infoRow}>
                        <Text style={GlobalStyle.infoLabel}>Pollos iniciales:</Text>
                        <Text style={GlobalStyle.infoValue}>{item.datosGenerales?.cantidadInicial || 0}</Text>
                    </View>

                    <View style={GlobalStyle.infoRow}>
                        <Text style={GlobalStyle.infoLabel}>Días de vida:</Text>
                        <Text style={GlobalStyle.infoValue}>{dias} días</Text>
                    </View>

                    {item.datosGenerales?.observaciones && (
                        <View style={GlobalStyle.observacionesContainer}>
                            <Text style={GlobalStyle.infoLabel}>Observaciones:</Text>
                            <Text style={GlobalStyle.observacionesText} numberOfLines={2}>
                                {item.datosGenerales.observaciones}
                            </Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    const renderEmptyList = () => (
        <View style={GlobalStyle.emptyContainer}>
            <Text style={GlobalStyle.emptyIcon}>🐔</Text>
            <Text style={GlobalStyle.emptyTitle}>No hay camadas</Text>
            <Text style={GlobalStyle.emptySubtitle}>
                Crea tu primera camada para comenzar a registrar
            </Text>
        </View>
    );

    const renderHeader = () => (
        <View style={GlobalStyle.headerContainer}>
            <Text style={GlobalStyle.headerTitle}>Mis Camadas</Text>
            <Text style={GlobalStyle.headerSubtitle}>
                {camadas.length} {camadas.length === 1 ? 'camada registrada' : 'camadas registradas'}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={GlobalStyle.container}>
            <FlatList
                data={camadas}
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
                onPress={() => navigation?.navigate('CrearCamada')}
                activeOpacity={0.8}
            >
                <Text style={GlobalStyle.fabText}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ListaCamadasScreen;
