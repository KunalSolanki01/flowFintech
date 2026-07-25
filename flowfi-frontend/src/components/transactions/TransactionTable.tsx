import { motion } from 'framer-motion'
import {
  ArrowDownLeft, ArrowUpRight, ArrowLeftRight,
  CreditCard, RotateCcw, ChevronLeft, ChevronRight, Inbox,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SkeletonRow } from '@/components/ui/Skeleton'
import { formatCurrency, formatDateTime } from '@/utils/cn'
import type { Transaction, TransactionType, TransactionStatus } from '@/types'

interface Props {
  transactions: Transaction[]
  isLoading: boolean
  total: number
  page: number
  limit: number
  onPageChange: (page: number) => void
  onSelect: (t: Transaction) => void
}

const typeIcon: Record<TransactionType, React.ReactNode> = {
  credit: <ArrowDownLeft className="w-4 h-4 text-[#22C55E]" />,
  debit: <ArrowUpRight className="w-4 h-4 text-[#DC2626]" />,
  transfer: <ArrowLeftRight className="w-4 h-4 text-[#FBBF24]" />,
  payment: <CreditCard className="w-4 h-4 text-[#A855F7]" />,
  refund: <RotateCcw className="w-4 h-4 text-[#10B981]" />,
}

const typeBg: Record<TransactionType, string> = {
  credit: 'bg-[#22C55E]/10 border-[#22C55E]/20',
  debit: 'bg-[#DC2626]/10 border-[#DC2626]/20',
  transfer: 'bg-[#FBBF24]/10 border-[#FBBF24]/20',
  payment: 'bg-[#A855F7]/10 border-[#A855F7]/20',
  refund: 'bg-[#10B981]/10 border-[#10B981]/20',
}

const statusVariant: Record<TransactionStatus, 'success' | 'error' | 'warning'> = {
  success: 'success',
  failed: 'error',
  pending: 'warning',
}

const amountColor: Record<TransactionType, string> = {
  credit: 'text-[#22C55E]',
  refund: 'text-[#22C55E]',
  debit: 'text-[#DC2626]',
  payment: 'text-[#DC2626]',
  transfer: 'text-[#FBBF24]',
}

const totalPages = (total: number, limit: number) => Math.max(1, Math.ceil(total / limit))

export function TransactionTable({ transactions, isLoading, total, page, limit, onPageChange, onSelect }: Props) {
  const pages = totalPages(total, limit)

  return (
    <Card className="p-0 overflow-hidden">
      {/* Table header */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-3 border-b border-[#2D3748]/60 text-xs font-medium text-[#A1A1AA] uppercase tracking-wide">
        <span>Transaction</span>
        <span>Type</span>
        <span>Status</span>
        <span className="text-right">Amount</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#2D3748]/40">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
        ) : transactions.length === 0 ? (
          <EmptyState />
        ) : (
          transactions.map((tx, i) => (
            <motion.button
              key={tx.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => onSelect(tx)}
              className="w-full grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-4 hover:bg-[#2D3748]/20 transition-colors text-left cursor-pointer"
            >
              {/* Description */}
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${typeBg[tx.type]}`}>
                  {typeIcon[tx.type]}
                </div>
                <div className="min-w-0">
                  <p className="text-[#F9FAFB] text-sm font-medium truncate">{tx.description}</p>
                  <p className="text-[#A1A1AA] text-xs truncate">{formatDateTime(tx.createdAt)}</p>
                </div>
              </div>

              {/* Type */}
              <div className="flex items-center">
                <span className="text-[#A1A1AA] text-sm capitalize">{tx.type}</span>
              </div>

              {/* Status */}
              <div className="flex items-center">
                <Badge variant={statusVariant[tx.status]}>{tx.status}</Badge>
              </div>

              {/* Amount */}
              <div className="flex items-center justify-end">
                <span className={`text-sm font-semibold ${amountColor[tx.type]}`}>
                  {['credit', 'refund'].includes(tx.type) ? '+' : '-'}
                  {formatCurrency(tx.amount, tx.currency)}
                </span>
              </div>
            </motion.button>
          ))
        )}
      </div>

      {/* Pagination */}
      {!isLoading && transactions.length > 0 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#2D3748]/60">
          <p className="text-[#A1A1AA] text-xs">
            Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-[#A1A1AA] text-xs px-2">{page} / {pages}</span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= pages}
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

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="w-14 h-14 rounded-2xl bg-[#2D3748]/40 flex items-center justify-center">
        <Inbox className="w-7 h-7 text-[#A1A1AA]" />
      </div>
      <p className="text-[#F9FAFB] font-medium">No transactions found</p>
      <p className="text-[#A1A1AA] text-sm">Try adjusting your filters</p>
    </div>
  )
}
