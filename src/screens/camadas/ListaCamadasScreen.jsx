/**
 * ============================================
 * SCREEN DE LISTA DE CAMADAS
 * ============================================
 * Muestra todas las camadas con su estado,
 * permite crear, editar y ver detalles
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Alert,
    RefreshControl,
} from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius, shadow } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { GlobalStyle } from '../../styles/GlobalStyle';

// Simulación de datos (reemplazar con Firestore)
const mockCamadas = [
    {
        id: '1',
        datosGenerales: {
            fechaInicio: new Date('2024-01-15'),
            cantidadInicial: 500,
            estado: 'activa',
            observaciones: 'Primera camada del año',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: '2',
        datosGenerales: {
            fechaInicio: new Date('2023-11-01'),
            cantidadInicial: 450,
            estado: 'finalizada',
            observaciones: 'Buen rendimiento',
            fechaFinalizacion: new Date('2024-01-10'),
            pesoPromedioFinal: 2.5,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

const ListaCamadasScreen = ({ navigation }) => {
    const [camadas, setCamadas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadCamadas();
    }, []);

    const loadCamadas = async () => {
        try {
            setLoading(true);
            // Simular carga de datos
            setTimeout(() => {
                setCamadas(mockCamadas);
                setLoading(false);
                setRefreshing(false);
            }, 500);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar las camadas');
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadCamadas();
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('es-CR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const getDiasActiva = (fechaInicio) => {
        const hoy = new Date();
        const diffTime = Math.abs(hoy.getTime() - fechaInicio.getTime());
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const getEstadoColor = (estado) => {
        return estado === 'activa' ? colors.camadaActiva : colors.camadaFinalizada;
    };

    const getEstadoText = (estado) => {
        return estado === 'activa' ? 'Activa' : 'Finalizada';
    };

    const renderItem = ({ item }) => {
        const dias = getDiasActiva(item.datosGenerales.fechaInicio);

        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => navigation?.navigate('DetalleCamada', { camadaId: item.id })}
                activeOpacity={0.7}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.cardTitleContainer}>
                        <Text style={styles.cardTitle}>Camada #{item.id}</Text>
                        <View style={[styles.badge, { backgroundColor: getEstadoColor(item.datosGenerales.estado) }]}>
                            <Text style={styles.badgeText}>{getEstadoText(item.datosGenerales.estado)}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => navigation?.navigate('EditarCamada', { camadaId: item.id })}
                    >
                        <Text style={styles.editButtonText}>Editar</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.cardBody}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Fecha inicio:</Text>
                        <Text style={styles.infoValue}>{formatDate(item.datosGenerales.fechaInicio)}</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Pollos iniciales:</Text>
                        <Text style={styles.infoValue}>{item.datosGenerales.cantidadInicial}</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Días de vida:</Text>
                        <Text style={styles.infoValue}>{dias} días</Text>
                    </View>

                    {item.datosGenerales.observaciones && (
                        <View style={styles.observacionesContainer}>
                            <Text style={styles.infoLabel}>Observaciones:</Text>
                            <Text style={styles.observacionesText} numberOfLines={2}>
                                {item.datosGenerales.observaciones}
                            </Text>
                        </View>
                    )}

                    {item.datosGenerales.estado === 'finalizada' && (
                        <View style={styles.finalizadaContainer}>
                            <Text style={styles.finalizadaText}>
                                Peso promedio final: {item.datosGenerales.pesoPromedioFinal} kg
                            </Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    const renderEmptyList = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🐔</Text>
            <Text style={styles.emptyTitle}>No hay camadas</Text>
            <Text style={styles.emptySubtitle}>
                Crea tu primera camada para comenzar a registrar
            </Text>
        </View>
    );

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Mis Camadas</Text>
            <Text style={styles.headerSubtitle}>
                {camadas.length} {camadas.length === 1 ? 'camada registrada' : 'camadas registradas'}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            <FlatList
                data={camadas}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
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
                style={styles.fab}
                onPress={() => navigation?.navigate('CrearCamada')}
                activeOpacity={0.8}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        ...GlobalStyle.container,
    },
    listContent: {
        padding: spacing.md,
        paddingBottom: 100,
    },
    headerContainer: {
        marginBottom: spacing.lg,
    },
    headerTitle: {
        ...typography.h1,
        color: colors.textPrimary,
    },
    headerSubtitle: {
        ...typography.bodySmall,
        marginTop: spacing.xs,
    },
    card: {
        ...GlobalStyle.cardElevated,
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
        ...typography.h4,
    },
    badge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.round,
    },
    badgeText: {
        ...typography.caption,
        color: colors.textOnPrimary,
        fontWeight: '600',
    },
    editButton: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        backgroundColor: colors.surfaceVariant,
        borderRadius: borderRadius.md,
    },
    editButtonText: {
        ...typography.label,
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
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
    infoValue: {
        ...typography.body,
        fontWeight: '500',
    },
    observacionesContainer: {
        marginTop: spacing.sm,
        paddingTop: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.divider,
    },
    observacionesText: {
        ...typography.bodySmall,
        marginTop: spacing.xs,
    },
    finalizadaContainer: {
        marginTop: spacing.sm,
        padding: spacing.sm,
        backgroundColor: colors.surfaceVariant,
        borderRadius: borderRadius.md,
    },
    finalizadaText: {
        ...typography.bodySmall,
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
        ...typography.h3,
        marginBottom: spacing.sm,
    },
    emptySubtitle: {
        ...typography.body,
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
        ...shadow.lg,
    },
    fabText: {
        fontSize: 32,
        color: colors.textOnPrimary,
        lineHeight: 36,
    },
});

export default ListaCamadasScreen;
