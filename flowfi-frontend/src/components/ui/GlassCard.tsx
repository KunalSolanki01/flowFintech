import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: 'primary' | 'ai' | 'accent'
  onClick?: () => void
}

const glowMap = {
  primary: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-[#10B981]/30',
  ai: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-[#A855F7]/30',
  accent: 'hover:shadow-[0_0_30px_rgba(251,191,36,0.15)] hover:border-[#FBBF24]/30',
}

export default function GlassCard({ children, className, hover, glow, onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-[#1A1F2E]/60 backdrop-blur-xl border border-[#2D3748]/60 rounded-[20px]',
        hover && 'transition-all duration-300 cursor-pointer',
        glow && glowMap[glow],
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}
