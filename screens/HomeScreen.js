import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const COLORS = {
  background: '#0F0F0F',
  card: '#1A1A1A',
  redPrimary: '#DC2626',
  redDark: '#B91C1C',
  redLight: '#EF4444',
  redMuted: '#7F1D1D',
  textPrimary: '#FAFAFA',
  textSecondary: '#A3A3A3',
};

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>Bienvenido</Text>
          <Text style={styles.subtitle}>Selecciona una opción para continuar</Text>
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ExampleEvent', { nombre: 'Roberto', total: 0 })}
          >
            <Text style={styles.buttonText}>Ir a Eventos (con nombre)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Counter')}
          >
            <Text style={styles.buttonText}>Ir a Contador</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonAccent]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('AboutMe')}
          >
            <Text style={styles.buttonText}>Acerca de mí</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  hero: {
    marginBottom: 28,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    elevation: 6,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    marginVertical: 6,
    alignItems: 'center',
  },
  buttonPrimary: { backgroundColor: COLORS.redPrimary },
  buttonSecondary: { backgroundColor: COLORS.redDark },
  buttonAccent: { backgroundColor: COLORS.redLight },
  buttonText: {
    color: '#FAFAFA',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
