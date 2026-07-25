import { motion } from 'framer-motion'
import { Users, CheckCircle2, Clock, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { formatCurrency, formatDate, cn } from '@/utils/cn'
import { useSplitGroups, useDeleteSplitGroup } from '@/hooks/useSplit'
import type { SplitGroup } from '@/types'

interface Props {
  selectedId: string | null
  onSelect: (group: SplitGroup) => void
}

export function SplitGroupList({ selectedId, onSelect }: Props) {
  const { data: groups, isLoading } = useSplitGroups()
  const { mutate: deleteGroup, isPending: deleting } = useDeleteSplitGroup()

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!groups?.length) {
    return (
      <Card className="flex flex-col items-center justify-center gap-3 py-12">
        <div className="w-12 h-12 rounded-2xl bg-[#2D3748]/40 flex items-center justify-center">
          <Users className="w-6 h-6 text-[#A1A1AA]" />
        </div>
        <p className="text-[#F9FAFB] font-medium text-sm">No groups yet</p>
        <p className="text-[#A1A1AA] text-xs">Create your first split group</p>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {groups.map((group, i) => {
        const settled = group.members.filter((m) => m.status === 'settled').length
        const isSelected = selectedId === group.id

        return (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <button
              onClick={() => onSelect(group)}
              className={cn(
                'w-full text-left rounded-[20px] p-4 border transition-all duration-200 cursor-pointer',
                isSelected
                  ? 'bg-[#10B981]/5 border-[#10B981]/30'
                  : 'bg-[#1A1F2E]/60 border-[#2D3748]/60 hover:border-[#2D3748]'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7]/20 to-[#10B981]/20 border border-[#A855F7]/20 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-[#A855F7]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#F9FAFB] font-medium text-sm truncate">{group.name}</p>
                    <p className="text-[#A1A1AA] text-xs mt-0.5">{formatDate(group.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Badge variant={group.status === 'settled' ? 'success' : 'warning'}>
                    {group.status}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    loading={deleting}
                    onClick={(e: React.MouseEvent) => {
                      e.stopPropagation()
                      deleteGroup(group.id)
                    }}
                    aria-label="Delete group"
                    className="p-1.5 text-[#A1A1AA] hover:text-[#DC2626]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[#F9FAFB] font-semibold text-sm">
                  {formatCurrency(group.totalAmount)}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                  {group.status === 'settled'
                    ? <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                    : <Clock className="w-3.5 h-3.5 text-[#FBBF24]" />}
                  {settled}/{group.members.length} settled
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2 h-1.5 bg-[#2D3748] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${group.members.length ? (settled / group.members.length) * 100 : 0}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.06 + 0.2 }}
                  className="h-full bg-gradient-to-r from-[#10B981] to-[#34D399] rounded-full"
                />
              </div>
            </button>
          </motion.div>
        )
      })}
    </div>
  )
}
