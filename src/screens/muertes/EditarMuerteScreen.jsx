/**
 * ============================================
 * SCREEN DE EDITAR MUERTE
 * ============================================
 * Formulario para editar una muerte existente
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { GlobalStyle } from '../../styles/GlobalStyle';
import { colors, spacing } from '../../styles/index';
import { muerteService } from '../../services/firebase';

// Datos de ejemplo (eliminados - ahora usa Firestore)

const MOTIVOS = [
    'Temperatura baja',
    'Temperatura alta',
    'Enfermedad',
    'Desconocido',
    'Depredadores',
    'Otro',
];

const EditarMuerteScreen = ({ navigation, route }) => {
    const { muerteId, camadaId } = route?.params || {};
    const [formData, setFormData] = useState({
        cantidad: 0,
        motivo: '',
        observaciones: '',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadMuerte();
    }, [muerteId]);

    const loadMuerte = async () => {
        try {
            setLoading(true);
            // Cargar muerte desde Firestore
            const muerte = await muerteService.obtenerMuerte(camadaId, muerteId);
            if (muerte) {
                setFormData({
                    cantidad: muerte.cantidad,
                    motivo: muerte.motivo,
                    observaciones: muerte.observaciones || '',
                });
            }
            setLoading(false);
        } catch (error) {
            Alert.alert('Error', 'No se pudo cargar la muerte');
            setLoading(false);
        }
    };

    const handleCantidadChange = (text) => {
        const numValue = parseInt(text, 10);
        if (!isNaN(numValue) || text === '') {
            setFormData({ ...formData, cantidad: numValue });
        }
    };

    const handleMotivoChange = (motivo) => {
        setFormData({ ...formData, motivo });
    };

    const handleObservacionesChange = (text) => {
        setFormData({ ...formData, observaciones: text });
    };

    const handleSubmit = async () => {
        // Validaciones
        if (formData.cantidad <= 0) {
            Alert.alert('Error', 'La cantidad debe ser mayor a 0');
            return;
        }

        if (!formData.motivo) {
            Alert.alert('Error', 'Seleccione un motivo');
            return;
        }

        setSaving(true);
        try {
            // Actualizar muerte en Firestore
            await muerteService.actualizarMuerte(camadaId, muerteId, {
                cantidad: formData.cantidad,
                motivo: formData.motivo,
                observaciones: formData.observaciones,
            });

            Alert.alert(
                'Éxito',
                'La muerte ha sido actualizada correctamente',
                [
                    {
                        text: 'Aceptar',
                        onPress: () => navigation?.goBack(),
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'No se pudo actualizar la muerte. Intente de nuevo.');
        } finally {
            setSaving(false);
        }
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

    return (
        <SafeAreaView style={GlobalStyle.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={GlobalStyle.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={GlobalStyle.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={GlobalStyle.headerContainer}>
                        <TouchableOpacity
                            style={GlobalStyle.backButton}
                            onPress={() => navigation?.goBack()}
                        >
                            <Text style={GlobalStyle.backButtonText}>← Volver</Text>
                        </TouchableOpacity>
                        <Text style={GlobalStyle.title}>Editar Muerte</Text>
                        <Text style={GlobalStyle.textSecondary}>
                            Actualiza los datos del registro de muerte
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={GlobalStyle.cardElevated}>
                        {/* Cantidad */}
                        <View style={GlobalStyle.inputGroup}>
                            <Text style={GlobalStyle.label}>Cantidad de pollos *</Text>
                            <TextInput
                                style={GlobalStyle.input}
                                value={formData.cantidad > 0 ? formData.cantidad.toString() : ''}
                                onChangeText={handleCantidadChange}
                                placeholder="Ingrese la cantidad"
                                keyboardType="numeric"
                                placeholderTextColor={colors.textDisabled}
                            />
                        </View>

                        {/* Motivo */}
                        <View style={GlobalStyle.inputGroup}>
                            <Text style={GlobalStyle.label}>Motivo *</Text>
                            {MOTIVOS.map((motivo) => (
                                <TouchableOpacity
                                    key={motivo}
                                    style={[
                                        GlobalStyle.buttonSecondary,
                                        formData.motivo === motivo && {
                                            backgroundColor: colors.primary,
                                            borderColor: colors.primary,
                                        },
                                        { marginBottom: spacing.sm },
                                    ]}
                                    onPress={() => handleMotivoChange(motivo)}
                                >
                                    <Text
                                        style={[
                                            GlobalStyle.buttonSecondaryText,
                                            formData.motivo === motivo && {
                                                color: colors.textOnPrimary,
                                            },
                                        ]}
                                    >
                                        {motivo}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Observaciones */}
                        <View style={GlobalStyle.inputGroup}>
                            <Text style={GlobalStyle.label}>Observaciones</Text>
                            <TextInput
                                style={[GlobalStyle.input, GlobalStyle.textArea]}
                                value={formData.observaciones}
                                onChangeText={handleObservacionesChange}
                                placeholder="Agregue observaciones adicionales"
                                multiline
                                numberOfLines={4}
                                placeholderTextColor={colors.textDisabled}
                            />
                        </View>
                    </View>

                    {/* Botones */}
                    <View style={GlobalStyle.buttonContainer}>
                        <TouchableOpacity
                            style={GlobalStyle.buttonSecondary}
                            onPress={() => navigation?.goBack()}
                        >
                            <Text style={GlobalStyle.buttonSecondaryText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                GlobalStyle.buttonPrimary,
                                saving && GlobalStyle.buttonDisabled,
                            ]}
                            onPress={handleSubmit}
                            disabled={saving}
                        >
                            <Text style={GlobalStyle.buttonPrimaryText}>
                                {saving ? 'Guardando...' : 'Guardar'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default EditarMuerteScreen;
