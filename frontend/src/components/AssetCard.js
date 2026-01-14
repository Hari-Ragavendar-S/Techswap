import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const COLORS = {
  card: '#FFFFFF',
  text: '#111111',
  muted: '#6B7280',
  border: '#E5E7EB',
  primary: '#1E3A8A',
  background: '#F5F7FA',
};

export default function AssetCard({ label, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label} Balance</Text>
      <Text style={styles.value}>{value || '0.00'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  label: {
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
  },
});