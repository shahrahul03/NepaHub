import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Package } from 'lucide-react'
import type { Brand } from '@/types'
import { cn } from '@/lib/utils'

const categoryGradient: Record<string, string> = {
  footwear: 'from-amber-900/80 to-amber-700/30',
  outdoor: 'from-emerald-900/80 to-emerald-700/30',
  clothing: 'from-indigo-900/80 to-indigo-700/30',
  sustainable: 'from-teal-900/80 to-teal-700/30',
  accessories: 'from-rose-900/80 to-rose-700/30',
}

interface BrandCardProps {
  brand: Brand
  index?: number
}

export default function BrandCard({ brand, index = 0 }: BrandCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        to={`/brands/${brand.slug}`}
        className="group relative block overflow-hidden rounded-xl bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <div className="relative aspect-[3/2] overflow-hidden">
          <img
            src={brand.coverImage}
            alt={brand.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-t',
              categoryGradient[brand.category] || 'from-primary/80 to-primary/30'
            )}
          />
          {brand.featured && (
            <span className="absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-lg">
              Featured
            </span>
          )}
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-md">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white drop-shadow-sm">
                  {brand.name}
                </h3>
                <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium capitalize text-white backdrop-blur-sm">
                  {brand.category}
                </span>
              </div>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              <Package className="h-3 w-3" />
              {brand.productCount}
            </span>
          </div>
        </div>
        <div className="p-4">
          <p className="line-clamp-2 text-sm leading-relaxed text-muted">
            {brand.story}
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[11px] text-muted">
              Founded {brand.foundedYear} &middot; {brand.origin}
            </span>
            <span
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                brand.sustainability
                  ? 'bg-success/10 text-success'
                  : 'bg-surface text-muted'
              )}
            >
              <Heart
                className={cn(
                  'h-3 w-3',
                  brand.sustainability ? 'fill-success' : ''
                )}
              />
              {brand.sustainability ? 'Sustainable' : 'Follow'}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
