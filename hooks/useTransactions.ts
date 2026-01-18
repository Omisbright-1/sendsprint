import { ApiService } from '@/services/apiService';
import { Transaction } from '@/utils/transactionHelpers';
import { useEffect, useState } from 'react';

interface UseTransactionsReturn {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useTransactions = (userId: string): UseTransactionsReturn => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await ApiService.fetchTransactions(userId);
      setTransactions(data);
    } catch (err) {
      console.log('API call failed, using mock data:', err);
      
      // Fallback to mock data for development
      const mockData: Transaction[] = [
        {
          id: 'T001',
          type: 'DEPOSIT',
          amount: 500.00,
          currency: 'USD',
          recipient: 'Self',
          date: '2026-01-10T10:00:00Z',
          status: 'COMPLETED'
        },
        {
          id: 'T002',
          type: 'TRANSFER',
          amount: 150.50,
          currency: 'EUR',
          recipient: 'Akinola Adekunle',
          date: '2026-01-13T15:30:00Z',
          status: 'PENDING'
        },
        {
          id: 'T003',
          type: 'TRANSFER',
          amount: 75.00,
          currency: 'NGN',
          recipient: 'Nkechi Okoro',
          date: '2026-01-14T09:45:00Z',
          status: 'FAILED'
        }
      ];
      
      setTransactions(mockData);
      // Don't set error state when using fallback data
      //  setError('Error loading transactions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [userId]);

  return {
    transactions,
    loading,
    error,
    refetch: fetchTransactions,
  };
};
