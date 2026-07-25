import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SplitGroupList } from '@/components/split/SplitGroupList'
import { SplitGroupDetail } from '@/components/split/SplitGroupDetail'
import { CreateSplitModal } from '@/components/split/CreateSplitModal'
import type { SplitGroup } from '@/types'

export function SplitPage() {
  const [selectedGroup, setSelectedGroup] = useState<SplitGroup | null>(null)
  const [showCreate, setShowCreate] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-[#F9FAFB]">Expense Split</h2>
          <p className="text-[#A1A1AA] text-sm mt-1">Split bills and track who owes what</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4" />
          New Split
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
        {/* Group list */}
        <SplitGroupList
          selectedId={selectedGroup?.id ?? null}
          onSelect={setSelectedGroup}
        />

        {/* Group detail */}
        <AnimatePresence mode="wait">
          {selectedGroup ? (
            <motion.div
              key={selectedGroup.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <SplitGroupDetail
                group={selectedGroup}
                onGroupUpdate={setSelectedGroup}
              />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="hidden lg:flex items-center justify-center rounded-[20px] border border-dashed border-[#2D3748] bg-[#1A1F2E]/30"
              style={{ minHeight: 320 }}
            >
              <div className="text-center space-y-2">
                <p className="text-[#A1A1AA] font-medium">Select a group</p>
                <p className="text-[#A1A1AA] text-sm">or create a new split</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Create modal */}
      <AnimatePresence>
        {showCreate && (
          <CreateSplitModal onClose={() => setShowCreate(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
