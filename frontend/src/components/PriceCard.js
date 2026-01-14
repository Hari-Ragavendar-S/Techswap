import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const COLORS = {
  background: '#F5F7FA',
  card: '#FFFFFF',
  primary: '#1E3A8A',
  positive: '#16A34A',
  negative: '#DC2626',
  text: '#111111',
  muted: '#6B7280',
  border: '#E5E7EB',
};

export default function PriceCard({ title, buy, sell, updatedAt }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        {updatedAt && (
          <Text style={styles.timestamp}>Updated {new Date(updatedAt).toLocaleString()}</Text>
        )}
      </View>

      <View style={styles.priceRow}>
        <View style={[styles.priceTile, styles.priceTileLeft, styles.buyTile]}>
          <Text style={styles.label}>Buy Price</Text>
          <Text style={styles.value}>{buy || '--'}</Text>
          <Text style={styles.helper}>Best available rate</Text>
        </View>
        <View style={[styles.priceTile, styles.sellTile]}>
          <Text style={styles.label}>Sell Price</Text>
          <Text style={styles.value}>{sell || '--'}</Text>
          <Text style={styles.helper}>Instant liquidity</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  timestamp: {
    fontSize: 12,
    color: COLORS.muted,
  },
  priceRow: {
    flexDirection: 'row',
  },
  priceTile: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  priceTileLeft: {
    marginRight: 12,
  },
  buyTile: {
    borderColor: '#BBF7D0',
    backgroundColor: '#ECFDF3',
  },
  sellTile: {
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
  },
  label: {
    fontSize: 13,
    color: COLORS.muted,
    marginBottom: 6,
  },
  value: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  helper: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 6,
  },
});