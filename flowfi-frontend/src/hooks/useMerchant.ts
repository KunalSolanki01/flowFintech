import { useQuery } from '@tanstack/react-query'
import { merchantService } from '@/services/merchantService'
import type { MerchantStats } from '@/types'

export function useMerchantStats() {
  return useQuery<MerchantStats>({
    queryKey: ['merchant-stats'],
    queryFn: async () => {
      const { data } = await merchantService.getStats()
      return data.data
    },
  })
}

export function useMerchantRevenue(period: 'week' | 'month' | 'year') {
  return useQuery<{ labels: string[]; values: number[] }>({
    queryKey: ['merchant-revenue', period],
    queryFn: async () => {
      const { data } = await merchantService.getRevenueChart(period)
      return data.data
    },
  })
}

export function useMerchantTransactions(page = 1, limit = 8) {
  return useQuery({
    queryKey: ['merchant-transactions', page],
    queryFn: async () => {
      const { data } = await merchantService.getTransactions({ page, limit })
      return data.data
    },
    placeholderData: (prev) => prev,
  })
}
