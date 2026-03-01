import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const COLORS = {
  background: '#0F0F0F',
  card: '#1A1A1A',
  redPrimary: '#DC2626',
  redDark: '#B91C1C',
  redLight: '#EF4444',
  redMuted: '#7F1D1D',
  neutral: '#262626',
  textPrimary: '#FAFAFA',
  textSecondary: '#A3A3A3',
};

export default function CounterScreen({ navigation }) {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Panel de control</Text>

        <View style={styles.counterCard}>
          <Text style={styles.label}>Valor actual</Text>
          <Text style={styles.value}>{count}</Text>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.squareButton, styles.squareMinus]}
            activeOpacity={0.85}
            onPress={() => setCount(count - 1)}
          >
            <Text style={styles.squareButtonText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.squareButton, styles.squarePlus]}
            activeOpacity={0.85}
            onPress={() => setCount(count + 1)}
          >
            <Text style={styles.squareButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: COLORS.redDark }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ExampleEvent', { total: count, nombre: 'Usuario' })}
          >
            <Text style={styles.actionButtonText}>Enviar datos a Eventos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: COLORS.neutral }]}
            activeOpacity={0.85}
            onPress={() => setCount(0)}
          >
            <Text style={styles.actionButtonText}>Reiniciar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.backButtonText}>← Volver a Inicio</Text>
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
    paddingTop: 24,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 28,
  },
  counterCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 28,
    elevation: 6,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  label: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontWeight: '600',
    marginBottom: 8,
  },
  value: {
    fontSize: 72,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 28,
  },
  squareButton: {
    width: 72,
    height: 72,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  squareMinus: { backgroundColor: COLORS.redPrimary },
  squarePlus: { backgroundColor: COLORS.redLight },
  squareButtonText: {
    color: '#FAFAFA',
    fontSize: 32,
    fontWeight: '300',
  },
  actions: { gap: 10 },
  actionButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FAFAFA',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  backButton: {
    marginTop: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  backButtonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
});
