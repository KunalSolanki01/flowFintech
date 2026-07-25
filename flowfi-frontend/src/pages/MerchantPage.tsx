import { useState } from 'react'
import { MerchantStatsGrid } from '@/components/merchant/MerchantStatsGrid'
import { RevenueChart } from '@/components/merchant/RevenueChart'
import { MerchantTransactionTable } from '@/components/merchant/MerchantTransactionTable'
import { cn } from '@/utils/cn'

type Period = 'week' | 'month' | 'year'

export function MerchantPage() {
  const [period, setPeriod] = useState<Period>('month')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-display font-bold text-[#F9FAFB]">Merchant Dashboard</h2>
          <p className="text-[#A1A1AA] text-sm mt-1">Track your revenue, orders and settlements</p>
        </div>

        {/* Period switcher */}
        <div className="flex items-center gap-1 bg-[#1A1F2E] border border-[#2D3748] rounded-xl p-1">
          {(['week', 'month', 'year'] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 capitalize cursor-pointer',
                period === p
                  ? 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20'
                  : 'text-[#A1A1AA] hover:text-[#F9FAFB]'
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <MerchantStatsGrid />

      {/* Revenue chart */}
      <RevenueChart period={period} />

      {/* Transactions */}
      <MerchantTransactionTable />
    </div>
  )
}
