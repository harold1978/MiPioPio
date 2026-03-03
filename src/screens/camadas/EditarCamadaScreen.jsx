/**
 * ============================================
 * SCREEN DE EDITAR CAMADA
 * ============================================
 * Formulario para editar una camada existente
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Switch,
} from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius, shadow } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { camadaService } from '../../services/firebase';

// Datos de ejemplo (eliminados - ahora usa Firestore)

const EditarCamadaScreen = ({ navigation, route }) => {
    const camadaId = route?.params?.camadaId || '1';
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(true);
    const [formData, setFormData] = useState({
        fechaInicio: new Date(),
        cantidadInicial: 0,
        observaciones: '',
    });
    const [estado, setEstado] = useState('activa');
    const [pesoPromedioFinal, setPesoPromedioFinal] = useState('');
    const [fechaFinalizacion, setFechaFinalizacion] = useState(null);

    useEffect(() => {
        loadCamada();
    }, [camadaId]);

    const loadCamada = async () => {
        try {
            setLoadingData(true);
            // Cargar camada desde Firestore
            const camadaData = await camadaService.obtenerCamada(camadaId);
            if (camadaData && camadaData.datosGenerales) {
                setFormData({
                    fechaInicio: camadaData.datosGenerales.fechaInicio?.toDate() || new Date(),
                    cantidadInicial: camadaData.datosGenerales.cantidadInicial || 0,
                    observaciones: camadaData.datosGenerales.observaciones || '',
                });
                setEstado(camadaData.datosGenerales.estado || 'activa');
                setPesoPromedioFinal(camadaData.datosGenerales.pesoPromedioFinal?.toString() || '');
                setFechaFinalizacion(camadaData.datosGenerales.fechaFinalizacion || null);
            }
            setLoadingData(false);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar los datos de la camada');
            setLoadingData(false);
        }
    };

    const handleCantidadChange = (text) => {
        const numValue = parseInt(text, 10);
        if (!isNaN(numValue) || text === '') {
            setFormData({ ...formData, cantidadInicial: numValue });
        }
    };

    const handleObservacionesChange = (text) => {
        setFormData({ ...formData, observaciones: text });
    };

    const handlePesoChange = (text) => {
        const numValue = parseFloat(text);
        if (!isNaN(numValue) || text === '') {
            setPesoPromedioFinal(text);
        }
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('es-CR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const handleSubmit = async () => {
        // Validaciones
        if (formData.cantidadInicial <= 0) {
            Alert.alert('Error', 'La cantidad inicial debe ser mayor a 0');
            return;
        }

        if (estado === 'finalizada' && !pesoPromedioFinal) {
            Alert.alert('Error', 'El peso promedio final es requerido para camadas finalizadas');
            return;
        }

        setLoading(true);
        try {
            // Actualizar camada en Firestore
            await camadaService.actualizarCamada(camadaId, {
                datosGenerales: {
                    ...formData,
                    estado,
                    pesoPromedioFinal: pesoPromedioFinal ? parseFloat(pesoPromedioFinal) : null,
                    fechaFinalizacion: estado === 'finalizada' ? new Date() : null,
                },
            });

            Alert.alert(
                'Éxito',
                'La camada ha sido actualizada correctamente',
                [
                    {
                        text: 'Aceptar',
                        onPress: () => navigation?.goBack(),
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'No se pudo actualizar la camada. Intente de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    if (loadingData) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Cargando...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => navigation?.goBack()}
                        >
                            <Text style={styles.backButtonText}>← Volver</Text>
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Editar Camada</Text>
                        <Text style={styles.headerSubtitle}>
                            Modifica los datos de la camada
                        </Text>
                    </View>

                    {/* Formulario */}
                    <View style={styles.form}>
                        {/* Fecha de Inicio (solo lectura) */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Fecha de Inicio</Text>
                            <View style={styles.dateInput}>
                                <Text style={styles.dateText}>{formatDate(formData.fechaInicio)}</Text>
                            </View>
                            <Text style={styles.helperText}>
                                La fecha no puede ser modificada
                            </Text>
                        </View>

                        {/* Cantidad Inicial */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Cantidad de Pollos</Text>
                            <TextInput
                                style={styles.input}
                                value={formData.cantidadInicial.toString()}
                                onChangeText={handleCantidadChange}
                                placeholder="Ej: 500"
                                placeholderTextColor={colors.textDisabled}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Estado */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Estado</Text>
                            <View style={styles.switchContainer}>
                                <Text style={styles.switchLabel}>
                                    {estado === 'activa' ? 'Activa' : 'Finalizada'}
                                </Text>
                                <Switch
                                    value={estado === 'activa'}
                                    onValueChange={(value) => {
                                        setEstado(value ? 'activa' : 'finalizada');
                                        if (!value) {
                                            setFechaFinalizacion(new Date());
                                        } else {
                                            setFechaFinalizacion(null);
                                            setPesoPromedioFinal('');
                                        }
                                    }}
                                    trackColor={{ false: colors.error, true: colors.success }}
                                    thumbColor={colors.surface}
                                />
                            </View>
                        </View>

                        {/* Campos para camada finalizada */}
                        {estado === 'finalizada' && (
                            <>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Fecha de Finalización</Text>
                                    <View style={styles.dateInput}>
                                        <Text style={styles.dateText}>
                                            {fechaFinalizacion ? formatDate(fechaFinalizacion) : formatDate(new Date())}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Peso Promedio Final (kg)</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={pesoPromedioFinal}
                                        onChangeText={handlePesoChange}
                                        placeholder="Ej: 2.5"
                                        placeholderTextColor={colors.textDisabled}
                                        keyboardType="decimal-pad"
                                    />
                                </View>
                            </>
                        )}

                        {/* Observaciones */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Observaciones (Opcional)</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={formData.observaciones}
                                onChangeText={handleObservacionesChange}
                                placeholder="Agrega cualquier observación relevante..."
                                placeholderTextColor={colors.textDisabled}
                                multiline
                                numberOfLines={4}
                                textAlignVertical="top"
                            />
                        </View>
                    </View>

                    {/* Botones de Acción */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => navigation?.goBack()}
                        >
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
                            onPress={handleSubmit}
                            disabled={loading}
                        >
                            <Text style={styles.submitButtonText}>
                                {loading ? 'Guardando...' : 'Guardar Cambios'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        ...GlobalStyle.container,
    },
    keyboardView: {
        flex: 1,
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
    headerTitle: {
        ...typography.h2,
        marginBottom: spacing.xs,
    },
    headerSubtitle: {
        ...typography.body,
        color: colors.textSecondary,
    },
    form: {
        ...GlobalStyle.cardElevated,
    },
    inputGroup: {
        marginBottom: spacing.lg,
    },
    label: {
        ...typography.label,
        marginBottom: spacing.sm,
    },
    input: {
        ...GlobalStyle.input,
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
        ...typography.body,
    },
    helperText: {
        ...typography.caption,
        marginTop: spacing.xs,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: borderRadius.md,
        padding: spacing.md,
    },
    switchLabel: {
        ...typography.body,
        fontWeight: '500',
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: spacing.md,
        marginTop: spacing.xl,
    },
    cancelButton: {
        ...GlobalStyle.buttonSecondary,
        flex: 1,
    },
    cancelButtonText: {
        ...typography.button,
        color: colors.textSecondary,
    },
    submitButton: {
        ...GlobalStyle.buttonPrimary,
        flex: 2,
    },
    submitButtonDisabled: {
        backgroundColor: colors.textDisabled,
    },
    submitButtonText: {
        ...typography.button,
        color: colors.textOnPrimary,
    },
});

export default EditarCamadaScreen;
