import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';

const COLORS = {
  background: '#0F0F0F',
  card: '#1A1A1A',
  redPrimary: '#DC2626',
  redDark: '#B91C1C',
  redLight: '#EF4444',
  neutral: '#262626',
  textPrimary: '#FAFAFA',
  textSecondary: '#A3A3A3',
};

export default function ExampleEvent({ navigation, route }) {
  const handlePress = () => Alert.alert('Botón presionado');
  const { nombre = 'Invitado', total = 0 } = route.params || {};

  const handleShowData = () => {
    Alert.alert('Datos recibidos', `Contador: ${total}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.greeting}>Hola, {nombre}</Text>
          <Text style={styles.data}>El contador es: {total}</Text>
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.button, styles.buttonDanger]}
            activeOpacity={0.85}
            onPress={handlePress}
          >
            <Text style={styles.buttonText}>Presionar botón nativo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            activeOpacity={0.85}
            onPress={handleShowData}
          >
            <Text style={styles.buttonText}>Mostrar datos en Alerta</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.backButtonText}>Volver a Home</Text>
        </TouchableOpacity>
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
  hero: {
    marginBottom: 28,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  data: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    elevation: 6,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    marginVertical: 6,
    alignItems: 'center',
  },
  buttonDanger: { backgroundColor: COLORS.redPrimary },
  buttonPrimary: { backgroundColor: COLORS.redDark },
  buttonText: {
    color: '#FAFAFA',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  backButton: {
    backgroundColor: COLORS.neutral,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  backButtonText: {
    color: '#FAFAFA',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
