import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import type { TransactionFilters as TFilters, TransactionType, TransactionStatus } from '@/types'

interface Props {
  filters: TFilters
  onChange: (filters: TFilters) => void
}

const TYPES: { label: string; value: TransactionType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Credit', value: 'credit' },
  { label: 'Debit', value: 'debit' },
  { label: 'Transfer', value: 'transfer' },
  { label: 'Payment', value: 'payment' },
  { label: 'Refund', value: 'refund' },
]

const STATUSES: { label: string; value: TransactionStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Success', value: 'success' },
  { label: 'Pending', value: 'pending' },
  { label: 'Failed', value: 'failed' },
]

export function TransactionFilters({ filters, onChange }: Props) {
  const [search, setSearch] = useState(filters.search ?? '')

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => onChange({ ...filters, search, page: 1 }), 400)
    return () => clearTimeout(t)
  }, [search])

  const set = (patch: Partial<TFilters>) => onChange({ ...filters, ...patch, page: 1 })

  const hasActiveFilters =
    filters.type && filters.type !== 'all' ||
    filters.status && filters.status !== 'all' ||
    filters.startDate || filters.endDate || filters.search

  return (
    <div className="space-y-3">
      {/* Search */}
      <Input
        placeholder="Search by description, merchant, reference..."
        leftIcon={<Search className="w-4 h-4" />}
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
        rightIcon={
          search ? (
            <button onClick={() => setSearch('')} aria-label="Clear search">
              <X className="w-4 h-4 hover:text-[#F9FAFB] transition-colors" />
            </button>
          ) : undefined
        }
      />

      <div className="flex flex-wrap gap-3">
        {/* Type filter */}
        <div className="flex items-center gap-1 bg-[#1A1F2E] border border-[#2D3748] rounded-xl p-1">
          {TYPES.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => set({ type: value })}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer',
                (filters.type ?? 'all') === value
                  ? 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20'
                  : 'text-[#A1A1AA] hover:text-[#F9FAFB]'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1 bg-[#1A1F2E] border border-[#2D3748] rounded-xl p-1">
          {STATUSES.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => set({ status: value })}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer',
                (filters.status ?? 'all') === value
                  ? 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20'
                  : 'text-[#A1A1AA] hover:text-[#F9FAFB]'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Date range */}
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={filters.startDate ?? ''}
            onChange={(e) => set({ startDate: e.target.value })}
            className="bg-[#1A1F2E] border border-[#2D3748] rounded-xl px-3 py-2 text-xs text-[#A1A1AA] focus:outline-none focus:border-[#10B981] transition-colors"
            aria-label="Start date"
          />
          <span className="text-[#A1A1AA] text-xs">to</span>
          <input
            type="date"
            value={filters.endDate ?? ''}
            onChange={(e) => set({ endDate: e.target.value })}
            className="bg-[#1A1F2E] border border-[#2D3748] rounded-xl px-3 py-2 text-xs text-[#A1A1AA] focus:outline-none focus:border-[#10B981] transition-colors"
            aria-label="End date"
          />
        </div>

        {/* Clear all */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { setSearch(''); onChange({ page: 1, limit: filters.limit }) }}
          >
            <X className="w-3.5 h-3.5" /> Clear
          </Button>
        )}
      </div>
    </div>
  )
}
