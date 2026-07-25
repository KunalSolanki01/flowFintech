import { apiClient } from './apiClient'
import type { ApiResponse, MerchantStats, MerchantTransaction } from '@/types'

export const merchantService = {
  getStats: () =>
    apiClient.get<ApiResponse<MerchantStats>>('/merchant/stats'),

  getTransactions: (params?: { page?: number; limit?: number }) =>
    apiClient.get<ApiResponse<{ data: MerchantTransaction[]; total: number }>>('/merchant/transactions', { params }),

  getRevenueChart: (period: 'week' | 'month' | 'year') =>
    apiClient.get<ApiResponse<{ labels: string[]; values: number[] }>>('/merchant/revenue', { params: { period } }),
}
