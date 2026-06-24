import { motion, AnimatePresence } from 'framer-motion'
import { GitCompare, X, Plus, Eye } from 'lucide-react'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface CompareDrawerProps {
  products: Product[]
  onRemove?: (product: Product) => void
}

export default function CompareDrawer({ products, onRemove }: CompareDrawerProps) {
  const maxProducts = 4
  const count = products.length

  const handleCompare = () => {
    alert('Comparison coming soon')
  }

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-white shadow-2xl"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
            <div className="flex items-center gap-2 shrink-0">
              <GitCompare className="h-4 w-4 text-muted" />
              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                Compare ({count}/{maxProducts})
              </span>
            </div>

            <div className="flex flex-1 items-center gap-2">
              {Array.from({ length: maxProducts }).map((_, i) => {
                const product = products[i]
                return (
                  <div
                    key={i}
                    className={cn(
                      'relative h-10 w-10 overflow-hidden rounded-lg border-2',
                      product ? 'border-primary' : 'border-dashed border-border'
                    )}
                  >
                    {product ? (
                      <>
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                        <button
                          onClick={() => onRemove?.(product)}
                          className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-error text-white hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Plus className="h-4 w-4 text-muted-light" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <Button size="sm" onClick={handleCompare} className="gap-1.5 shrink-0">
              <Eye className="h-4 w-4" />
              Compare
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
