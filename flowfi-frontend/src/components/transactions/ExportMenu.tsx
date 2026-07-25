import { useState, useRef } from 'react'
import { Download, FileText, FileSpreadsheet, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { transactionService } from '@/services/transactionService'
import type { TransactionFilters } from '@/types'
import toast from 'react-hot-toast'
import { useOutsideClick } from '@/hooks/useOutsideClick'

interface Props {
  filters: TransactionFilters
}

export function ExportMenu({ filters }: Props) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState<'csv' | 'pdf' | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useOutsideClick(ref, () => setOpen(false))

  const handleExport = async (type: 'csv' | 'pdf') => {
    setLoading(type)
    setOpen(false)
    try {
      const { data } = type === 'csv'
        ? await transactionService.exportCSV(filters)
        : await transactionService.exportPDF(filters)

      const url = URL.createObjectURL(new Blob([data]))
      const link = document.createElement('a')
      link.href = url
      link.download = `transactions.${type}`
      link.click()
      URL.revokeObjectURL(url)
      toast.success(`Exported as ${type.toUpperCase()}`)
    } catch {
      toast.error('Export failed. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setOpen(!open)}
        loading={loading !== null}
      >
        <Download className="w-4 h-4" />
        Export
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </Button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 bg-[#1A1F2E] border border-[#2D3748] rounded-xl shadow-xl z-20 overflow-hidden">
          <button
            onClick={() => handleExport('csv')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#A1A1AA] hover:bg-[#2D3748]/40 hover:text-[#F9FAFB] transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#22C55E]" />
            Export CSV
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#A1A1AA] hover:bg-[#2D3748]/40 hover:text-[#F9FAFB] transition-colors"
          >
            <FileText className="w-4 h-4 text-[#DC2626]" />
            Export PDF
          </button>
        </div>
      )}
    </div>
  )
}
