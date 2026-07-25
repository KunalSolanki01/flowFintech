import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownLeft, Plus, Send, CreditCard, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { mockWalletCards, mockTransactions } from '@/lib/mockData'
import { cn } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

function WalletCard({ card, index }: { card: typeof mockWalletCards[0]; index: number }) {
  const gradients = [
    'from-primary/30 to-secondary/10',
    'from-ai/30 to-primary/10',
    'from-accent/30 to-warning/10',
  ]
  return (
    <motion.div variants={fadeUp}>
      <div className={cn('glass rounded-[20px] p-6 bg-gradient-to-br relative overflow-hidden', gradients[index % 3])}>
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted font-medium">{card.label}</p>
            <CreditCard size={18} className="text-muted" />
          </div>
          <p className="font-display font-bold text-3xl text-text mb-1">
            ${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-muted mb-4">{card.currency}</p>
          <div className={cn('flex items-center gap-1 text-xs font-medium', card.changePercent >= 0 ? 'text-success' : 'text-error')}>
            {card.changePercent >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {card.changePercent >= 0 ? '+' : ''}{card.changePercent}% ({card.changePercent >= 0 ? '+' : ''}${card.change.toFixed(2)})
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Wallet() {
  const { data, isLoading } = useQuery({
    queryKey: ['wallet'],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 600))
      return { cards: mockWalletCards, transactions: mockTransactions }
    },
  })

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
      <motion.div variants={fadeUp} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-text">Wallet</h1>
          <p className="text-muted text-sm mt-1">Manage your accounts</p>
        </div>
        <Button size="sm">
          <Plus size={16} /> Add Account
        </Button>
      </motion.div>

      {/* Wallet Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-44" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {data?.cards.map((card, i) => <WalletCard key={card.id} card={card} index={i} />)}
        </div>
      )}

      {/* Quick Actions */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Send, label: 'Send', color: 'text-primary bg-primary/10' },
                { icon: ArrowDownLeft, label: 'Receive', color: 'text-success bg-success/10' },
                { icon: Plus, label: 'Top Up', color: 'text-accent bg-accent/10' },
                { icon: CreditCard, label: 'Pay', color: 'text-ai bg-ai/10' },
              ].map(({ icon: Icon, label, color }) => (
                <button key={label} className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-border/30 transition-colors">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', color)}>
                    <Icon size={18} />
                  </div>
                  <span className="text-xs font-medium text-muted">{label}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* All Transactions */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Transactions</CardTitle>
              <span className="text-xs text-muted">{data?.transactions.length} total</span>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col gap-3">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14" />)}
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
                      <span className={cn('text-xs px-2 py-0.5 rounded-full capitalize',
                        tx.status === 'completed' ? 'bg-success/10 text-success' :
                        tx.status === 'pending' ? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                      )}>{tx.status}</span>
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
