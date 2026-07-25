import { motion } from 'framer-motion'
import { X, Copy, Check, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, CreditCard, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/utils/cn'
import type { Transaction, TransactionType, TransactionStatus } from '@/types'
import toast from 'react-hot-toast'

interface Props {
  transaction: Transaction
  onClose: () => void
}

const typeIcon: Record<TransactionType, React.ReactNode> = {
  credit: <ArrowDownLeft className="w-5 h-5 text-[#22C55E]" />,
  debit: <ArrowUpRight className="w-5 h-5 text-[#DC2626]" />,
  transfer: <ArrowLeftRight className="w-5 h-5 text-[#FBBF24]" />,
  payment: <CreditCard className="w-5 h-5 text-[#A855F7]" />,
  refund: <RotateCcw className="w-5 h-5 text-[#10B981]" />,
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

export function TransactionDetailModal({ transaction: tx, onClose }: Props) {
  const [copied, setCopied] = useState(false)

  const copyRef = () => {
    navigator.clipboard.writeText(tx.reference)
    setCopied(true)
    toast.success('Reference copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  const rows: { label: string; value: string }[] = [
    { label: 'Reference', value: tx.reference },
    { label: 'Category', value: tx.category ?? '—' },
    { label: 'Merchant', value: tx.merchant ?? '—' },
    { label: 'Date', value: formatDateTime(tx.createdAt) },
    { label: 'Updated', value: formatDateTime(tx.updatedAt) },
    ...(tx.sender ? [{ label: 'From', value: tx.sender.name }] : []),
    ...(tx.receiver ? [{ label: 'To', value: tx.receiver.name }] : []),
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Card className="relative space-y-5">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#F9FAFB] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Amount hero */}
          <div className="flex flex-col items-center gap-3 pt-2 pb-4 border-b border-[#2D3748]/60">
            <div className="w-14 h-14 rounded-2xl bg-[#1A1F2E] border border-[#2D3748] flex items-center justify-center">
              {typeIcon[tx.type]}
            </div>
            <div className="text-center">
              <p className={`text-3xl font-display font-bold ${amountColor[tx.type]}`}>
                {['credit', 'refund'].includes(tx.type) ? '+' : '-'}
                {formatCurrency(tx.amount, tx.currency)}
              </p>
              <p className="text-[#A1A1AA] text-sm mt-1">{tx.description}</p>
            </div>
            <Badge variant={statusVariant[tx.status]}>{tx.status}</Badge>
          </div>

          {/* Details */}
          <div className="space-y-3">
            {rows.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-[#A1A1AA] text-sm">{label}</span>
                <span className="text-[#F9FAFB] text-sm font-medium text-right max-w-[60%] truncate">{value}</span>
              </div>
            ))}

            {/* Reference with copy */}
            <div className="flex items-center justify-between pt-1 border-t border-[#2D3748]/60">
              <span className="text-[#A1A1AA] text-sm">Ref ID</span>
              <div className="flex items-center gap-2">
                <span className="text-[#F9FAFB] text-xs font-mono">{tx.reference}</span>
                <button
                  onClick={copyRef}
                  className="text-[#10B981] hover:text-[#34D399] transition-colors"
                  aria-label="Copy reference"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          <Button variant="secondary" className="w-full" onClick={onClose}>
            Close
          </Button>
        </Card>
      </motion.div>
    </div>
  )
}
