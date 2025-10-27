import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function RotasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela Rotas</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
});
