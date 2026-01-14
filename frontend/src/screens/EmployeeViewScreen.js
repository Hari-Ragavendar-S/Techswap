// Employee view: read-only presentation of prices.
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { getCurrentPrice, connectPriceSocket } from '../services/api';
import PriceCard from '../components/PriceCard';

const COLORS = {
  background: '#F5F7FA',
  card: '#FFFFFF',
  primary: '#1E3A8A',
  text: '#111111',
  muted: '#6B7280',
  border: '#E5E7EB',
};

export default function EmployeeViewScreen() {
  const { authState } = useContext(AuthContext);
  const [price, setPrice] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const latest = await getCurrentPrice(authState.token);
        setPrice(latest);
      } catch (err) {
        Alert.alert('Error', err.message || 'Could not load price');
      }
    };
    load();
  }, [authState.token]);

  useEffect(() => {
    const socket = connectPriceSocket(authState.token, (next) => setPrice(next));
    return () => socket?.disconnect();
  }, [authState.token]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Employee View</Text>
      <View style={styles.cardSpacing}>
        <PriceCard
          title="Live Price"
          buy={price?.buy_price}
          sell={price?.sell_price}
          updatedAt={price?.created_at}
        />
      </View>
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Read-only mode</Text>
        <Text style={styles.infoText}>Price updates and admin controls are locked for employees.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 14,
  },
  cardSpacing: {
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#0F172A',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  infoText: {
    color: COLORS.muted,
    fontSize: 13,
  },
});
