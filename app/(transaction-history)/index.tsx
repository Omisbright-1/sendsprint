import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { Text } from '@/components/Themed';
import { TransactionItem } from '@/components/TransactionItem';
import { useTransactions } from '@/hooks/useTransactions';
import { Transaction } from '@/utils/transactionHelpers';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

const USER_ID = '12345';

export default function TransactionHistory() {
  const { transactions, loading, error, refetch } = useTransactions(USER_ID);

  const handleTransactionPress = (transaction: Transaction) => {
    console.log('Transaction pressed:', transaction.id);
  };

  const renderContent = () => {
    if (loading) {
      return <LoadingState message="Loading transactions..." />;
    }

    if (error) {
      return <ErrorState message={error} onRetry={refetch} />;
    }

    if (transactions.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No transactions found</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={transactions}
        renderItem={({ item }) => (
          <TransactionItem 
            transaction={item} 
            onPress={handleTransactionPress}
          />
        )}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transaction History</Text>
        <Text style={styles.subtitle}>View your recent transactions</Text>
      </View>
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#868e96',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#868e96',
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 20,
  },
});
