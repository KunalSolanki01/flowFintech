export type TransactionType = 'credit' | 'debit' | 'transfer' | 'payment' | 'refund'
export type TransactionStatus = 'success' | 'pending' | 'failed'

export interface Transaction {
  id: string
  type: TransactionType
  status: TransactionStatus
  amount: number
  currency: string
  description: string
  merchant?: string
  category?: string
  reference: string
  createdAt: string
  updatedAt: string
  sender?: {
    id: string
    name: string
    avatar?: string
  }
  receiver?: {
    id: string
    name: string
    avatar?: string
  }
}

export interface TransactionFilters {
  type?: TransactionType | 'all'
  status?: TransactionStatus | 'all'
  startDate?: string
  endDate?: string
  search?: string
  page?: number
  limit?: number
}

export interface PaginatedTransactions {
  data: Transaction[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface QRPaymentData {
  userId: string
  name: string
  amount?: number
  note?: string
  upiId?: string
}

export interface SendMoneyPayload {
  receiverId: string
  amount: number
  note?: string
  pin: string
}

export interface RequestMoneyPayload {
  senderId: string
  amount: number
  note?: string
}

export interface MerchantStats {
  totalRevenue: number
  totalOrders: number
  pendingSettlements: number
  successRate: number
  revenueChange: number
  ordersChange: number
}

export interface MerchantTransaction extends Transaction {
  orderId: string
  settlementStatus: 'settled' | 'pending' | 'processing'
  fee: number
  netAmount: number
}

export interface SplitGroup {
  id: string
  name: string
  description?: string
  members: SplitMember[]
  totalAmount: number
  createdAt: string
  status: 'active' | 'settled'
}

export interface SplitMember {
  id: string
  name: string
  avatar?: string
  email: string
  share: number
  paid: number
  owes: number
  status: 'settled' | 'pending'
}

export interface CreateSplitPayload {
  name: string
  description?: string
  totalAmount: number
  members: { email: string; share: number }[]
}

// ── Frontend 1 types ──────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  balance: number
  currency: string
  role?: UserRole
  trustScore?: number
}

export type UserRole = 'admin' | 'loan_officer' | 'customer'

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

// ── Frontend 3 types ──────────────────────────────────────────
export interface LoanApplication {
  id: string
  applicantName: string
  amount: number
  status: 'pending' | 'under_review' | 'approved' | 'rejected'
  type: string
  date: string
  trustScore: number
}

export interface ChatMessage {
  id: string
  sender: string
  content: string
  timestamp: string
  isOwn: boolean
  type?: 'text' | 'ai'
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  time: string
}

// ── Shared ────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface ApiError {
  message: string
  code?: string
  statusCode?: number
}
