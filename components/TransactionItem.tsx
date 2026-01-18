import { Text, View } from '@/components/Themed';
import { formatAmount, formatDate, getAmountColor, Transaction } from '@/utils/transactionHelpers';

import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

interface TransactionItemProps {
  transaction: Transaction;
  onPress?: (transaction: Transaction) => void;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ 
  transaction, 
  onPress 
}) => {
  const handlePress = () => {
    onPress?.(transaction);
  };

  return (
    <TouchableOpacity 
      style={styles.transactionItem} 
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.transactionLeft}>
        <View style={styles.transactionDetails}>
          <Text style={styles.recipient}>{transaction.recipient}</Text>
          <Text style={styles.transactionType}>{transaction.type}</Text>
        </View>
      </View>
      <View style={styles.transactionRight}>
        <Text style={[styles.amount, { color: getAmountColor(transaction.status) }]}>
          {formatAmount(transaction.amount, transaction.currency)}
        </Text>
        <Text style={styles.date}>{formatDate(transaction.date)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  transactionLeft: {
    flex: 1,
  },
  transactionDetails: {
    flex: 1,
  },
  recipient: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  transactionType: {
    fontSize: 14,
    color: '#868e96',
    textTransform: 'capitalize',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: '#868e96',
  },
});
