import type { WalletCard } from '@/types'

// frontend1 Transaction shape (different from frontend2's Transaction)
export interface MockTransaction {
  id: string
  type: 'credit' | 'debit'
  amount: number
  currency: string
  description: string
  category: string
  date: string
  status: 'completed' | 'pending' | 'failed'
}

export const mockTransactions: MockTransaction[] = [
  { id: '1', type: 'credit', amount: 5000, currency: 'USD', description: 'Salary deposit', category: 'Income', date: '2024-01-15', status: 'completed' },
  { id: '2', type: 'debit', amount: 120.50, currency: 'USD', description: 'Netflix subscription', category: 'Entertainment', date: '2024-01-14', status: 'completed' },
  { id: '3', type: 'debit', amount: 45.00, currency: 'USD', description: 'Uber ride', category: 'Transport', date: '2024-01-13', status: 'completed' },
  { id: '4', type: 'credit', amount: 250, currency: 'USD', description: 'Freelance payment', category: 'Income', date: '2024-01-12', status: 'completed' },
  { id: '5', type: 'debit', amount: 89.99, currency: 'USD', description: 'Grocery store', category: 'Food', date: '2024-01-11', status: 'completed' },
  { id: '6', type: 'debit', amount: 200, currency: 'USD', description: 'Electric bill', category: 'Utilities', date: '2024-01-10', status: 'pending' },
  { id: '7', type: 'credit', amount: 1200, currency: 'USD', description: 'Investment return', category: 'Investment', date: '2024-01-09', status: 'completed' },
  { id: '8', type: 'debit', amount: 35.00, currency: 'USD', description: 'Coffee shop', category: 'Food', date: '2024-01-08', status: 'completed' },
]

export const mockWalletCards: WalletCard[] = [
  { id: '1', label: 'Main Account', balance: 24850.75, currency: 'USD', change: 1250.50, changePercent: 5.3 },
  { id: '2', label: 'Savings', balance: 12400.00, currency: 'USD', change: 400.00, changePercent: 3.3 },
  { id: '3', label: 'Investments', balance: 8920.30, currency: 'USD', change: -120.70, changePercent: -1.3 },
]

export const mockChartData = [
  { month: 'Aug', income: 5200, expenses: 3100 },
  { month: 'Sep', income: 4800, expenses: 2900 },
  { month: 'Oct', income: 6100, expenses: 3400 },
  { month: 'Nov', income: 5500, expenses: 3200 },
  { month: 'Dec', income: 7200, expenses: 4100 },
  { month: 'Jan', income: 6450, expenses: 3580 },
]

export const mockSpendingData = [
  { name: 'Food', value: 35, color: '#10B981' },
  { name: 'Transport', value: 20, color: '#FBBF24' },
  { name: 'Entertainment', value: 15, color: '#A855F7' },
  { name: 'Utilities', value: 18, color: '#34D399' },
  { name: 'Other', value: 12, color: '#F97316' },
]
