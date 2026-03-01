import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, SafeAreaView } from 'react-native';

const COLORS = {
  background: '#0F0F0F',
  card: '#1A1A1A',
  redPrimary: '#DC2626',
  redDark: '#B91C1C',
  neutral: '#262626',
  textPrimary: '#FAFAFA',
  textSecondary: '#A3A3A3',
  imagePlaceholder: '#262626',
};

export default function FoodFavScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.title}>Comidas favoritas</Text>
          <Text style={styles.description}>
            Estas son algunas de las comidas que más disfruto: desde una buena pizza hasta tacos y un sushi fresco. Cada una tiene su momento ideal.
          </Text>
        </View>

        <View style={styles.imageCard}>
          <Image
            style={styles.image}
            source={{ uri: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' }}
            resizeMode="cover"
          />
          <Text style={styles.imageLabel}>Pizza</Text>
        </View>
        <View style={styles.imageCard}>
          <Image
            style={styles.image}
            source={{ uri: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400' }}
            resizeMode="cover"
          />
          <Text style={styles.imageLabel}>Tacos</Text>
        </View>
        <View style={styles.imageCard}>
          <Image
            style={styles.image}
            source={{ uri: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400' }}
            resizeMode="cover"
          />
          <Text style={styles.imageLabel}>Sushi</Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AboutMe')}
        >
          <Text style={styles.backButtonText}>Volver a Acerca de mí</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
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
  imageCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.imagePlaceholder,
  },
  imageLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    letterSpacing: 0.2,
  },
  backButton: {
    backgroundColor: COLORS.redDark,
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 8,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  backButtonText: {
    color: '#FAFAFA',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
