import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QrCode, ScanLine } from 'lucide-react'
import { QRGenerator } from '@/components/qr/QRGenerator'
import { QRScanner } from '@/components/qr/QRScanner'
import { PaymentConfirmModal } from '@/components/qr/PaymentConfirmModal'
import type { QRPaymentData } from '@/types'

type Tab = 'generate' | 'scan'

export function QRPaymentsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('generate')
  const [scannedData, setScannedData] = useState<QRPaymentData | null>(null)

  const handleScanSuccess = (data: QRPaymentData) => setScannedData(data)
  const handleModalClose = () => setScannedData(null)

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-[#F9FAFB]">QR Payments</h2>
        <p className="text-[#A1A1AA] text-sm mt-1">Generate or scan a QR code to pay instantly</p>
      </div>

      {/* Tab switcher */}
      <div className="flex bg-[#1A1F2E] border border-[#2D3748] rounded-2xl p-1">
        {(['generate', 'scan'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="relative flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer"
          >
            {activeTab === tab && (
              <motion.div
                layoutId="qr-tab-indicator"
                className="absolute inset-0 bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className={`relative z-10 flex items-center gap-2 ${activeTab === tab ? 'text-[#10B981]' : 'text-[#A1A1AA]'}`}>
              {tab === 'generate' ? <QrCode className="w-4 h-4" /> : <ScanLine className="w-4 h-4" />}
              {tab === 'generate' ? 'My QR Code' : 'Scan & Pay'}
            </span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'generate' ? (
            <QRGenerator />
          ) : (
            <QRScanner onScanSuccess={handleScanSuccess} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Payment confirm modal */}
      <AnimatePresence>
        {scannedData && (
          <PaymentConfirmModal
            data={scannedData}
            onClose={handleModalClose}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
