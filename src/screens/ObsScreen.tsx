import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ObsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tela de Observações (OBS)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
});