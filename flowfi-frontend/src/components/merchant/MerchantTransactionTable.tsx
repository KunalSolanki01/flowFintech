import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SkeletonRow } from '@/components/ui/Skeleton'
import { formatCurrency, formatDateTime } from '@/utils/cn'
import { useMerchantTransactions } from '@/hooks/useMerchant'
import type { MerchantTransaction, TransactionStatus } from '@/types'

type SettlementStatus = MerchantTransaction['settlementStatus']

const settlementVariant: Record<SettlementStatus, 'success' | 'warning' | 'info'> = {
  settled: 'success',
  pending: 'warning',
  processing: 'info',
}

const txStatusVariant: Record<TransactionStatus, 'success' | 'error' | 'warning'> = {
  success: 'success',
  failed: 'error',
  pending: 'warning',
}

const LIMIT = 8

export function MerchantTransactionTable() {
  const [page, setPage] = useState(1)
  const { data, isLoading } = useMerchantTransactions(page, LIMIT)

  const transactions = data?.data ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / LIMIT))

  return (
    <Card className="p-0 overflow-hidden space-y-0">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2D3748]/60">
        <div>
          <h3 className="text-[#F9FAFB] font-semibold">Recent Transactions</h3>
          <p className="text-[#A1A1AA] text-xs mt-0.5">{total} total orders</p>
        </div>
      </div>

      {/* Table head */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-3 border-b border-[#2D3748]/60 text-xs font-medium text-[#A1A1AA] uppercase tracking-wide">
        <span>Order</span>
        <span>Status</span>
        <span>Settlement</span>
        <span>Fee</span>
        <span className="text-right">Net Amount</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#2D3748]/40">
        {isLoading ? (
          Array.from({ length: LIMIT }).map((_, i) => <SkeletonRow key={i} />)
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16">
            <div className="w-14 h-14 rounded-2xl bg-[#2D3748]/40 flex items-center justify-center">
              <Inbox className="w-7 h-7 text-[#A1A1AA]" />
            </div>
            <p className="text-[#F9FAFB] font-medium">No transactions yet</p>
          </div>
        ) : (
          transactions.map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-4 px-6 py-4 hover:bg-[#2D3748]/20 transition-colors"
            >
              {/* Order info */}
              <div className="min-w-0">
                <p className="text-[#F9FAFB] text-sm font-medium truncate">{tx.description}</p>
                <p className="text-[#A1A1AA] text-xs mt-0.5">{formatDateTime(tx.createdAt)}</p>
                <p className="text-[#A1A1AA] text-xs font-mono">{tx.orderId}</p>
              </div>

              {/* Tx status */}
              <div className="flex items-center">
                <Badge variant={txStatusVariant[tx.status]}>{tx.status}</Badge>
              </div>

              {/* Settlement */}
              <div className="flex items-center">
                <Badge variant={settlementVariant[tx.settlementStatus]}>
                  {tx.settlementStatus}
                </Badge>
              </div>

              {/* Fee */}
              <div className="flex items-center">
                <span className="text-[#A1A1AA] text-sm">{formatCurrency(tx.fee, tx.currency)}</span>
              </div>

              {/* Net amount */}
              <div className="flex items-center justify-end">
                <span className="text-[#10B981] text-sm font-semibold">
                  {formatCurrency(tx.netAmount, tx.currency)}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Pagination */}
      {!isLoading && transactions.length > 0 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#2D3748]/60">
          <p className="text-[#A1A1AA] text-xs">
            Showing {(page - 1) * LIMIT + 1}–{Math.min(page * LIMIT, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((p) => p - 1)}
              disabled={page <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-[#A1A1AA] text-xs px-2">{page} / {totalPages}</span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
