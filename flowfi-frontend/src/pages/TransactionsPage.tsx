import { useState } from 'react'
import { useTransactions } from '@/hooks/useTransactions'
import { TransactionFilters } from '@/components/transactions/TransactionFilters'
import { TransactionTable } from '@/components/transactions/TransactionTable'
import { TransactionDetailModal } from '@/components/transactions/TransactionDetailModal'
import { ExportMenu } from '@/components/transactions/ExportMenu'
import type { Transaction, TransactionFilters as TFilters } from '@/types'

export function TransactionsPage() {
  const [filters, setFilters] = useState<TFilters>({ page: 1, limit: 10 })
  const [selected, setSelected] = useState<Transaction | null>(null)

  const { data, isLoading } = useTransactions(filters)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-[#F9FAFB]">Transactions</h2>
          <p className="text-[#A1A1AA] text-sm mt-1">
            {data?.total ?? 0} total transactions
          </p>
        </div>
        <ExportMenu filters={filters} />
      </div>

      {/* Filters */}
      <TransactionFilters filters={filters} onChange={setFilters} />

      {/* Table */}
      <TransactionTable
        transactions={data?.data ?? []}
        isLoading={isLoading}
        total={data?.total ?? 0}
        page={filters.page ?? 1}
        limit={filters.limit ?? 10}
        onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
        onSelect={setSelected}
      />

      {/* Detail modal */}
      {selected && (
        <TransactionDetailModal
          transaction={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
