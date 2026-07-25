import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider">{label}</label>}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]">{leftIcon}</span>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200',
              'bg-[#0D1117]/80 border border-[#2D3748]/80 text-[#F9FAFB]',
              'placeholder:text-[#A1A1AA]',
              'focus:border-[#10B981]/50 focus:ring-2 focus:ring-[#10B981]/10',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              error && 'border-[#DC2626]/50',
              className
            )}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]">{rightIcon}</span>
          )}
        </div>
        {error && <p className="text-xs text-[#DC2626]">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
