import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, CameraOff, Keyboard } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { QRPaymentData } from '@/types'
import toast from 'react-hot-toast'

interface QRScannerProps {
  onScanSuccess: (data: QRPaymentData) => void
}

export function QRScanner({ onScanSuccess }: QRScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const [scanning, setScanning] = useState(false)
  const [manualMode, setManualMode] = useState(false)
  const [manualInput, setManualInput] = useState('')
  const SCANNER_ID = 'qr-scanner-region'

  const startScanner = async () => {
    try {
      const scanner = new Html5Qrcode(SCANNER_ID)
      scannerRef.current = scanner
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          handleDecoded(decodedText)
          stopScanner()
        },
        () => {}
      )
      setScanning(true)
    } catch {
      toast.error('Camera access denied. Use manual input instead.')
      setManualMode(true)
    }
  }

  const stopScanner = async () => {
    if (scannerRef.current?.isScanning) {
      await scannerRef.current.stop()
    }
    setScanning(false)
  }

  const handleDecoded = (text: string) => {
    try {
      const data: QRPaymentData = JSON.parse(text)
      if (!data.userId || !data.name) throw new Error()
      onScanSuccess(data)
    } catch {
      toast.error('Invalid QR code. Please scan a valid FlowFi QR.')
    }
  }

  const handleManualSubmit = () => {
    if (!manualInput.trim()) return
    handleDecoded(manualInput.trim())
  }

  useEffect(() => {
    return () => { stopScanner() }
  }, [])

  return (
    <Card className="space-y-5">
      {/* Mode toggle */}
      <div className="flex gap-2">
        <Button
          variant={!manualMode ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => { setManualMode(false); stopScanner() }}
        >
          <Camera className="w-4 h-4" /> Camera
        </Button>
        <Button
          variant={manualMode ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => { setManualMode(true); stopScanner() }}
        >
          <Keyboard className="w-4 h-4" /> Manual
        </Button>
      </div>

      {!manualMode ? (
        <div className="space-y-4">
          {/* Scanner viewport */}
          <div className="relative rounded-2xl overflow-hidden bg-[#0D1117] border border-[#2D3748]" style={{ minHeight: 280 }}>
            <div id={SCANNER_ID} className="w-full" />
            {!scanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-[#10B981]" />
                </div>
                <p className="text-[#A1A1AA] text-sm">Camera is off</p>
              </div>
            )}
            {/* Scan frame overlay */}
            {scanning && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-52 h-52 border-2 border-[#10B981] rounded-2xl relative">
                  <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#10B981] rounded-tl-lg" />
                  <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#10B981] rounded-tr-lg" />
                  <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#10B981] rounded-bl-lg" />
                  <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#10B981] rounded-br-lg" />
                </div>
              </div>
            )}
          </div>

          <Button
            className="w-full"
            variant={scanning ? 'danger' : 'primary'}
            onClick={scanning ? stopScanner : startScanner}
          >
            {scanning ? (
              <><CameraOff className="w-4 h-4" /> Stop Scanner</>
            ) : (
              <><Camera className="w-4 h-4" /> Start Scanner</>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-[#A1A1AA] text-sm">Paste the QR code data or UPI ID manually</p>
          <Input
            label="QR Data / UPI ID"
            placeholder="Paste QR data here..."
            value={manualInput}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setManualInput(e.target.value)}
          />
          <Button className="w-full" onClick={handleManualSubmit} disabled={!manualInput.trim()}>
            Proceed to Pay
          </Button>
        </div>
      )}
    </Card>
  )
}
