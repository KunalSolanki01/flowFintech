import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Plus, Trash2, Users, IndianRupee, SplitSquareHorizontal } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useCreateSplitGroup } from '@/hooks/useSplit'

const memberSchema = z.object({
  email: z.string().email('Invalid email'),
  share: z.coerce.number().positive('Share must be > 0'),
})

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().max(100).optional(),
  totalAmount: z.coerce.number().positive('Total amount must be > 0'),
  members: z.array(memberSchema).min(2, 'Add at least 2 members'),
})

type FormValues = z.infer<typeof schema>

interface Props {
  onClose: () => void
}

export function CreateSplitModal({ onClose }: Props) {
  const [step, setStep] = useState<1 | 2>(1)
  const { mutate: createGroup, isPending } = useCreateSplitGroup(onClose)

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema) as import('react-hook-form').Resolver<FormValues>,
    defaultValues: { members: [{ email: '', share: 0 }, { email: '', share: 0 }] },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'members' })

  const totalAmount = watch('totalAmount')
  const members = watch('members')

  const splitEvenly = () => {
    if (!totalAmount || !members.length) return
    const share = parseFloat((totalAmount / members.length).toFixed(2))
    members.forEach((_, i) => setValue(`members.${i}.share`, share))
  }

  const totalShares = members.reduce((sum, m) => sum + (Number(m.share) || 0), 0)
  const sharesMatch = Math.abs(totalShares - (Number(totalAmount) || 0)) < 0.01

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
        className="w-full max-w-lg max-h-[90vh] flex flex-col"
      >
        <Card className="relative flex flex-col gap-5 overflow-hidden max-h-[90vh]">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#F9FAFB] transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div>
            <h3 className="text-[#F9FAFB] font-semibold text-lg">Create Split Group</h3>
            <div className="flex items-center gap-2 mt-3">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                    step >= s ? 'bg-[#10B981] text-white' : 'bg-[#2D3748] text-[#A1A1AA]'
                  }`}>
                    {s}
                  </div>
                  <span className={`text-xs ${step >= s ? 'text-[#F9FAFB]' : 'text-[#A1A1AA]'}`}>
                    {s === 1 ? 'Group Details' : 'Add Members'}
                  </span>
                  {s < 2 && <div className="w-8 h-px bg-[#2D3748]" />}
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit((v) => createGroup(v))}
            className="flex flex-col gap-5 overflow-hidden"
          >
            {/* Scrollable content */}
            <div className="overflow-y-auto flex-1 space-y-4 pr-1">
              {step === 1 ? (
                <>
                  <Input
                    label="Group Name"
                    placeholder="e.g. Goa Trip, Office Lunch"
                    leftIcon={<Users className="w-4 h-4" />}
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  <Input
                    label="Description (optional)"
                    placeholder="What's this split for?"
                    error={errors.description?.message}
                    {...register('description')}
                  />
                  <Input
                    label="Total Amount (₹)"
                    type="number"
                    placeholder="0.00"
                    leftIcon={<IndianRupee className="w-4 h-4" />}
                    error={errors.totalAmount?.message}
                    {...register('totalAmount')}
                  />
                </>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[#A1A1AA] text-sm">{fields.length} members</p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={splitEvenly}
                    >
                      <SplitSquareHorizontal className="w-3.5 h-3.5" />
                      Split Evenly
                    </Button>
                  </div>

                  {fields.map((field, i) => (
                    <motion.div
                      key={field.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-2"
                    >
                      <div className="flex-1">
                        <Input
                          placeholder={`Member ${i + 1} email`}
                          error={errors.members?.[i]?.email?.message}
                          {...register(`members.${i}.email`)}
                        />
                      </div>
                      <div className="w-28">
                        <Input
                          type="number"
                          placeholder="Share ₹"
                          error={errors.members?.[i]?.share?.message}
                          {...register(`members.${i}.share`)}
                        />
                      </div>
                      {fields.length > 2 && (
                        <button
                          type="button"
                          onClick={() => remove(i)}
                          className="mt-2.5 text-[#A1A1AA] hover:text-[#DC2626] transition-colors flex-shrink-0"
                          aria-label="Remove member"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </motion.div>
                  ))}

                  {/* Shares total indicator */}
                  <div className={`flex items-center justify-between text-xs px-1 ${sharesMatch ? 'text-[#22C55E]' : 'text-[#F97316]'}`}>
                    <span>Total shares: ₹{totalShares.toFixed(2)}</span>
                    <span>{sharesMatch ? '✓ Matches total' : `Difference: ₹${Math.abs(totalShares - (Number(totalAmount) || 0)).toFixed(2)}`}</span>
                  </div>

                  {errors.members?.root?.message && (
                    <p className="text-xs text-[#DC2626]">{errors.members.root.message}</p>
                  )}

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => append({ email: '', share: 0 })}
                  >
                    <Plus className="w-4 h-4" />
                    Add Member
                  </Button>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex gap-3 pt-2 border-t border-[#2D3748]/60">
              {step === 1 ? (
                <>
                  <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    className="flex-1"
                    onClick={() => setStep(2)}
                  >
                    Next: Add Members
                  </Button>
                </>
              ) : (
                <>
                  <Button type="button" variant="secondary" className="flex-1" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    loading={isPending}
                    disabled={!sharesMatch}
                  >
                    Create Split
                  </Button>
                </>
              )}
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  )
}
