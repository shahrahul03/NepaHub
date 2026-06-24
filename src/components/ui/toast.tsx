import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const toastVariants = cva(
  'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg border p-4 shadow-lg transition-all',
  {
    variants: {
      variant: {
        default: 'border-neutral-200 bg-white text-neutral-950',
        primary: 'border-[#0F172A] bg-[#0F172A] text-white',
        accent: 'border-[#F59E0B] bg-[#F59E0B] text-white',
        destructive: 'border-red-200 bg-red-50 text-red-900',
        success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

interface ToastContextValue {
  variant?: 'default' | 'primary' | 'accent' | 'destructive' | 'success'
}

const ToastContext = React.createContext<ToastContextValue>({})

const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <ToastContext.Provider value={{}}>{children}</ToastContext.Provider>
}

const ToastViewport = React.forwardRef<
  HTMLOListElement,
  React.HTMLAttributes<HTMLOListElement>
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    className={cn(
      'fixed bottom-0 right-0 z-50 flex max-h-screen flex-col-reverse gap-2 p-4 md:max-w-[420px]',
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = 'ToastViewport'

export interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <ToastContext.Provider value={{ variant: variant || 'default' }}>
        <div
          ref={ref}
          className={cn(toastVariants({ variant }), className)}
          {...props}
        />
      </ToastContext.Provider>
    )
  }
)
Toast.displayName = 'Toast'

const ToastTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-sm font-semibold', className)}
    {...props}
  />
))
ToastTitle.displayName = 'ToastTitle'

const ToastDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-sm opacity-90', className)}
    {...props}
  />
))
ToastDescription.displayName = 'ToastDescription'

export { ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription }
export default Toast
