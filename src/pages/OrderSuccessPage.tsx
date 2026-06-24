import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Truck, MapPin, CreditCard, Clock, ArrowLeft, Download, ShoppingBag, Share2, Check } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'

function getDeliveryEstimate(): string {
  const today = new Date()
  const min = new Date(today)
  min.setDate(min.getDate() + 5)
  const max = new Date(today)
  max.setDate(max.getDate() + 7)
  return min.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + ' - ' + max.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function OrderSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { orders } = useStore()
  const [copied, setCopied] = useState(false)

  const order = orders.find((o) => o.id === orderId)
  const deliveryEstimate = getDeliveryEstimate()

  const handleShare = async () => {
    const text = `I just placed order ${orderId} on NepaHub! 🎉`
    if (navigator.share) {
      try { await navigator.share({ title: 'NepaHub Order', text }) } catch { /* silent */ }
    } else {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch { /* silent */ }
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link
              to="/my-orders"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to My Orders
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
              className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-success-light"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <CheckCircle className="h-14 w-14 text-success" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <h1 className="heading-h1 text-foreground">Order Confirmed!</h1>
              <p className="mt-2 text-muted">
                Your order{' '}
                <span className="font-mono font-bold text-primary">{orderId}</span>
                {' '}has been placed successfully.
              </p>

              {order && (
                <p className="mt-1 text-sm text-muted">
                  We'll send a confirmation to{' '}
                  <span className="font-medium text-foreground">{orders[0]?.shippingAddress?.fullName || 'you'}</span>
                </p>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="mt-8 space-y-6"
          >
            <div className="rounded-xl border border-success/20 bg-success-light/50 p-5">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-success" />
                <div>
                  <p className="text-sm font-semibold text-success">Estimated Delivery</p>
                  <p className="text-sm text-muted">{deliveryEstimate}</p>
                </div>
              </div>
            </div>

            {order && (
              <Card>
                <CardContent className="space-y-4 pt-6">
                  <h2 className="font-heading text-lg font-semibold text-foreground">Order Details</h2>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-3">
                      <Package className="h-4 w-4 text-accent" />
                      <span className="text-muted">Order:</span>
                      <span className="font-mono font-medium text-foreground">{order.id}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Truck className="h-4 w-4 text-accent" />
                      <span className="text-muted">Status:</span>
                      <span className="font-medium capitalize text-foreground">{order.status}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-4 w-4 text-accent" />
                      <span className="text-muted">Payment:</span>
                      <span className="font-medium text-foreground">{order.paymentMethod}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="divide-y divide-border">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                          <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-foreground">{item.product.name}</p>
                          <p className="text-xs text-muted">
                            Size: {item.size} &middot; Color: {item.color} &middot; Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold text-foreground">
                          NPR {(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-muted">
                      <span>Subtotal</span>
                      <span>NPR {order.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Shipping</span>
                      <span>{order.shipping === 0 ? 'FREE' : `NPR ${order.shipping.toLocaleString()}`}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-muted">
                        <span>Discount</span>
                        <span className="text-success">-NPR {order.discount.toLocaleString()}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between text-base font-bold text-foreground">
                      <span>Total</span>
                      <span>NPR {order.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {order.shippingAddress && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="mb-2 text-sm font-semibold text-foreground">Shipping Address</h3>
                        <div className="flex items-start gap-2 text-sm text-muted">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-light" />
                          <div>
                            <p className="font-medium text-foreground">{order.shippingAddress.fullName}</p>
                            <p>{order.shippingAddress.street}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                            <p>{order.shippingAddress.phone}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="primary"
                size="lg"
                asChild
                className="gap-2"
              >
                <Link to={`/orders/${orderId}`}>
                  <Package className="h-4 w-4" />
                  Track Order
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  const link = document.createElement('a')
                  const content = `INVOICE\nOrder: ${orderId}\nTotal: NPR ${order?.total?.toLocaleString() || 'N/A'}\nPayment: ${order?.paymentMethod || 'N/A'}\nThank you for shopping with NepaHub!`
                  const blob = new Blob([content], { type: 'text/plain' })
                  link.href = URL.createObjectURL(blob)
                  link.download = `invoice-${orderId}.txt`
                  link.click()
                  URL.revokeObjectURL(link.href)
                }}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Download Invoice
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="gap-2"
              >
                <Link to="/products">
                  <ShoppingBag className="h-4 w-4" />
                  Continue Shopping
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleShare}
                className="gap-2"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-success" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                {copied ? 'Copied!' : 'Share Purchase'}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
