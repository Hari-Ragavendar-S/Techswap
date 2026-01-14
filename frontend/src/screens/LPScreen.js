// Total LP screen
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LPScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Total LP</Text>
      <Text style={styles.description}>
        Liquidity Pool information will be displayed here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  description: {
    color: '#888888',
    fontSize: 16,
    textAlign: 'center',
  },
});