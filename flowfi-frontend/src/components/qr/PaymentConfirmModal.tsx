import { motion } from 'framer-motion'
import { X, User, IndianRupee, FileText, Lock, CheckCircle2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation } from '@tanstack/react-query'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { transactionService } from '@/services/transactionService'
import type { QRPaymentData } from '@/types'
import toast from 'react-hot-toast'
import { useState } from 'react'

const schema = z.object({
  amount: z.coerce.number().positive('Amount must be greater than 0'),
  note: z.string().max(60).optional(),
  pin: z.string().length(4, 'PIN must be 4 digits').regex(/^\d+$/, 'PIN must be numeric'),
})

type FormValues = z.infer<typeof schema>

interface PaymentConfirmModalProps {
  data: QRPaymentData
  onClose: () => void
}

export function PaymentConfirmModal({ data, onClose }: PaymentConfirmModalProps) {
  const [success, setSuccess] = useState(false)

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormValues>({
    resolver: zodResolver(schema) as import('react-hook-form').Resolver<FormValues>,
    defaultValues: { amount: data.amount ?? ('' as unknown as number), note: data.note ?? '' },
  })

  const amount = watch('amount')

  const { mutate, isPending } = useMutation({
    mutationFn: (values: FormValues) =>
      transactionService.sendMoney({
        receiverId: data.userId,
        amount: values.amount,
        note: values.note,
        pin: values.pin,
      }),
    onSuccess: () => {
      setSuccess(true)
      toast.success(`₹${amount} sent to ${data.name}!`)
      setTimeout(onClose, 2000)
    },
    onError: () => toast.error('Payment failed. Please try again.'),
  })

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Card className="relative space-y-5">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#F9FAFB] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {success ? (
            <div className="flex flex-col items-center gap-4 py-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.4 }}
                className="w-16 h-16 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center"
              >
                <CheckCircle2 className="w-8 h-8 text-[#22C55E]" />
              </motion.div>
              <div className="text-center">
                <p className="text-[#F9FAFB] font-semibold text-lg">Payment Sent!</p>
                <p className="text-[#A1A1AA] text-sm mt-1">₹{amount} sent to {data.name}</p>
              </div>
            </div>
          ) : (
            <>
              <div>
                <h3 className="text-[#F9FAFB] font-semibold text-lg">Confirm Payment</h3>
                <p className="text-[#A1A1AA] text-sm mt-0.5">Review details before sending</p>
              </div>

              {/* Receiver info */}
              <div className="flex items-center gap-3 p-3 bg-[#0D1117]/60 rounded-xl border border-[#2D3748]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#10B981] to-[#34D399] flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[#F9FAFB] font-medium text-sm">{data.name}</p>
                  <p className="text-[#A1A1AA] text-xs">{data.upiId ?? data.userId}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit((v) => mutate(v as FormValues))} className="space-y-4">
                <Input
                  label="Amount (₹)"
                  type="number"
                  placeholder="0.00"
                  leftIcon={<IndianRupee className="w-4 h-4" />}
                  error={errors.amount?.message}
                  readOnly={!!data.amount}
                  {...register('amount')}
                />
                <Input
                  label="Note (optional)"
                  placeholder="Add a note..."
                  leftIcon={<FileText className="w-4 h-4" />}
                  error={errors.note?.message}
                  {...register('note')}
                />
                <Input
                  label="4-digit PIN"
                  type="password"
                  placeholder="••••"
                  maxLength={4}
                  leftIcon={<Lock className="w-4 h-4" />}
                  error={errors.pin?.message}
                  {...register('pin')}
                />

                <div className="flex gap-3 pt-1">
                  <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1" loading={isPending}>
                    Pay Now
                  </Button>
                </div>
              </form>
            </>
          )}
        </Card>
      </motion.div>
    </div>
  )
}
