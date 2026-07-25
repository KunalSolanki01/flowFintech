import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-[#10B981] text-white hover:bg-[#059669] shadow-lg shadow-[#10B981]/25',
        primary: 'bg-[#10B981] text-white hover:bg-[#059669] shadow-lg shadow-[#10B981]/25',
        secondary: 'bg-[#1A1F2E] border border-[#2D3748] text-[#F9FAFB] hover:bg-[#2D3748]/50',
        ghost: 'hover:bg-[#2D3748]/30 text-[#A1A1AA] hover:text-[#F9FAFB]',
        destructive: 'bg-[#DC2626] text-white hover:bg-[#B91C1C]',
        danger: 'bg-[#DC2626] text-white hover:bg-[#B91C1C]',
        outline: 'border border-[#2D3748] bg-transparent hover:bg-[#2D3748]/30 text-[#F9FAFB]',
        accent: 'bg-[#FBBF24] text-[#0D1117] hover:bg-[#F59E0B] font-semibold',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            {children}
          </span>
        ) : children}
      </Comp>
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
