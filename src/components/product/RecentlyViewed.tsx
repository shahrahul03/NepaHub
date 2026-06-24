import { useRef } from 'react'
import { Clock, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { useStore } from '@/context/StoreContext'
import { Button } from '@/components/ui/button'
import ProductCard from '@/components/product/ProductCard'

export default function RecentlyViewed() {
  const { recentlyViewed, clearRecentlyViewed } = useStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  if (recentlyViewed.length === 0) return null

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const amount = 220
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Clock className="h-4 w-4" />
          Recently Viewed
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => scroll('left')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => scroll('right')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearRecentlyViewed}
            className="gap-1.5 text-xs text-muted hover:text-foreground"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </Button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide"
      >
        {recentlyViewed.map((product, idx) => (
          <div key={product.id} className="w-44 shrink-0">
            <ProductCard product={product} index={idx} />
          </div>
        ))}
      </div>
    </div>
  )
}
