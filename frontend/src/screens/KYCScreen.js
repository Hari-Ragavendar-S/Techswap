// KYC Verification screen
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function KYCScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>KYC Verification</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.status}>Status: Pending</Text>
        <Text style={styles.description}>
          Complete your KYC verification to unlock all features.
        </Text>
        
        <View style={styles.step}>
          <View style={styles.stepIndicator}>
            <Text style={styles.stepNumber}>1</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Personal Information</Text>
            <Text style={styles.stepDescription}>Provide basic details</Text>
          </View>
        </View>
        
        <View style={styles.step}>
          <View style={styles.stepIndicator}>
            <Text style={styles.stepNumber}>2</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Identity Verification</Text>
            <Text style={styles.stepDescription}>Upload ID document</Text>
          </View>
        </View>
        
        <View style={styles.step}>
          <View style={[styles.stepIndicator, styles.pending]}>
            <Text style={styles.stepNumber}>3</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Address Proof</Text>
            <Text style={styles.stepDescription}>Upload address document</Text>
          </View>
        </View>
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
    padding: 20,
    backgroundColor: '#1a1a1a',
    marginBottom: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 20,
    marginHorizontal: 16,
  },
  status: {
    color: '#f59e0b',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 24,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumber: {
    color: '#0a0a0a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  stepDescription: {
    color: '#888888',
    fontSize: 14,
  },
  pending: {
    backgroundColor: '#6b7280',
  },
});