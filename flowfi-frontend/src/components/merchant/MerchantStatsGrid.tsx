import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, ShoppingBag, Clock, Percent } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { formatCurrency } from '@/utils/cn'
import { useMerchantStats } from '@/hooks/useMerchant'

interface StatCardProps {
  label: string
  value: string
  change?: number
  icon: React.ReactNode
  iconBg: string
  index: number
}

function StatCard({ label, value, change, icon, iconBg, index }: StatCardProps) {
  const isPositive = (change ?? 0) >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
            {icon}
          </div>
          {change !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-[#22C55E]' : 'text-[#DC2626]'}`}>
              {isPositive
                ? <TrendingUp className="w-3.5 h-3.5" />
                : <TrendingDown className="w-3.5 h-3.5" />}
              {Math.abs(change)}%
            </div>
          )}
        </div>
        <div>
          <p className="text-[#A1A1AA] text-xs font-medium uppercase tracking-wide">{label}</p>
          <p className="text-[#F9FAFB] text-2xl font-display font-bold mt-1">{value}</p>
        </div>
      </Card>
    </motion.div>
  )
}

export function MerchantStatsGrid() {
  const { data, isLoading } = useMerchantStats()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  const stats: StatCardProps[] = [
    {
      label: 'Total Revenue',
      value: formatCurrency(data?.totalRevenue ?? 0),
      change: data?.revenueChange,
      icon: <TrendingUp className="w-5 h-5 text-[#10B981]" />,
      iconBg: 'bg-[#10B981]/10 border border-[#10B981]/20',
      index: 0,
    },
    {
      label: 'Total Orders',
      value: (data?.totalOrders ?? 0).toLocaleString(),
      change: data?.ordersChange,
      icon: <ShoppingBag className="w-5 h-5 text-[#A855F7]" />,
      iconBg: 'bg-[#A855F7]/10 border border-[#A855F7]/20',
      index: 1,
    },
    {
      label: 'Pending Settlements',
      value: formatCurrency(data?.pendingSettlements ?? 0),
      icon: <Clock className="w-5 h-5 text-[#FBBF24]" />,
      iconBg: 'bg-[#FBBF24]/10 border border-[#FBBF24]/20',
      index: 2,
    },
    {
      label: 'Success Rate',
      value: `${data?.successRate ?? 0}%`,
      icon: <Percent className="w-5 h-5 text-[#22C55E]" />,
      iconBg: 'bg-[#22C55E]/10 border border-[#22C55E]/20',
      index: 3,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((s) => <StatCard key={s.label} {...s} />)}
    </div>
  )
}
