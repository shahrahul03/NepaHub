import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, Tag, Percent, Store, ChevronRight, Truck, Clock } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import { EmptyCart } from '@/components/EmptyStates'
import type { CartItem } from '@/types'

const SHIPPING_THRESHOLD = 5000

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: { duration: 0.25 },
  },
}

export default function CartPage() {
  const { cart, getCartTotal, cartCount, addToCart, removeFromCart, updateQuantity } = useStore()
  const [couponCode, setCouponCode] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')
  const navigate = useNavigate()

  const isEmpty = cart.length === 0
  const subtotal = getCartTotal()
  const itemCount = cartCount
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : 299
  const discount = couponApplied ? subtotal * 0.1 : 0
  const estimatedTotal = subtotal + shipping - discount
  const progressPercent = Math.min((subtotal / SHIPPING_THRESHOLD) * 100, 100)

  const groupedByBrand = useMemo(() => {
    return cart.reduce<Record<string, CartItem[]>>((acc, item) => {
      const brandId = item.brandId || item.product.brandId
      if (!acc[brandId]) acc[brandId] = []
      acc[brandId].push(item)
      return acc
    }, {})
  }, [cart])

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'NEPAHUB10') {
      setCouponApplied(true)
    }
  }

  const brandSlugFromName = (name: string) =>
    name.toLowerCase().replace(/\s+/g, '-')

  const brandSubtotal = (items: CartItem[]) =>
    items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  const brandGroups = Object.entries(groupedByBrand)

  const handleSaveForLater = (item: CartItem) => {
    removeFromCart(item.productId)
    setSavedMessage(`"${item.product.name}" saved for later`)
    setTimeout(() => setSavedMessage(''), 3000)
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light">
                  <ShoppingBag className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h1 className="heading-h2 text-foreground">
                    Shopping Cart
                  </h1>
                  <p className="mt-0.5 text-sm text-muted">
                    <span className="font-semibold text-foreground">{itemCount}</span>{' '}
                    {itemCount === 1 ? 'item' : 'items'} in your cart
                  </p>
                </div>
              </div>
              {!isEmpty && (
                <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
                  <Link to="/products">
                    <ArrowLeft className="mr-1.5 h-4 w-4" />
                    Continue Shopping
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </section>

        {savedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-4 right-4 z-50 rounded-xl bg-foreground px-4 py-3 text-sm text-background shadow-lg"
          >
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0" />
              {savedMessage}
            </div>
          </motion.div>
        )}

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {isEmpty ? (
            <EmptyCart />
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
              <div className="order-2 lg:order-1">
                {subtotal < SHIPPING_THRESHOLD && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 rounded-xl border border-accent/20 bg-accent-light/50 p-4"
                  >
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-accent">
                      <Tag className="h-4 w-4" />
                      Free Shipping
                    </div>
                    <div className="mb-2 h-2 overflow-hidden rounded-full bg-accent/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
                        className="h-full rounded-full bg-success"
                      />
                    </div>
                    <p className="text-xs text-accent">
                      Add NPR {(SHIPPING_THRESHOLD - subtotal).toLocaleString()} more for free
                      shipping!
                    </p>
                  </motion.div>
                )}

                <AnimatePresence mode="popLayout">
                  {brandGroups.map(([brandId, items], groupIdx) => {
                    const total = brandSubtotal(items)
                    const slug = brandSlugFromName(items[0].brandName)
                    return (
                      <div key={brandId}>
                        {groupIdx > 0 && <Separator className="my-6" />}

                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mb-4 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                              <Store className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <Link
                                to={`/brands/${slug}`}
                                className="font-semibold text-foreground transition-colors hover:text-accent"
                              >
                                {items[0].brandName}
                              </Link>
                              <p className="text-xs text-muted-light">
                                {items.length} {items.length === 1 ? 'item' : 'items'}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" asChild className="gap-1 text-accent hover:text-accent">
                            <Link to={`/brands/${slug}`}>
                              View Brand <ChevronRight className="h-3.5 w-3.5" />
                            </Link>
                          </Button>
                        </motion.div>

                        {items.map((item, itemIdx) => {
                          const itemTotal = item.product.price * item.quantity
                          const isLastItem = itemIdx === items.length - 1
                          return (
                            <motion.div
                              key={`${item.product.id}-${item.size}-${item.color}`}
                              layout
                              variants={itemVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                            >
                              <div className={`flex gap-4 py-5 sm:gap-6 ${!isLastItem ? 'border-b border-border' : ''}`}>
                                <Link
                                  to={`/products/${item.product.slug}`}
                                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-primary-light sm:h-28 sm:w-28"
                                >
                                  <img
                                    src={item.product.images[0]}
                                    alt={item.product.name}
                                    className="h-full w-full object-cover"
                                  />
                                </Link>

                                <div className="flex min-w-0 flex-1 flex-col justify-between">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <Link
                                        to={`/products/${item.product.slug}`}
                                        className="text-sm font-semibold leading-tight text-foreground transition-colors hover:text-muted truncate"
                                      >
                                        {item.product.name}
                                      </Link>
                                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
                                        {item.size && <span>Size: {item.size}</span>}
                                        {item.color && <span>Color: {item.color}</span>}
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(item.productId)}
                                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-light transition-colors hover:bg-error-light hover:text-error"
                                      aria-label="Remove item"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>

                                  <div className="mt-3 flex items-end justify-between">
                                    <div className="flex items-center rounded-lg border border-border">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateQuantity(item.productId, Math.max(1, item.quantity - 1))
                                        }
                                        disabled={item.quantity <= 1}
                                        className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center text-muted transition-colors hover:bg-primary-light disabled:opacity-40"
                                      >
                                        <Minus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                                      </button>
                                      <span className="flex h-10 min-w-[3rem] sm:h-8 sm:min-w-[2.5rem] items-center justify-center text-sm font-semibold text-foreground">
                                        {item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateQuantity(item.productId, item.quantity + 1)
                                        }
                                        className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center text-muted transition-colors hover:bg-primary-light"
                                      >
                                        <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                                      </button>
                                    </div>

                                    <div className="text-right">
                                      <p className="text-sm font-semibold text-foreground">
                                        NPR {itemTotal.toLocaleString()}
                                      </p>
                                      <p className="text-[11px] text-muted-light">
                                        NPR {item.product.price.toLocaleString()} each
                                      </p>
                                    </div>
                                  </div>

                                  <div className="mt-2 flex items-center justify-between">
                                    <button
                                      type="button"
                                      onClick={() => handleSaveForLater(item)}
                                      className="text-xs text-muted hover:text-accent transition-colors"
                                    >
                                      Save for Later
                                    </button>
                                    <div className="flex items-center gap-1.5 text-[11px] text-muted-light">
                                      <Truck className="h-3 w-3" />
                                      Est. delivery: 3-7 business days
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )
                        })}

                        <div className="mt-4 flex justify-end">
                          <div className="rounded-lg bg-background px-4 py-2">
                            <p className="text-sm text-muted">
                              Brand subtotal:{' '}
                              <span className="font-semibold text-foreground">
                                NPR {total.toLocaleString()}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </AnimatePresence>

                <div className="mt-6">
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/products">
                      <ArrowLeft className="mr-1.5 h-4 w-4" />
                      Continue Shopping
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:sticky lg:top-24 lg:self-start">
                <Card>
                  <div className="p-6 pb-0">
                    <h2 className="heading-h4 text-foreground">Order Summary</h2>
                  </div>
                  <CardContent className="space-y-3 pt-4">
                    {brandGroups.map(([brandId, items]) => {
                      const total = brandSubtotal(items)
                      return (
                        <div key={brandId} className="flex items-center justify-between text-sm">
                          <span className="text-muted">{items[0].brandName}</span>
                          <span className="font-medium text-foreground">
                            NPR {total.toLocaleString()}
                          </span>
                        </div>
                      )
                    })}
                    <Separator />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Subtotal</span>
                      <span className="font-medium text-foreground">
                        NPR {subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Shipping</span>
                      <span
                        className={`font-medium ${
                          shipping === 0 ? 'text-success' : 'text-foreground'
                        }`}
                      >
                        {shipping === 0 ? 'Free' : `NPR ${shipping.toLocaleString()}`}
                      </span>
                    </div>
                    {couponApplied && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="flex items-center gap-1 text-success">
                          <Percent className="h-3.5 w-3.5" />
                          Discount (10%)
                        </span>
                        <span className="font-medium text-success">
                          -NPR {discount.toLocaleString()}
                        </span>
                      </motion.div>
                    )}
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-foreground">Estimated Total</span>
                      <span className="text-lg font-bold text-foreground">
                        NPR {estimatedTotal.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-light">
                      Taxes calculated at checkout
                    </p>
                  </CardContent>
                  <div className="px-6 pb-2">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="flex-1">
                        <Input
                          placeholder="Coupon code"
                          value={couponCode}
                          onChange={(e) => {
                            setCouponCode(e.target.value)
                            if (couponApplied) setCouponApplied(false)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleApplyCoupon()
                          }}
                          className="w-full"
                        />
                      </div>
                      <Button
                        variant="outline"
                        onClick={handleApplyCoupon}
                        disabled={!couponCode.trim() || couponApplied}
                      >
                        Apply
                      </Button>
                    </div>
                    {couponApplied && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 text-xs text-success"
                      >
                        Coupon NEPAHUB10 applied successfully!
                      </motion.p>
                    )}
                  </div>
                  <div className="p-6 pt-2">
                    <Button
                      variant="accent"
                      size="lg"
                      className="w-full gap-2"
                      onClick={() => navigate('/checkout')}
                    >
                      <ShoppingBag className="h-5 w-5" />
                      Proceed to Checkout
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  )
}
