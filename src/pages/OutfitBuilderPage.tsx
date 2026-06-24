import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Shirt, Footprints, ShoppingBag, Watch, Sparkles, RefreshCw,
  Share2, Plus, Check, Trash2,
} from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import { products } from '@/data/products'
import type { Product } from '@/types'

const outletSlots = [
  { type: 'tops' as const, label: 'Top', icon: Shirt },
  { type: 'bottoms' as const, label: 'Bottom', icon: ShoppingBag },
  { type: 'shoes' as const, label: 'Footwear', icon: Footprints },
  { type: 'accessories' as const, label: 'Accessory', icon: Watch },
]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
}

export default function OutfitBuilderPage() {
  const { outfitBuilder, setOutfitItem, clearOutfit } = useStore()

  const footwear = useMemo(() => products.filter((p) => p.category === 'footwear'), [])
  const tops = useMemo(() => products.filter((p) => p.category === 'clothing' && (p.subcategory === 'Shirts' || p.subcategory === 'T-Shirts')), [])
  const bottoms = useMemo(() => products.filter((p) => p.category === 'clothing' && (p.subcategory === 'Pants' || p.subcategory === 'Jeans' || p.subcategory === 'Shorts')), [])
  const accessoryItems = useMemo(() => products.filter((p) => p.category === 'accessories'), [])

  const categoryMap: Record<string, Product[]> = {
    shoes: footwear,
    tops,
    bottoms,
    accessories: accessoryItems,
  }

  const filled = outfitBuilder.filter((s) => s.product !== null).length

  const handleSetItem = (type: 'shoes' | 'tops' | 'bottoms' | 'accessories', product: Product | null) => {
    setOutfitItem(type, product)
  }

  const handleShare = () => {
    const parts = outfitBuilder
      .filter((s) => s.product)
      .map((s) => s.product!.name)
    if (parts.length === 0) return
    const text = `Check out my NepaHub outfit: ${parts.join(' + ')}`
    navigator.clipboard?.writeText(text).catch(() => {})
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E293B] mb-10">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
          <div className="relative z-10 px-6 py-16 md:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 mb-4 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs tracking-widest uppercase text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Mix & Match
              </div>
              <h1 className="heading-h2 text-white lg:heading-display">
                Build Your Outfit
              </h1>
              <p className="mt-3 text-gray-400 text-base md:text-lg max-w-xl mx-auto">
                Drag, click, and create your perfect look from Nepal's best brands
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {outletSlots.map((slot) => {
            const current = outfitBuilder.find((s) => s.type === slot.type)
            const Icon = slot.icon
            return (
              <motion.div key={slot.type} variants={fadeUp} initial="hidden" animate="visible">
                <Card className="h-full">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-2 px-4 pt-4 pb-2">
                      <Icon className="h-4 w-4 text-muted" />
                      <span className="text-xs font-semibold text-muted uppercase tracking-wider">{slot.label}</span>
                      {current?.product && (
                        <button
                          onClick={() => handleSetItem(slot.type, null)}
                          className="ml-auto text-muted hover:text-error transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <div className="px-4 pb-4">
                      {current?.product ? (
                        <div className="space-y-2">
                          <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface border border-border">
                            <img
                              src={current.product.images[0]}
                              alt={current.product.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <p className="text-sm font-medium text-foreground truncate">
                            {current.product.name}
                          </p>
                          <p className="text-xs text-muted">Rs. {current.product.price}</p>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            const picks = categoryMap[slot.type]
                            if (picks.length > 0) handleSetItem(slot.type, picks[Math.floor(Math.random() * picks.length)])
                          }}
                          className="aspect-[4/3] w-full rounded-lg border-2 border-dashed border-border bg-surface flex flex-col items-center justify-center gap-2 text-muted hover:border-primary hover:text-primary transition-colors"
                        >
                          <Plus className="h-6 w-6" />
                          <span className="text-xs font-medium">Add {slot.label}</span>
                        </button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <Button variant="outline" onClick={clearOutfit}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Clear Outfit
          </Button>
          <Button onClick={handleShare} disabled={filled === 0}>
            <Share2 className="h-4 w-4 mr-2" />
            Share Outfit
          </Button>
          {filled > 0 && (
            <span className="text-xs text-muted">
              {filled} of 4 items selected
            </span>
          )}
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h2 className="text-xl font-bold text-foreground">Mix & Match</h2>
            <span className="text-xs text-muted">Recommended picks</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {outletSlots.flatMap((slot) => {
              const picks = categoryMap[slot.type].slice(0, 3)
              return picks.map((product) => {
                const alreadySelected = outfitBuilder.some(
                  (s) => s.type === slot.type && s.product?.id === product.id
                )
                return (
                  <motion.div key={`${slot.type}-${product.id}`} variants={fadeUp}>
                    <Card
                      className={`cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 ${
                        alreadySelected ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => handleSetItem(slot.type, product)}
                    >
                      <CardContent className="p-3">
                        <div className="aspect-square rounded-lg overflow-hidden bg-surface border border-border mb-2">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-foreground truncate">{product.name}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[11px] text-muted">Rs. {product.price}</span>
                          {alreadySelected ? (
                            <Check className="h-3.5 w-3.5 text-primary" />
                          ) : (
                            <Plus className="h-3.5 w-3.5 text-muted" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })
            })}
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
