import { cn } from '@/utils/cn'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'success' | 'error' | 'warning' | 'info' | 'default'
  className?: string
}

const variantStyles = {
  success: 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20',
  error: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  warning: 'bg-[#F97316]/10 text-[#F97316] border-[#F97316]/20',
  info: 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20',
  default: 'bg-[#2D3748]/40 text-[#A1A1AA] border-[#2D3748]',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
