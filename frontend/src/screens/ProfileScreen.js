// Profile screen - shows user profile information
import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AuthContext } from '../../App';

export default function ProfileScreen() {
  const { authState } = useContext(AuthContext);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile Information</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Username</Text>
        <Text style={styles.value}>{authState.username || 'Not set'}</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>{authState.role || 'Not set'}</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Account Status</Text>
        <Text style={[styles.value, styles.active]}>Active</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Member Since</Text>
        <Text style={styles.value}>January 2024</Text>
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
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  label: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  active: {
    color: '#22c55e',
  },
});