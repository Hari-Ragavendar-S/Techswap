// Transactions screen - view transaction history
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const transactions = [
  { id: 1, type: 'Buy', amount: '₹10,000', date: '2024-01-14', status: 'Completed' },
  { id: 2, type: 'Sell', amount: '5 USDT', date: '2024-01-13', status: 'Completed' },
  { id: 3, type: 'Buy', amount: '₹25,000', date: '2024-01-12', status: 'Pending' },
  { id: 4, type: 'Sell', amount: '10 USDT', date: '2024-01-11', status: 'Completed' },
  { id: 5, type: 'Buy', amount: '₹15,000', date: '2024-01-10', status: 'Failed' },
];

export default function TransactionsScreen() {
  const [filter, setFilter] = useState('All');

  const filteredTransactions = filter === 'All' 
    ? transactions 
    : transactions.filter(t => t.type === filter);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transaction History</Text>
        <Text style={styles.subtitle}>View your past transactions</Text>
      </View>
      
      <View style={styles.filterContainer}>
        {['All', 'Buy', 'Sell'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.filterButton, filter === type && styles.activeFilter]}
            onPress={() => setFilter(type)}
          >
            <Text style={[styles.filterText, filter === type && styles.activeFilterText]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {filteredTransactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No transactions found</Text>
        </View>
      ) : (
        filteredTransactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionHeader}>
              <Text style={styles.transactionType}>{transaction.type}</Text>
              <Text style={[
                styles.status,
                transaction.status === 'Completed' && styles.completed,
                transaction.status === 'Pending' && styles.pending,
                transaction.status === 'Failed' && styles.failed,
              ]}>
                {transaction.status}
              </Text>
            </View>
            <Text style={styles.transactionAmount}>{transaction.amount}</Text>
            <Text style={styles.transactionDate}>{transaction.date}</Text>
          </View>
        ))
      )}
      
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Need Help?</Text>
        <Text style={styles.infoText}>
          If you have questions about any transaction, please contact support.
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
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: '#22c55e',
  },
  filterText: {
    color: '#888888',
    fontSize: 14,
  },
  activeFilterText: {
    color: '#0a0a0a',
    fontWeight: '600',
  },
  transactionCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  transactionType: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  transactionAmount: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  transactionDate: {
    color: '#888888',
    fontSize: 14,
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  completed: {
    backgroundColor: '#10b981',
    color: '#0a0a0a',
  },
  pending: {
    backgroundColor: '#f59e0b',
    color: '#0a0a0a',
  },
  failed: {
    backgroundColor: '#ef4444',
    color: '#ffffff',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#888888',
    fontSize: 16,
  },
  infoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  infoTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  infoText: {
    color: '#888888',
    fontSize: 14,
  },
});