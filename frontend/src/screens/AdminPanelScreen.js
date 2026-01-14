// Admin panel: allows admins to push new prices (history is handled server-side).
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { getCurrentPrice, updatePrice } from '../services/api';
import PriceCard from '../components/PriceCard';

const COLORS = {
  background: '#F5F7FA',
  card: '#FFFFFF',
  primary: '#1E3A8A',
  positive: '#16A34A',
  text: '#111111',
  muted: '#6B7280',
  border: '#E5E7EB',
};

export default function AdminPanelScreen() {
  const { authState } = useContext(AuthContext);
  const [buy, setBuy] = useState('');
  const [sell, setSell] = useState('');
  const [current, setCurrent] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      const latest = await getCurrentPrice(authState.token);
      setCurrent(latest);
    };
    load();
  }, [authState.token]);

  const handleSubmit = async () => {
    if (!buy || !sell) {
      Alert.alert('Missing data', 'Both buy and sell prices are required.');
      return;
    }
    setSubmitting(true);
    try {
      const updated = await updatePrice(authState.token, buy, sell);
      setCurrent(updated);
      setBuy('');
      setSell('');
      Alert.alert('Success', 'Price updated and broadcast to users.');
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to update price');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Admin Panel</Text>
      <View style={styles.cardSpacing}>
        <PriceCard
          title="Current Active Price"
          buy={current?.buy_price}
          sell={current?.sell_price}
          updatedAt={current?.created_at}
        />
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Set New Price</Text>
        <Text style={styles.label}>Buy Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter buy price"
          placeholderTextColor={COLORS.muted}
          keyboardType="numeric"
          value={buy}
          onChangeText={setBuy}
        />
        <Text style={styles.label}>Sell Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter sell price"
          placeholderTextColor={COLORS.muted}
          keyboardType="numeric"
          value={sell}
          onChangeText={setSell}
        />
        <TouchableOpacity
          style={[styles.button, submitting && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>{submitting ? 'Updating...' : 'Publish Price'}</Text>
        </TouchableOpacity>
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
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  cardSpacing: {
    marginBottom: 18,
  },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  label: {
    color: COLORS.muted,
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 12,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
