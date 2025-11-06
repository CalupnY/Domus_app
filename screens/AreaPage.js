import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

export default function AreaPage({ route }) {
  const { areaId, title, icon } = route.params;
  const [playing, setPlaying] = useState(false);

  const areaData = {
    cocina: {
      sections: [
        {
          title: 'Limpieza Básica',
          tasks: [
            'Limpieza diaria de superficies',
            'Mantenimiento de electrodomésticos',
            'Organización de utensilios'
          ]
        },
        {
          title: 'Recetas Básicas',
          tasks: [
            'Preparación de arroz',
            'Cocción de pasta',
            'Preparación de huevos'
          ]
        },
        {
          title: 'Mantenimiento',
          tasks: [
            'Limpieza profunda mensual',
            'Cuidado de utensilios de cocina',
            'Organización de despensa'
          ]
        }
      ]
    },
    bano: {
      sections: [
        {
          title: 'Limpieza Diaria',
          tasks: [
            'Limpieza de lavabo',
            'Desinfección de inodoro',
            'Limpieza de espejo'
          ]
        },
        {
          title: 'Mantenimiento',
          tasks: [
            'Control de humedad',
            'Limpieza de azulejos',
            'Mantenimiento de grifería'
          ]
        }
      ]
    },
    dormitorio: {
      sections: [
        {
          title: 'Organización',
          tasks: [
            'Orden de armarios',
            'Cambio de sábanas',
            'Limpieza de superficies'
          ]
        }
      ]
    },
    sala: {
      sections: [
        {
          title: 'Limpieza',
          tasks: [
            'Limpieza de muebles',
            'Aspirado de alfombras',
            'Mantenimiento de dispositivos'
          ]
        }
      ]
    },
    comunes: {
      sections: [
        {
          title: 'Áreas Compartidas',
          tasks: [
            'Limpieza de pasillos',
            'Organización de espacios',
            'Mantenimiento general'
          ]
        }
      ]
    },
    exterior: {
      sections: [
        {
          title: 'Jardín y Exterior',
          tasks: [
            'Riego de plantas',
            'Limpieza de entrada',
            'Mantenimiento del balcón'
          ]
        }
      ]
    }
  };

  const area = areaData[areaId] || { sections: [] };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>

      {area.sections.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.tasks.map((task, taskIndex) => (
            <View key={taskIndex} style={styles.taskItem}>
              <Text style={styles.taskCheckbox}>✓</Text>
              <Text style={styles.taskText}>{task}</Text>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.videoSection}>
        <Text style={styles.sectionTitle}>Tutoriales en Video</Text>
        <View style={styles.videoContainer}>
          <YoutubePlayer
            height={200}
            play={playing}
            videoId="k01tJ1_yllM"
            onChangeState={state => setPlaying(state === 'playing')}
          />
        </View>
        <Text style={styles.videoDescription}>
          Tutorial de ejemplo: Técnicas básicas para el mantenimiento del hogar
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 30,
    alignItems: 'center',
  },
  icon: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  taskCheckbox: {
    fontSize: 18,
    color: '#27ae60',
    marginRight: 10,
  },
  taskText: {
    fontSize: 16,
    color: '#34495e',
    flex: 1,
  },
  videoSection: {
    padding: 20,
    paddingBottom: 40,
  },
  videoContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  videoDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
