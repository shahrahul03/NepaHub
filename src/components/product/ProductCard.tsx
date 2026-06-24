import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye, Star, GitCompare } from 'lucide-react'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/context/StoreContext'

interface ProductCardProps {
  product: Product
  layout?: 'grid' | 'list'
  index?: number
  onCompare?: (product: Product) => void
}

export default function ProductCard({ product, layout = 'grid', index = 0, onCompare }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useStore()
  const inWishlist = isInWishlist(product.id)

  const discount =
    product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
    >
      <Link
        to={`/products/${product.slug}`}
        className={cn(
          'group relative flex overflow-hidden rounded-xl bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
          layout === 'grid'
            ? 'flex-col'
            : 'flex-row gap-4'
        )}
      >
        <div
          className={cn(
            'relative overflow-hidden',
            layout === 'grid'
              ? 'aspect-[4/5] w-full'
              : 'aspect-square h-48 w-48 shrink-0'
          )}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge variant="accent" className="text-[10px] leading-none">
                New
              </Badge>
            )}
            {product.isBestSeller && (
              <Badge variant="primary" className="text-[10px] leading-none">
                Best Seller
              </Badge>
            )}
            {discount > 0 && (
              <Badge variant="warning" className="text-[10px] leading-none">
                -{discount}%
              </Badge>
            )}
          </div>

          <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Button
              size="icon"
              variant="outline"
              onClick={handleWishlist}
              className={cn(
                'h-8 w-8 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background',
                inWishlist && 'border-error bg-error/10'
              )}
            >
              <Heart
                className={cn(
                  'h-4 w-4 transition-colors',
                  inWishlist ? 'fill-error text-error' : 'text-muted'
                )}
              />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={handleQuickView}
              className="h-8 w-8 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background"
            >
              <Eye className="h-4 w-4 text-muted" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onCompare?.(product) }}
              className="h-8 w-8 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background"
            >
              <GitCompare className="h-4 w-4 text-muted" />
            </Button>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px]">
              <span className="rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-white">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        <div className={cn('flex flex-1 flex-col gap-2', layout === 'grid' ? 'p-4' : 'py-3 pr-3')}>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {product.brandName}
          </p>
          <h3 className="text-sm font-semibold leading-tight text-foreground line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </div>
            <span className="text-xs font-medium text-foreground">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[11px] text-muted">
              ({product.reviewCount})
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-foreground">
              NPR {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted line-through">
                NPR {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {product.colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 5).map((color) => (
                <span
                  key={color.hex}
                  className="block h-4 w-4 rounded-full border border-border ring-1 ring-transparent ring-offset-1 transition-all hover:ring-foreground/30"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 5 && (
                <span className="text-[10px] text-muted">
                  +{product.colors.length - 5}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
