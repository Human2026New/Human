import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function RadarHumano() {
  return (
    <View style={styles.container}>
      {/* Título */}
      <Text style={styles.header}>Radar Humano</Text>
      <Text style={styles.subheader}>Humanidade Conectada</Text>

      {/* Mapa simbólico */}
      <View style={styles.mapContainer}>
        <Text style={styles.mapEmoji}>🌍</Text>
        <Text style={styles.mapHint}>
          Conexões humanas ativas em todo o mundo
        </Text>
      </View>

      {/* Estatísticas */}
      <View style={styles.statsBox}>
        <Text style={styles.statMain}>+4352</Text>
        <Text style={styles.statLabel}>Online Agora</Text>
      </View>

      <View style={styles.statsBox}>
        <Text style={styles.statMain}>248 500 HUM</Text>
        <Text style={styles.statLabel}>HUM Ganhos Globalmente</Text>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0b',
    alignItems: 'center',
    padding: 24,
  },
  header: {
    marginTop: 40,
    fontSize: 22,
    fontWeight: '700',
    color: '#d4af37',
  },
  subheader: {
    fontSize: 14,
    color: '#c9b36d',
    marginBottom: 30,
  },
  mapContainer: {
    width: '100%',
    height: 260,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d4af37',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  mapEmoji: {
    fontSize: 100,
    marginBottom: 12,
  },
  mapHint: {
    color: '#e0e0e0',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  statsBox: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d4af37',
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 16,
  },
  statMain: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 14,
    color: '#c9b36d',
    marginTop: 4,
  },
});
