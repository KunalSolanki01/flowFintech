import { useEffect, useRef, useState } from 'react'
import QRCodeLib from 'qrcode'
import { Download, Share2, Copy, Check } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Skeleton } from '@/components/ui/Skeleton'
import type { QRPaymentData } from '@/types'
import toast from 'react-hot-toast'

// Mock current user — replace with auth context when FE Dev 1 provides it
const MOCK_USER: QRPaymentData = {
  userId: 'usr_001',
  name: 'John Doe',
  upiId: 'johndoe@flowfi',
}

export function QRGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  const qrData: QRPaymentData = {
    ...MOCK_USER,
    ...(amount && { amount: parseFloat(amount) }),
    ...(note && { note }),
  }

  useEffect(() => {
    if (!canvasRef.current) return
    setLoading(true)
    QRCodeLib.toCanvas(canvasRef.current, JSON.stringify(qrData), {
      width: 240,
      margin: 2,
      color: { dark: '#F9FAFB', light: '#1A1F2E' },
    }).finally(() => setLoading(false))
  }, [amount, note])

  const handleDownload = () => {
    if (!canvasRef.current) return
    const link = document.createElement('a')
    link.download = 'flowfi-qr.png'
    link.href = canvasRef.current.toDataURL()
    link.click()
  }

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(MOCK_USER.upiId ?? '')
    setCopied(true)
    toast.success('UPI ID copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="space-y-6">
      {/* QR Canvas */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative p-4 bg-[#1A1F2E] rounded-2xl border border-[#2D3748]">
          {loading && (
            <Skeleton className="absolute inset-4 rounded-xl" />
          )}
          <canvas ref={canvasRef} className="rounded-xl block" />
        </div>

        <div className="text-center">
          <p className="text-[#F9FAFB] font-semibold">{MOCK_USER.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-[#A1A1AA] text-sm">{MOCK_USER.upiId}</p>
            <button
              onClick={handleCopyUPI}
              className="text-[#10B981] hover:text-[#34D399] transition-colors"
              aria-label="Copy UPI ID"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Optional amount & note */}
      <div className="space-y-3">
        <Input
          label="Amount (optional)"
          type="number"
          placeholder="₹ 0.00"
          value={amount}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
          min="0"
        />
        <Input
          label="Note (optional)"
          placeholder="What's this for?"
          value={note}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNote(e.target.value)}
          maxLength={60}
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={handleDownload}>
          <Download className="w-4 h-4" />
          Download
        </Button>
        <Button
          variant="secondary"
          className="flex-1"
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: 'Pay me on FlowFi', text: `Pay ${MOCK_USER.name} via FlowFi` })
            } else {
              toast('Share not supported on this device', { icon: 'ℹ️' })
            }
          }}
        >
          <Share2 className="w-4 h-4" />
          Share
        </Button>
      </div>
    </Card>
  )
}
