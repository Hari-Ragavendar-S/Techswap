// Security screen - security settings
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function SecurityScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Security Settings</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Two-Factor Authentication</Text>
        <Text style={styles.value}>Not Enabled</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Enable 2FA</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Password</Text>
        <Text style={styles.value}>••••••••</Text>
        <TouchableOpacity style={[styles.button, styles.outlineButton]}>
          <Text style={styles.outlineButtonText}>Change Password</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>Login History</Text>
        <Text style={styles.value}>Last login: Today, 10:30 AM</Text>
        <TouchableOpacity style={[styles.button, styles.outlineButton]}>
          <Text style={styles.outlineButtonText}>View History</Text>
        </TouchableOpacity>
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
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#22c55e',
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#0a0a0a',
    fontSize: 16,
    fontWeight: '600',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  outlineButtonText: {
    color: '#22c55e',
    fontSize: 16,
    fontWeight: '600',
  },
});