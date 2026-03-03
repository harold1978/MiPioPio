/**
 * ============================================
 * SCREEN DE CREAR MUERTE
 * ============================================
 * Formulario para registrar una nueva muerte
 */

import React, { useState } from 'react';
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

const MOTIVOS = [
    'Temperatura baja',
    'Temperatura alta',
    'Enfermedad',
    'Desconocido',
    'Depredadores',
    'Otro',
];

const CrearMuerteScreen = ({ navigation, route }) => {
    const camadaId = route?.params?.camadaId || '1';
    const [formData, setFormData] = useState({
        cantidad: 0,
        motivo: '',
        observaciones: '',
    });
    const [loading, setLoading] = useState(false);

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

        setLoading(true);
        try {
            await muerteService.registrarMuerte(camadaId, {
                cantidad: formData.cantidad,
                motivo: formData.motivo,
                observaciones: formData.observaciones,
                fecha: new Date(),
            });

            Alert.alert(
                'Éxito',
                'La muerte ha sido registrada correctamente',
                [
                    {
                        text: 'Aceptar',
                        onPress: () => navigation?.goBack(),
                    },
                ]
            );
        } catch (error) {
            console.error('Error registering muerte:', error);
            Alert.alert('Error', 'No se pudo registrar la muerte. Intente de nuevo.');
        } finally {
            setLoading(false);
        }
    };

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
                        <Text style={GlobalStyle.title}>Nueva Muerte</Text>
                        <Text style={GlobalStyle.textSecondary}>
                            Registra la muerte de pollos en la camada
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
                                loading && GlobalStyle.buttonDisabled,
                            ]}
                            onPress={handleSubmit}
                            disabled={loading}
                        >
                            <Text style={GlobalStyle.buttonPrimaryText}>
                                {loading ? 'Guardando...' : 'Guardar'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default CrearMuerteScreen;
