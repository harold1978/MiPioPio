/**
 * ============================================
 * SCREEN DE CREAR GASTO
 * ============================================
 * Formulario para registrar un nuevo gasto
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
import { gastoService } from '../../services/firebase';

const CATEGORIAS = [
    { key: 'alimentacion', label: 'Alimentación', icon: '🌾', color: '#FF9800' },
    { key: 'veterinario', label: 'Veterinario', icon: '💊', color: '#F44336' },
    { key: 'operativo', label: 'Operativo', icon: '🔧', color: '#9E9E9E' },
    { key: 'produccion', label: 'Producción', icon: '🏭', color: '#795548' },
    { key: 'otro', label: 'Otro', icon: '📦', color: '#607D8B' },
];

const CrearGastoScreen = ({ navigation, route }) => {
    const camadaId = route?.params?.camadaId || '1';
    const [formData, setFormData] = useState({
        cantidad: '',
        categoria: '',
        descripcion: '',
    });
    const [loading, setLoading] = useState(false);

    const handleCantidadChange = (text) => {
        // Allow only numbers
        const numericText = text.replace(/[^0-9]/g, '');
        setFormData({ ...formData, cantidad: numericText });
    };

    const handleCategoriaChange = (categoria) => {
        setFormData({ ...formData, categoria });
    };

    const handleDescripcionChange = (text) => {
        setFormData({ ...formData, descripcion: text });
    };

    const formatCurrency = (amount) => {
        return `₡${parseInt(amount || '0', 10).toLocaleString('es-CR')}`;
    };

    const handleSubmit = async () => {
        // Validaciones
        const cantidad = parseInt(formData.cantidad, 10);
        if (!cantidad || cantidad <= 0) {
            Alert.alert('Error', 'Ingrese un monto válido');
            return;
        }

        if (!formData.categoria) {
            Alert.alert('Error', 'Seleccione una categoría');
            return;
        }

        if (!formData.descripcion.trim()) {
            Alert.alert('Error', 'Ingrese una descripción');
            return;
        }

        setLoading(true);
        try {
            // Registrar gasto en Firestore
            await gastoService.registrarGasto(camadaId, {
                cantidad: parseInt(formData.cantidad, 10),
                categoria: formData.categoria,
                descripcion: formData.descripcion,
                fecha: new Date(),
            });

            Alert.alert(
                'Éxito',
                'El gasto ha sido registrado correctamente',
                [
                    {
                        text: 'Aceptar',
                        onPress: () => navigation?.goBack(),
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'No se pudo registrar el gasto. Intente de nuevo.');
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
                        <Text style={GlobalStyle.title}>Nuevo Gasto</Text>
                        <Text style={GlobalStyle.textSecondary}>
                            Registra un gasto para la camada #{camadaId}
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={GlobalStyle.cardElevated}>
                        {/* Cantidad */}
                        <View style={GlobalStyle.inputGroup}>
                            <Text style={GlobalStyle.label}>Monto *</Text>
                            <TextInput
                                style={GlobalStyle.input}
                                value={formData.cantidad}
                                onChangeText={handleCantidadChange}
                                placeholder="Ingrese el monto"
                                keyboardType="numeric"
                                placeholderTextColor={colors.textDisabled}
                            />
                            {formData.cantidad && (
                                <Text style={GlobalStyle.helperText}>
                                    Total: {formatCurrency(formData.cantidad)}
                                </Text>
                            )}
                        </View>

                        {/* Categoría */}
                        <View style={GlobalStyle.inputGroup}>
                            <Text style={GlobalStyle.label}>Categoría *</Text>
                            {CATEGORIAS.map((cat) => (
                                <TouchableOpacity
                                    key={cat.key}
                                    style={[
                                        GlobalStyle.buttonSecondary,
                                        formData.categoria === cat.key && {
                                            backgroundColor: cat.color,
                                            borderColor: cat.color,
                                        },
                                        { marginBottom: spacing.sm },
                                    ]}
                                    onPress={() => handleCategoriaChange(cat.key)}
                                >
                                    <Text
                                        style={[
                                            GlobalStyle.buttonSecondaryText,
                                            formData.categoria === cat.key && {
                                                color: colors.textOnPrimary,
                                            },
                                        ]}
                                    >
                                        {cat.icon} {cat.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Descripción */}
                        <View style={GlobalStyle.inputGroup}>
                            <Text style={GlobalStyle.label}>Descripción *</Text>
                            <TextInput
                                style={[GlobalStyle.input, GlobalStyle.textArea]}
                                value={formData.descripcion}
                                onChangeText={handleDescripcionChange}
                                placeholder="Describe el gasto"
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

export default CrearGastoScreen;
