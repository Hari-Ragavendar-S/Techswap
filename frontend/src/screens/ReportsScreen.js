// Reports screen: requests aggregated price history from backend.
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { getReport } from '../services/api';

const periods = ['daily', 'monthly', 'yearly'];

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

export default function ReportsScreen() {
  const { authState } = useContext(AuthContext);
  const [activePeriod, setActivePeriod] = useState('daily');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async (period) => {
    setLoading(true);
    try {
      const data = await getReport(authState.token, period);
      setEntries(data || []);
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(activePeriod);
  }, [activePeriod]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Reports</Text>
      <View style={styles.tabRow}>
        {periods.map((p, idx) => {
          const active = activePeriod === p;
          return (
            <TouchableOpacity
              key={p}
              style={[styles.tab, idx !== periods.length - 1 && styles.tabSpacing, active && styles.activeTab]}
              onPress={() => setActivePeriod(p)}
            >
              <Text style={[styles.tabText, active && styles.activeTabText]}>{p.toUpperCase()}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {loading ? (
        <View style={styles.stateCard}>
          <ActivityIndicator color={COLORS.primary} />
          <Text style={styles.stateText}>Fetching {activePeriod} data...</Text>
        </View>
      ) : entries.length === 0 ? (
        <View style={styles.stateCard}>
          <Text style={styles.stateTitle}>No entries found</Text>
          <Text style={styles.stateText}>Reports will appear here once data is available.</Text>
        </View>
      ) : (
        entries.map((item) => (
          <View key={item.id} style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryTitle}>Price Snapshot</Text>
              <Text style={[styles.badge, item.is_active ? styles.badgeActive : styles.badgeInactive]}>
                {item.is_active ? 'ACTIVE' : 'INACTIVE'}
              </Text>
            </View>
            <View style={styles.entryRow}>
              <Text style={styles.label}>Buy</Text>
              <Text style={[styles.value, { color: COLORS.positive }]}>{item.buy_price}</Text>
            </View>
            <View style={styles.entryRow}>
              <Text style={styles.label}>Sell</Text>
              <Text style={[styles.value, { color: COLORS.negative }]}>{item.sell_price}</Text>
            </View>
            <Text style={styles.timestamp}>{new Date(item.created_at).toLocaleString()}</Text>
          </View>
        ))
      )}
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
    marginBottom: 12,
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabSpacing: {
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: '#EEF2FF',
    borderColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.muted,
    fontWeight: '700',
    fontSize: 13,
  },
  activeTabText: {
    color: COLORS.primary,
  },
  entryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#0F172A',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  badgeActive: {
    backgroundColor: '#ECFDF3',
    color: COLORS.positive,
  },
  badgeInactive: {
    backgroundColor: '#FEF2F2',
    color: '#DC2626',
  },
  entryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  label: {
    color: COLORS.muted,
    fontSize: 13,
  },
  value: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  timestamp: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 10,
  },
  stateCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    marginTop: 10,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  stateText: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
});
