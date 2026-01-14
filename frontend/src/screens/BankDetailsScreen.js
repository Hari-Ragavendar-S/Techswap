// Bank Details screen - manage bank account information
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function BankDetailsScreen() {
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [accountHolder, setAccountHolder] = useState('');

  const handleSave = () => {
    if (!bankName || !accountNumber || !ifscCode || !accountHolder) {
      Alert.alert('Missing Information', 'Please fill all bank details.');
      return;
    }
    Alert.alert('Success', 'Bank details saved successfully!');
    // Here you would typically save to backend
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bank Details</Text>
        <Text style={styles.subtitle}>Add or update your bank account information</Text>
      </View>
      
      <View style={styles.form}>
        <Text style={styles.label}>Bank Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter bank name"
          placeholderTextColor="#666"
          value={bankName}
          onChangeText={setBankName}
        />
        
        <Text style={styles.label}>Account Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter account number"
          placeholderTextColor="#666"
          value={accountNumber}
          onChangeText={setAccountNumber}
          keyboardType="numeric"
        />
        
        <Text style={styles.label}>IFSC Code</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter IFSC code"
          placeholderTextColor="#666"
          value={ifscCode}
          onChangeText={setIfscCode}
          autoCapitalize="characters"
        />
        
        <Text style={styles.label}>Account Holder Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter account holder name"
          placeholderTextColor="#666"
          value={accountHolder}
          onChangeText={setAccountHolder}
        />
        
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Bank Details</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Important Information</Text>
        <Text style={styles.infoText}>
          • Ensure bank details are accurate for successful transactions
        </Text>
        <Text style={styles.infoText}>
          • Withdrawals will only be processed to verified bank accounts
        </Text>
        <Text style={styles.infoText}>
          • Bank verification may take 1-2 business days
        </Text>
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
    marginBottom: 8,
  },
  subtitle: {
    color: '#888888',
    fontSize: 14,
  },
  form: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  saveButton: {
    backgroundColor: '#22c55e',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: '#0a0a0a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
  },
  infoTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  infoText: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 8,
  },
});