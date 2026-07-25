import { useQuery } from '@tanstack/react-query'
import { transactionService } from '@/services/transactionService'
import type { TransactionFilters, PaginatedTransactions } from '@/types'

export function useTransactions(filters: TransactionFilters) {
  return useQuery<PaginatedTransactions>({
    queryKey: ['transactions', filters],
    queryFn: async () => {
      const { data } = await transactionService.getAll(filters)
      return data.data
    },
    placeholderData: (prev) => prev,
  })
}
