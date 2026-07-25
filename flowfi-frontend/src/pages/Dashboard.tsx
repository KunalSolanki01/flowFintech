import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, Sparkles } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuthStore } from '@/store/authStore'
import { mockChartData, mockTransactions, mockSpendingData } from '@/lib/mockData'
import { cn } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

function StatCard({ label, value, sub, positive }: { label: string; value: string; sub: string; positive: boolean }) {
  return (
    <motion.div variants={fadeUp}>
      <Card className="flex flex-col gap-3">
        <p className="text-sm text-muted">{label}</p>
        <p className="font-display font-bold text-2xl text-text">{value}</p>
        <div className={cn('flex items-center gap-1 text-xs font-medium', positive ? 'text-success' : 'text-error')}>
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {sub}
        </div>
      </Card>
    </motion.div>
  )
}

export default function Dashboard() {
  const { user } = useAuthStore()

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 600))
      return { transactions: mockTransactions.slice(0, 5), chart: mockChartData, spending: mockSpendingData }
    },
  })

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-text">Good morning, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-muted text-sm mt-1">Here's your financial overview</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-ai/10 border border-ai/20">
          <Sparkles size={14} className="text-ai" />
          <span className="text-xs font-medium text-ai">AI Insights</span>
        </div>
      </motion.div>

      {/* Stats */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Total Balance" value="$24,850.75" sub="+5.3% this month" positive />
          <StatCard label="Monthly Income" value="$6,450.00" sub="+12% vs last month" positive />
          <StatCard label="Monthly Expenses" value="$3,580.00" sub="+3.2% vs last month" positive={false} />
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={fadeUp} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Income vs Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-48" /> : (
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={data?.chart}>
                    <defs>
                      <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="expenses" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fill: '#A1A1AA', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#A1A1AA', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#1A1F2E', border: '1px solid #2D3748', borderRadius: 12, color: '#F9FAFB' }} />
                    <Area type="monotone" dataKey="income" stroke="#10B981" fill="url(#income)" strokeWidth={2} />
                    <Area type="monotone" dataKey="expenses" stroke="#F97316" fill="url(#expenses)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Spending</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-48" /> : (
                <>
                  <ResponsiveContainer width="100%" height={140}>
                    <PieChart>
                      <Pie data={data?.spending} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" strokeWidth={0}>
                        {data?.spending.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-col gap-2 mt-2">
                    {data?.spending.map((s) => (
                      <div key={s.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                          <span className="text-muted">{s.name}</span>
                        </div>
                        <span className="text-text font-medium">{s.value}%</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col gap-3">
                {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14" />)}
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-border/50">
                {data?.transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', tx.type === 'credit' ? 'bg-success/10' : 'bg-error/10')}>
                        {tx.type === 'credit'
                          ? <ArrowDownLeft size={16} className="text-success" />
                          : <ArrowUpRight size={16} className="text-error" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text">{tx.description}</p>
                        <p className="text-xs text-muted">{tx.category} · {tx.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn('text-sm font-semibold', tx.type === 'credit' ? 'text-success' : 'text-text')}>
                        {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                      </p>
                      <p className={cn('text-xs capitalize', tx.status === 'pending' ? 'text-warning' : 'text-muted')}>{tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
