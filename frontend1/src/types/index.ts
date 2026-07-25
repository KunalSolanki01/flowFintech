export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  balance: number
  currency: string
}

export interface Transaction {
  id: string
  type: 'credit' | 'debit'
  amount: number
  currency: string
  description: string
  category: string
  date: string
  status: 'completed' | 'pending' | 'failed'
}

export interface WalletCard {
  id: string
  label: string
  balance: number
  currency: string
  change: number
  changePercent: number
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}
