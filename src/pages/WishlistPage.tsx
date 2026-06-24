import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag, Trash2, ArrowLeft, Star, Share2, Check, Bell } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/context/StoreContext'
import { EmptyWishlist } from '@/components/EmptyStates'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.25 },
  },
}

export default function WishlistPage() {
  const { wishlist, addToCart, removeFromWishlist } = useStore()
  const [linkCopied, setLinkCopied] = useState(false)

  const isEmpty = wishlist.length === 0

  const handleShareWishlist = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    } catch {
      // fallback
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50">
                  <Heart className="h-5 w-5 text-rose-500" />
                </div>
                <div>
                  <h1 className="font-heading text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                    My Wishlist
                  </h1>
                  <p className="mt-0.5 text-sm text-neutral-500">
                    <span className="font-semibold text-neutral-900">{wishlist.length}</span>{' '}
                    {wishlist.length === 1 ? 'item' : 'items'} saved
                  </p>
                </div>
              </div>
              {!isEmpty && (
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleShareWishlist}
                    className="gap-1.5"
                  >
                    {linkCopied ? (
                      <>
                        <Check className="h-4 w-4 text-green-500" />
                        Link copied!
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" />
                        Share
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
                    <Link to="/products">
                      <ArrowLeft className="mr-1.5 h-4 w-4" />
                      Continue Shopping
                    </Link>
                  </Button>
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => {
                      wishlist.forEach((item) =>
                        addToCart(
                          item.product,
                          1,
                          item.product.sizes[0] || '',
                          item.product.colors[0]?.name || ''
                        )
                      )
                    }}
                    className="gap-1.5"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Move All to Cart
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {isEmpty ? (
            <EmptyWishlist />
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div
                key="wishlist-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
              >
                {wishlist.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    variants={itemVariants}
                    exit="exit"
                    className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                  >
                    <Link
                        to={`/products/${item.product.slug}`}
                      className="relative aspect-[4/5] overflow-hidden bg-neutral-100"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault()
                          removeFromWishlist(item.product.id)
                        }}
                        className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-colors hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </Link>
                    <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                        {item.product.brandName}
                      </p>
                      <Link
                      to={`/products/${item.product.slug}`}
                        className="text-sm font-semibold leading-tight text-neutral-900 transition-colors hover:text-neutral-600 truncate"
                      >
                        {item.product.name}
                      </Link>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(item.product.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'fill-neutral-200 text-neutral-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-neutral-500">
                          {item.product.rating.toFixed(1)}
                        </span>
                      </div>
                      <div className="mt-auto flex items-baseline gap-2 pt-2">
                        <span className="text-base font-bold text-neutral-900">
                          NPR {item.product.price.toLocaleString()}
                        </span>
                        {item.product.originalPrice && (
                          <span className="text-xs text-neutral-400 line-through">
                            NPR {item.product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => alert("We'll notify you about this item")}
                        className="mt-1 flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-700 transition-colors"
                      >
                        <Bell className="h-3 w-3" />
                        Notify me
                      </button>
                      <Button
                        size="sm"
                        className="mt-2 w-full gap-1.5 text-xs"
                        onClick={() => {
                          addToCart(
                            item.product,
                            1,
                            item.product.sizes[0] || '',
                            item.product.colors[0]?.name || ''
                          )
                          removeFromWishlist(item.product.id)
                        }}
                        disabled={!item.product.inStock}
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        {item.product.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </section>

        {!isEmpty && (
          <div className="border-t border-neutral-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-neutral-500">
                  <span className="font-semibold text-neutral-900">{wishlist.length}</span>{' '}
                  {wishlist.length === 1 ? 'item' : 'items'} in your wishlist
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/products">
                      <ArrowLeft className="mr-1.5 h-4 w-4" />
                      Continue Shopping
                    </Link>
                  </Button>
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => {
                      wishlist.forEach((item) =>
                        addToCart(
                          item.product,
                          1,
                          item.product.sizes[0] || '',
                          item.product.colors[0]?.name || ''
                        )
                      )
                    }}
                    className="gap-1.5"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Move All to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
