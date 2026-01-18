export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'TRANSFER';
  amount: number;
  currency: string;
  recipient: string;
  date: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
}

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};

export const getAmountColor = (status: string): string => {
  switch (status) {
    case 'COMPLETED': return '#51cf66';
    case 'PENDING': return '#ff9f43';
    case 'FAILED': return '#ff6b6b';
    default: return '#868e96';
  }
};

export const getCurrencySymbol = (currency: string): string => {
  switch (currency) {
    case 'EUR': return '€';
    case 'NGN': return '₦';
    default: return '$';
  }
};

export const formatAmount = (amount: number, currency: string): string => {
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};
