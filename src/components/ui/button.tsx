import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white shadow-sm hover:bg-primary-hover active:scale-[0.98]',
        primary: 'bg-primary text-white shadow-sm hover:bg-primary-hover active:scale-[0.98]',
        secondary: 'bg-white text-foreground border border-border shadow-sm hover:bg-primary-light active:scale-[0.98]',
        accent: 'bg-accent text-primary shadow-sm hover:bg-accent-hover active:scale-[0.98]',
        'accent-soft': 'bg-accent text-primary shadow-sm hover:bg-accent-hover active:scale-[0.98]',
        outline: 'border border-border bg-white text-foreground shadow-sm hover:bg-primary-light hover:text-primary active:scale-[0.98]',
        'outline-dark': 'border border-white/20 text-white hover:bg-white/10 active:scale-[0.98]',
        ghost: 'text-foreground hover:bg-primary-light hover:text-primary',
        link: 'text-primary underline-offset-4 hover:underline',
        danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700 active:scale-[0.98]',
        success: 'bg-emerald-700 text-white shadow-sm hover:bg-emerald-800 active:scale-[0.98]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3 text-xs',
        lg: 'h-11 rounded-lg px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
export default Button
