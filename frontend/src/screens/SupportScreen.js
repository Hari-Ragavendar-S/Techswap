// Support screen - contact support team
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function SupportScreen() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('General');

  const handleSubmit = () => {
    if (!subject || !message) {
      Alert.alert('Missing Information', 'Please fill subject and message.');
      return;
    }
    Alert.alert('Success', 'Support ticket submitted! We will contact you soon.');
    setSubject('');
    setMessage('');
    setCategory('General');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Support Center</Text>
        <Text style={styles.subtitle}>We're here to help you</Text>
      </View>
      
      <View style={styles.contactInfo}>
        <Text style={styles.contactTitle}>Contact Information</Text>
        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Email:</Text>
          <Text style={styles.contactValue}>support@techswap.com</Text>
        </View>
        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Phone:</Text>
          <Text style={styles.contactValue}>+1 (800) 123-4567</Text>
        </View>
        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Hours:</Text>
          <Text style={styles.contactValue}>Mon-Fri, 9AM-6PM</Text>
        </View>
      </View>
      
      <View style={styles.form}>
        <Text style={styles.label}>Category</Text>
        <View style={styles.categoryContainer}>
          {['General', 'Technical', 'Account', 'Transaction', 'Security'].map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryButton, category === cat && styles.activeCategory]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.categoryText, category === cat && styles.activeCategoryText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <Text style={styles.label}>Subject</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter subject"
          placeholderTextColor="#666"
          value={subject}
          onChangeText={setSubject}
        />
        
        <Text style={styles.label}>Message</Text>
        <TextInput
          style={[styles.input, styles.messageInput]}
          placeholder="Describe your issue in detail"
          placeholderTextColor="#666"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />
        
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Ticket</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.faq}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How long do withdrawals take?</Text>
          <Text style={styles.faqAnswer}>Withdrawals are processed within 24 hours on business days.</Text>
        </View>
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>Is my money safe?</Text>
          <Text style={styles.faqAnswer}>Yes, we use bank-level security and encryption.</Text>
        </View>
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How to reset password?</Text>
          <Text style={styles.faqAnswer}>Go to Security screen and select "Change Password".</Text>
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
    marginBottom: 8,
  },
  subtitle: {
    color: '#888888',
    fontSize: 14,
  },
  contactInfo: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
  },
  contactTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  contactLabel: {
    color: '#888888',
    fontSize: 14,
    width: 60,
  },
  contactValue: {
    color: '#ffffff',
    fontSize: 14,
    flex: 1,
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
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#1a1a1a',
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  activeCategory: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  categoryText: {
    color: '#888888',
    fontSize: 12,
  },
  activeCategoryText: {
    color: '#0a0a0a',
    fontWeight: '600',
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
    marginBottom: 16,
  },
  messageInput: {
    height: 150,
  },
  submitButton: {
    backgroundColor: '#22c55e',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#0a0a0a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  faq: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
  },
  faqTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  faqItem: {
    marginBottom: 16,
  },
  faqQuestion: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  faqAnswer: {
    color: '#888888',
    fontSize: 14,
  },
});