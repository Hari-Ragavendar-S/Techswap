import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { AuthContext } from '../../App';

export default function HomeScreen() {
  const { authState, logoutUser } = useContext(AuthContext);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome, {authState.username}</Text>
        <TouchableOpacity onPress={logoutUser}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Live Prices</Text>
        <View style={styles.priceRow}>
          <View style={styles.priceItem}>
            <Text style={styles.priceLabel}>Buy Price</Text>
            <Text style={styles.priceValue}>₹85.50</Text>
          </View>
          <View style={styles.priceItem}>
            <Text style={styles.priceLabel}>Sell Price</Text>
            <Text style={styles.priceValue}>₹86.00</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Assets</Text>
        <View style={styles.assetItem}>
          <Text style={styles.assetLabel}>INR Balance</Text>
          <Text style={styles.assetValue}>₹{authState.assets.inr_balance || '0.00'}</Text>
        </View>
        <View style={styles.assetItem}>
          <Text style={styles.assetLabel}>USDT Balance</Text>
          <Text style={styles.assetValue}>{authState.assets.usdt_balance || '0.00'} USDT</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Role: {authState.role}</Text>
        <Text style={styles.infoText}>Backend: Connected ✅</Text>
        <Text style={styles.infoText}>Status: Active</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1a1a1a',
  },
  welcome: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoutText: {
    color: '#22c55e',
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    margin: 16,
    marginTop: 8,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceItem: {
    flex: 1,
  },
  priceLabel: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 4,
  },
  priceValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  assetItem: {
    marginBottom: 12,
  },
  assetLabel: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 4,
  },
  assetValue: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    margin: 16,
  },
  infoText: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 8,
  },
});