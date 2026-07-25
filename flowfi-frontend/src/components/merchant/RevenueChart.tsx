import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatCurrency } from '@/utils/cn'
import { useMerchantRevenue } from '@/hooks/useMerchant'

interface Props {
  period: 'week' | 'month' | 'year'
}

interface TooltipProps {
  active?: boolean
  payload?: { value: number }[]
  label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#1A1F2E] border border-[#2D3748] rounded-xl px-4 py-3 shadow-xl">
      <p className="text-[#A1A1AA] text-xs mb-1">{label}</p>
      <p className="text-[#10B981] font-semibold text-sm">{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

export function RevenueChart({ period }: Props) {
  const { data, isLoading } = useMerchantRevenue(period)

  const chartData = data
    ? data.labels.map((label, i) => ({ label, revenue: data.values[i] }))
    : []

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[#F9FAFB] font-semibold">Revenue Overview</h3>
          <p className="text-[#A1A1AA] text-xs mt-0.5 capitalize">{period}ly breakdown</p>
        </div>
        {data && (
          <div className="text-right">
            <p className="text-[#A1A1AA] text-xs">Total</p>
            <p className="text-[#10B981] font-semibold text-sm">
              {formatCurrency(data.values.reduce((a, b) => a + b, 0))}
            </p>
          </div>
        )}
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: '#A1A1AA', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#A1A1AA', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2D3748', strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              strokeWidth={2}
              fill="url(#revenueGradient)"
              dot={false}
              activeDot={{ r: 5, fill: '#10B981', stroke: '#0D1117', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
