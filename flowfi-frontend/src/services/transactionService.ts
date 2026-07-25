import { apiClient } from './apiClient'
import type {
  PaginatedTransactions,
  TransactionFilters,
  SendMoneyPayload,
  RequestMoneyPayload,
  ApiResponse,
  Transaction,
} from '@/types'

export const transactionService = {
  getAll: (filters: TransactionFilters = {}) =>
    apiClient.get<ApiResponse<PaginatedTransactions>>('/transactions', { params: filters }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Transaction>>(`/transactions/${id}`),

  sendMoney: (payload: SendMoneyPayload) =>
    apiClient.post<ApiResponse<Transaction>>('/payments/send', payload),

  requestMoney: (payload: RequestMoneyPayload) =>
    apiClient.post<ApiResponse<Transaction>>('/payments/request', payload),

  addMoney: (amount: number) =>
    apiClient.post<ApiResponse<Transaction>>('/payments/add-money', { amount }),

  exportCSV: (filters: TransactionFilters = {}) =>
    apiClient.get('/transactions/export/csv', { params: filters, responseType: 'blob' }),

  exportPDF: (filters: TransactionFilters = {}) =>
    apiClient.get('/transactions/export/pdf', { params: filters, responseType: 'blob' }),
}
