import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import AreaCard from '../components/AreaCard';

export default function HomePage({ navigation }) {
  const homeAreas = [
    {
      title: 'Cocina',
      description: 'Recetas básicas, uso de electrodomésticos y limpieza',
      icon: '🍳',
      id: 'cocina'
    },
    {
      title: 'Baño',
      description: 'Productos de limpieza, mantenimiento y reparaciones menores',
      icon: '🚿',
      id: 'bano'
    },
    {
      title: 'Dormitorio',
      description: 'Organización, lavado de ropa y cuidado de textiles',
      icon: '🛏️',
      id: 'dormitorio'
    },
    {
      title: 'Sala de estar',
      description: 'Limpieza de muebles y mantenimiento de dispositivos',
      icon: '🛋️',
      id: 'sala'
    },
    {
      title: 'Áreas comunes',
      description: 'Limpieza general y organización de espacios',
      icon: '🏠',
      id: 'comunes'
    },
    {
      title: 'Exterior',
      description: 'Jardín, balcón y entrada principal',
      icon: '🌳',
      id: 'exterior'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>Tu Asistente Personal del Hogar</Text>
        <Text style={styles.heroSubtitle}>Aprende a mantener tu hogar de manera fácil y eficiente</Text>
      </View>

      <View style={styles.tutorialsSection}>
        <Text style={styles.sectionTitle}>Últimos Tutoriales</Text>
        <View style={styles.tutorialCard}>
          <Text style={styles.tutorialIcon}>🧽</Text>
          <Text style={styles.tutorialTitle}>Limpieza profunda del baño</Text>
          <Text style={styles.tutorialText}>Aprende técnicas profesionales para mantener tu baño impecable</Text>
        </View>
        <View style={styles.tutorialCard}>
          <Text style={styles.tutorialIcon}>🍳</Text>
          <Text style={styles.tutorialTitle}>Organización de la cocina</Text>
          <Text style={styles.tutorialText}>Optimiza el espacio y mantén todo ordenado y accesible</Text>
        </View>
        <View style={styles.tutorialCard}>
          <Text style={styles.tutorialIcon}>👕</Text>
          <Text style={styles.tutorialTitle}>Cuidado de la ropa</Text>
          <Text style={styles.tutorialText}>Consejos para lavar, planchar y conservar tus prendas</Text>
        </View>
      </View>
      
      <View style={styles.areasSection}>
        <Text style={styles.sectionTitle}>Áreas del Hogar</Text>
        <View style={styles.areasGrid}>
          {homeAreas.map((area) => (
            <AreaCard
              key={area.id}
              title={area.title}
              description={area.description}
              icon={area.icon}
              onPress={() => navigation.navigate('Area', { 
                areaId: area.id, 
                title: area.title,
                icon: area.icon 
              })}
            />
          ))}
        </View>
      </View>

      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Características Principales</Text>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>📚</Text>
          <Text style={styles.featureTitle}>Tutoriales Detallados</Text>
          <Text style={styles.featureText}>Aprende con guías paso a paso y videos explicativos</Text>
        </View>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🤖</Text>
          <Text style={styles.featureTitle}>Asistente IA</Text>
          <Text style={styles.featureText}>Obtén ayuda personalizada para tus dudas específicas</Text>
        </View>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>👥</Text>
          <Text style={styles.featureTitle}>Comunidad Activa</Text>
          <Text style={styles.featureText}>Comparte experiencias y aprende de otros usuarios</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  heroSection: {
    backgroundColor: '#2c3e50',
    padding: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#ecf0f1',
    textAlign: 'center',
  },
  areasSection: {
    padding: 20,
  },
  tutorialsSection: {
    padding: 20,
    backgroundColor: '#ecf0f1',
  },
  tutorialCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  tutorialIcon: {
    fontSize: 24,
    marginRight: 15,
    width: 30,
  },
  tutorialTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2,
    flex: 1,
  },
  tutorialText: {
    fontSize: 12,
    color: '#7f8c8d',
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  areasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featuresSection: {
    padding: 20,
    paddingBottom: 40,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2c3e50',
  },
  featureText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});
