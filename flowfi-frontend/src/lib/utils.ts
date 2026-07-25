// Bridge file — frontend1 imports from @/lib/utils, we keep our utils in @/utils/cn
export { cn, formatCurrency, formatDate, formatDateTime } from '@/utils/cn'

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    approved: 'text-emerald-400 bg-emerald-400/10',
    pending: 'text-amber-400 bg-amber-400/10',
    under_review: 'text-blue-400 bg-blue-400/10',
    rejected: 'text-red-400 bg-red-400/10',
    completed: 'text-emerald-400 bg-emerald-400/10',
    failed: 'text-red-400 bg-red-400/10',
  }
  return map[status] ?? 'text-zinc-400 bg-zinc-400/10'
}

export function getTrustScoreColor(score: number): string {
  if (score >= 80) return '#22C55E'
  if (score >= 60) return '#FBBF24'
  return '#DC2626'
}
