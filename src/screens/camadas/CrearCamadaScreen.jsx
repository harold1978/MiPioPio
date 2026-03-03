/**
 * ============================================
 * SCREEN DE CREAR CAMADA
 * ============================================
 * Formulario para crear una nueva camada
 */

import React, { useState } from 'react';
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
} from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { camadaService } from '../../services/firebase';

const CrearCamadaScreen = ({ navigation }) => {
    const [formData, setFormData] = useState({
        fechaInicio: new Date(),
        cantidadInicial: 0,
        observaciones: '',
    });
    const [loading, setLoading] = useState(false);

    const handleCantidadChange = (text) => {
        const numValue = parseInt(text, 10);
        if (!isNaN(numValue) || text === '') {
            setFormData({ ...formData, cantidadInicial: numValue });
        }
    };

    const handleObservacionesChange = (text) => {
        setFormData({ ...formData, observaciones: text });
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

        setLoading(true);
        try {
            await camadaService.crearCamada({
                fechaInicio: formData.fechaInicio,
                cantidadInicial: formData.cantidadInicial,
                observaciones: formData.observaciones,
            });

            Alert.alert(
                'Éxito',
                'La camada ha sido creada correctamente',
                [
                    {
                        text: 'Aceptar',
                        onPress: () => navigation?.goBack(),
                    },
                ]
            );
        } catch (error) {
            console.error('Error creating camada:', error);
            Alert.alert('Error', 'No se pudo crear la camada. Intente de nuevo.');
        } finally {
            setLoading(false);
        }
    };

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
                        <Text style={styles.headerTitle}>Nueva Camada</Text>
                        <Text style={styles.headerSubtitle}>
                            Ingresa los datos para crear una nueva camada
                        </Text>
                    </View>

                    {/* Formulario */}
                    <View style={styles.form}>
                        {/* Fecha de Inicio */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Fecha de Inicio</Text>
                            <View style={styles.dateInput}>
                                <Text style={styles.dateText}>{formatDate(formData.fechaInicio)}</Text>
                            </View>
                            <Text style={styles.helperText}>
                                La fecha no puede ser modificada después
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
                            <Text style={styles.helperText}>
                                Ingresa la cantidad de pollos comprados
                            </Text>
                        </View>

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
                                {loading ? 'Creando...' : 'Crear Camada'}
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
    },
    submitButtonDisabled: {
        backgroundColor: colors.textDisabled,
    },
    submitButtonText: {
        ...typography.button,
        color: colors.textOnPrimary,
    },
});

export default CrearCamadaScreen;
