import { cn } from '../../lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'primary' | 'ai' | 'accent';
  onClick?: () => void;
}

export default function GlassCard({ children, className, hover, glow, onClick }: GlassCardProps) {
  const glowMap = {
    primary: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-emerald-500/30',
    ai: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-purple-500/30',
    accent: 'hover:shadow-[0_0_30px_rgba(251,191,36,0.15)] hover:border-amber-500/30',
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'glass',
        hover && 'transition-all duration-300 cursor-pointer',
        glow && glowMap[glow],
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
