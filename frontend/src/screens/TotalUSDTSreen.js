// Total USDT screen
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TotalUSDTSreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Total USDT</Text>
      <Text style={styles.description}>
        Total USDT balances and statistics will be displayed here.
      </Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          • View total USDT holdings
        </Text>
        <Text style={styles.infoText}>
          • Transaction history
        </Text>
        <Text style={styles.infoText}>
          • Performance analytics
        </Text>
      </View>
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
    marginBottom: 24,
  },
  infoBox: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 20,
    width: '100%',
  },
  infoText: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 8,
  },
});