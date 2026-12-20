
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

const holes = [
  { par: 4, hcp: 16, meters: 320 },
  { par: 5, hcp: 6, meters: 495 },
  { par: 4, hcp: 14, meters: 375 },
  { par: 4, hcp: 8, meters: 410 },
  { par: 3, hcp: 18, meters: 120 },
  { par: 4, hcp: 2, meters: 435 },
  { par: 3, hcp: 4, meters: 200 },
  { par: 5, hcp: 10, meters: 515 },
  { par: 4, hcp: 12, meters: 425 },
  { par: 4, hcp: 7, meters: 405 },
  { par: 5, hcp: 3, meters: 575 },
  { par: 4, hcp: 11, meters: 390 },
  { par: 3, hcp: 13, meters: 200 },
  { par: 4, hcp: 1, meters: 450 },
  { par: 5, hcp: 15, meters: 490 },
  { par: 4, hcp: 17, meters: 385 },
  { par: 3, hcp: 5, meters: 205 },
  { par: 4, hcp: 9, meters: 440 },
];

export default function App() {
  const [hole, setHole] = useState(1);
  const current = holes[hole - 1];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.brand}>GOLFAPP</Text>
        <Text style={styles.title}>The National</Text>
        <Text style={styles.subtitle}>Links Course</Text>
      </View>

      <View style={styles.holeCard}>
        <Text style={styles.label}>AKTUELLT HÅL</Text>
        <Text style={styles.hole}>Hål {hole}</Text>

        <View style={styles.stats}>
          <View>
            <Text style={styles.label}>PAR</Text>
            <Text style={styles.stat}>{current.par}</Text>
          </View>
          <View>
            <Text style={styles.label}>HCP</Text>
            <Text style={styles.stat}>{current.hcp}</Text>
          </View>
          <View>
            <Text style={styles.label}>LÄNGD</Text>
            <Text style={styles.stat}>{current.meters} m</Text>
          </View>
        </View>
      </View>

      <View style={styles.map}>
        <Text style={styles.mapIcon}>⛳</Text>
        <Text style={styles.mapTitle}>GPS GOLFKARTA</Text>
        <Text style={styles.mapText}>
          Satellitkarta och avståndsmätning
        </Text>
        <Text style={styles.mapHint}>
          Kartfunktionen byggs i nästa steg
        </Text>
      </View>

      <View style={styles.navigation}>
        <TouchableOpacity
          style={styles.button}
          disabled={hole === 1}
          onPress={() => setHole(hole - 1)}
        >
          <Text style={styles.buttonText}>‹ Föregående</Text>
        </TouchableOpacity>

        <Text style={styles.counter}>{hole} / 18</Text>

        <TouchableOpacity
          style={styles.button}
          disabled={hole === 18}
          onPress={() => setHole(hole + 1)}
        >
          <Text style={styles.buttonText}>Nästa ›</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#102D24',
    padding: 20,
    paddingTop: 55,
  },
  header: {
    marginBottom: 35,
  },
  brand: {
    color: '#A8C6AE',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  title: {
    color: 'white',
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 8,
  },
  subtitle: {
    color: '#A8C6AE',
    fontSize: 17,
  },
  holeCard: {
    backgroundColor: '#1C4435',
    padding: 22,
    borderRadius: 20,
  },
  label: {
    color: '#A8C6AE',
    fontSize: 11,
    fontWeight: 'bold',
  },
  hole: {
    color: 'white',
    fontSize: 38,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  stat: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 5,
  },
  map: {
    flex: 1,
    backgroundColor: '#DDE8D8',
    borderRadius: 20,
    marginVertical: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapIcon: {
    fontSize: 48,
  },
  mapTitle: {
    color: '#173D30',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },
  mapText: {
    color: '#42624E',
    marginTop: 8,
  },
  mapHint: {
    color: '#66816D',
    fontSize: 12,
    marginTop: 25,
  },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  button: {
    padding: 12,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  counter: {
    color: '#A8C6AE',
    fontWeight: 'bold',
  },
});
