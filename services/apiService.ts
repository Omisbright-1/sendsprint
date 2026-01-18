import { Transaction } from '@/utils/transactionHelpers';

const API_BASE_URL = 'https://api.sendsprint.com';

export class ApiService {
  static async fetchTransactions(userId: string): Promise<Transaction[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/user/${userId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.transactions || [];
    } catch (error) {
      console.error('API Service Error:', error);
      throw error;
    }
  }
}
