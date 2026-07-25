import { motion } from 'framer-motion'
import { CheckCircle2, Clock, User, IndianRupee } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatCurrency } from '@/utils/cn'
import { useSplitGroup, useSettleShare } from '@/hooks/useSplit'
import type { SplitGroup, SplitMember } from '@/types'

interface Props {
  group: SplitGroup
  onGroupUpdate: (group: SplitGroup) => void
}

export function SplitGroupDetail({ group }: Props) {
  const { data, isLoading } = useSplitGroup(group.id)
  const { mutate: settle, isPending } = useSettleShare()

  const current = data ?? group
  const totalOwed = current.members.reduce((sum, m) => sum + m.owes, 0)
  const totalPaid = current.members.reduce((sum, m) => sum + m.paid, 0)
  const settledCount = current.members.filter((m) => m.status === 'settled').length

  return (
    <div className="space-y-4">
      {/* Summary card */}
      <Card className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[#F9FAFB] font-display font-bold text-xl">{current.name}</h3>
            {current.description && (
              <p className="text-[#A1A1AA] text-sm mt-0.5">{current.description}</p>
            )}
          </div>
          <Badge variant={current.status === 'settled' ? 'success' : 'warning'}>
            {current.status}
          </Badge>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total Bill', value: formatCurrency(current.totalAmount), color: 'text-[#F9FAFB]' },
            { label: 'Total Paid', value: formatCurrency(totalPaid), color: 'text-[#22C55E]' },
            { label: 'Outstanding', value: formatCurrency(totalOwed), color: 'text-[#F97316]' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-[#0D1117]/60 rounded-xl p-3 text-center">
              <p className="text-[#A1A1AA] text-xs">{label}</p>
              <p className={`font-semibold text-sm mt-1 ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Overall progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-[#A1A1AA]">
            <span>{settledCount} of {current.members.length} members settled</span>
            <span>{current.members.length ? Math.round((settledCount / current.members.length) * 100) : 0}%</span>
          </div>
          <div className="h-2 bg-[#2D3748] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${current.members.length ? (settledCount / current.members.length) * 100 : 0}%` }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#10B981] to-[#34D399] rounded-full"
            />
          </div>
        </div>
      </Card>

      {/* Members */}
      <Card className="p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#2D3748]/60">
          <h4 className="text-[#F9FAFB] font-semibold">Members</h4>
        </div>

        <div className="divide-y divide-[#2D3748]/40">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-4">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-8 w-24 rounded-xl" />
                </div>
              ))
            : current.members.map((member, i) => (
                <MemberRow
                  key={member.id}
                  member={member}
                  index={i}
                  groupId={current.id}
                  onSettle={() => settle({ groupId: current.id, memberId: member.id })}
                  settling={isPending}
                />
              ))}
        </div>
      </Card>
    </div>
  )
}

interface MemberRowProps {
  member: SplitMember
  index: number
  groupId: string
  onSettle: () => void
  settling: boolean
}

function MemberRow({ member, index, onSettle, settling }: MemberRowProps) {
  const isSettled = member.status === 'settled'
  const sharePercent = member.share > 0
    ? Math.round((member.paid / member.share) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="px-6 py-4"
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#10B981]/20 to-[#A855F7]/20 border border-[#2D3748] flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-[#A1A1AA]" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[#F9FAFB] text-sm font-medium truncate">{member.name}</p>
            {isSettled && <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] flex-shrink-0" />}
          </div>
          <p className="text-[#A1A1AA] text-xs truncate">{member.email}</p>

          {/* Per-member progress */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1 bg-[#2D3748] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(sharePercent, 100)}%` }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.05 + 0.1 }}
                className={`h-full rounded-full ${isSettled ? 'bg-[#22C55E]' : 'bg-[#FBBF24]'}`}
              />
            </div>
            <span className="text-[#A1A1AA] text-xs flex-shrink-0">{sharePercent}%</span>
          </div>
        </div>

        {/* Amounts + action */}
        <div className="text-right flex-shrink-0 space-y-1">
          <div className="flex items-center justify-end gap-1 text-sm font-semibold text-[#F9FAFB]">
            <IndianRupee className="w-3.5 h-3.5 text-[#A1A1AA]" />
            {formatCurrency(member.share).replace('₹', '')}
          </div>
          {member.owes > 0 && (
            <p className="text-[#F97316] text-xs">owes {formatCurrency(member.owes)}</p>
          )}
          {!isSettled ? (
            <Button
              size="sm"
              variant="outline"
              loading={settling}
              onClick={onSettle}
              className="mt-1 text-xs px-3 py-1"
            >
              <Clock className="w-3 h-3" />
              Mark Settled
            </Button>
          ) : (
            <Badge variant="success">Settled</Badge>
          )}
        </div>
      </div>
    </motion.div>
  )
}
