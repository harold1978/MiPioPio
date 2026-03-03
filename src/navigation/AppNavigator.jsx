/**
 * ============================================
 * NAVEGACIÓN PRINCIPAL - DRAWER
 * ============================================
 * Configuración del navegador con drawer
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';

// Screens
import ListaCamadasScreen from '../screens/camadas/ListaCamadasScreen';
import CrearCamadaScreen from '../screens/camadas/CrearCamadaScreen';
import DetalleCamadaScreen from '../screens/camadas/DetalleCamadaScreen';
import EditarCamadaScreen from '../screens/camadas/EditarCamadaScreen';

// Estilos
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';

const Drawer = createDrawerNavigator();

// Custom Drawer Content
const CustomDrawerContent = (props) => {
    return (
        <DrawerContentScrollView {...props} style={styles.drawerContent}>
            <View style={styles.drawerHeader}>
                <Text style={styles.drawerTitle}>MiPioPio</Text>
                <Text style={styles.drawerSubtitle}>Gestión de Camadas</Text>
            </View>
            <DrawerItemList {...props} />
            <View style={styles.drawerFooter}>
                <Text style={styles.footerText}>v1.0.0</Text>
            </View>
        </DrawerContentScrollView>
    );
};

// Screen options para stylado consistente
const screenOptions = {
    headerStyle: {
        backgroundColor: colors.primary,
    },
    headerTintColor: colors.textOnPrimary,
    headerTitleStyle: {
        fontWeight: '600',
    },
    drawerActiveBackgroundColor: colors.primaryLight,
    drawerActiveTintColor: colors.textOnPrimary,
    drawerInactiveTintColor: colors.textPrimary,
    drawerLabelStyle: {
        marginLeft: -20,
        fontSize: 16,
    },
};

const DrawerNavigator = () => {
    return (
        <Drawer.Navigator
            initialRouteName="ListaCamadas"
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={screenOptions}
        >
            <Drawer.Screen
                name="ListaCamadas"
                component={ListaCamadasScreen}
                options={{
                    title: 'Mis Camadas',
                    drawerIcon: ({ color, size }) => (
                        <Text style={{ color, fontSize: size }}>📋</Text>
                    ),
                }}
            />
            <Drawer.Screen
                name="CrearCamada"
                component={CrearCamadaScreen}
                options={{
                    title: 'Nueva Capa',
                    drawerIcon: ({ color, size }) => (
                        <Text style={{ color, fontSize: size }}>➕</Text>
                    ),
                }}
            />
            <Drawer.Screen
                name="DetalleCamada"
                component={DetalleCamadaScreen}
                options={{
                    title: 'Detalles',
                    drawerLabel: () => null,
                    drawerIcon: () => null,
                    headerShown: false,
                }}
            />
            <Drawer.Screen
                name="EditarCamada"
                component={EditarCamadaScreen}
                options={{
                    title: 'Editar Camada',
                    drawerLabel: () => null,
                    drawerIcon: () => null,
                    headerShown: false,
                }}
            />
        </Drawer.Navigator>
    );
};

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <DrawerNavigator />
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    drawerContent: {
        flex: 1,
    },
    drawerHeader: {
        backgroundColor: colors.primary,
        padding: spacing.lg,
        marginBottom: spacing.md,
    },
    drawerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.textOnPrimary,
    },
    drawerSubtitle: {
        fontSize: 16,
        color: colors.textOnPrimary,
        opacity: 0.8,
        marginTop: spacing.xs,
    },
    drawerFooter: {
        padding: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        marginTop: 'auto',
    },
    footerText: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: 'center',
    },
});
