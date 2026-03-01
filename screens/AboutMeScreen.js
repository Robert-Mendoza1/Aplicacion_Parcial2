import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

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

export default function AboutMeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>Acerca de mí</Text>
          <Text style={styles.description}>
            Aquí puedes explorar mis gustos: comidas y películas favoritas, o volver al inicio.
          </Text>
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: COLORS.redPrimary }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('FoodFav')}
          >
            <Text style={styles.buttonText}>Comidas favoritas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: COLORS.redDark }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('MoviesFav')}
          >
            <Text style={styles.buttonText}>Películas favoritas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: COLORS.neutral }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.buttonText}>Volver a Home</Text>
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
  hero: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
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
  buttonText: {
    color: '#FAFAFA',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
