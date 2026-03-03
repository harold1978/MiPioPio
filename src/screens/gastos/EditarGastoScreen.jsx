/**
 * ============================================
 * SCREEN DE EDITAR GASTO
 * ============================================
 * Formulario para editar un gasto existente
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
import { gastoService } from '../../services/firebase';

// Datos de ejemplo (eliminados - ahora usa Firestore)

const CATEGORIAS = [
    { key: 'alimentacion', label: 'Alimentación', icon: '🌾', color: '#FF9800' },
    { key: 'veterinario', label: 'Veterinario', icon: '💊', color: '#F44336' },
    { key: 'operativo', label: 'Operativo', icon: '🔧', color: '#9E9E9E' },
    { key: 'produccion', label: 'Producción', icon: '🏭', color: '#795548' },
    { key: 'otro', label: 'Otro', icon: '📦', color: '#607D8B' },
];

const EditarGastoScreen = ({ navigation, route }) => {
    const { gastoId, camadaId } = route?.params || {};
    const [formData, setFormData] = useState({
        cantidad: '',
        categoria: '',
        descripcion: '',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadGasto();
    }, [gastoId]);

    const loadGasto = async () => {
        try {
            setLoading(true);
            // Cargar gasto desde Firestore
            const gasto = await gastoService.obtenerGasto(camadaId, gastoId);
            if (gasto) {
                setFormData({
                    cantidad: gasto.cantidad?.toString() || '',
                    categoria: gasto.categoria || '',
                    descripcion: gasto.descripcion || '',
                });
            }
            setLoading(false);
        } catch (error) {
            Alert.alert('Error', 'No se pudo cargar el gasto');
            setLoading(false);
        }
    };

    const handleCantidadChange = (text) => {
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

        setSaving(true);
        try {
            // Actualizar gasto en Firestore
            await gastoService.actualizar(camadaId, gastoId, {
                cantidad: parseInt(formData.cantidad, 10),
                categoria: formData.categoria,
                descripcion: formData.descripcion,
            });

            Alert.alert(
                'Éxito',
                'El gasto ha sido actualizado correctamente',
                [
                    {
                        text: 'Aceptar',
                        onPress: () => navigation?.goBack(),
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'No se pudo actualizar el gasto. Intente de nuevo.');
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
                        <Text style={GlobalStyle.title}>Editar Gasto</Text>
                        <Text style={GlobalStyle.textSecondary}>
                            Actualiza los datos del gasto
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

export default EditarGastoScreen;
