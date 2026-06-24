import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Check, CheckCircle, Truck, MapPin, Clock, ArrowLeft, Download, MessageCircle, AlertCircle, Copy, CheckCheck, HelpCircle, RotateCcw, ShoppingBag, ChevronDown, ChevronUp, Share2, ExternalLink, CreditCard } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'

const STATUS_STEPS = ['confirmed', 'processing', 'packed', 'shipped', 'out-for-delivery', 'delivered'] as const

const STATUS_LABELS: Record<string, string> = {
  'confirmed': 'Confirmed', 'processing': 'Processing', 'packed': 'Packed',
  'shipped': 'Shipped', 'out-for-delivery': 'Out for Delivery', 'delivered': 'Delivered',
  'cancelled': 'Cancelled', 'pending': 'Pending',
  'return-requested': 'Return Requested', 'return-approved': 'Return Approved',
  'return-picked': 'Item Picked Up', 'refunded': 'Refunded',
}

const STATUS_ICONS: Record<string, React.ElementType> = {
  'confirmed': Package, 'processing': Clock, 'packed': Package,
  'shipped': Truck, 'out-for-delivery': MapPin, 'delivered': Check,
}

const STATUS_BADGE_STYLES: Record<string, string> = {
  'confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
  'processing': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'packed': 'bg-orange-100 text-orange-800 border-orange-200',
  'shipped': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'out-for-delivery': 'bg-purple-100 text-purple-800 border-purple-200',
  'delivered': 'bg-green-100 text-green-800 border-green-200',
  'cancelled': 'bg-red-100 text-red-800 border-red-200',
  'pending': 'bg-gray-100 text-gray-800 border-gray-200',
}

const timelineItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.08, duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
}

const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
}

export default function OrderTrackingPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { orders } = useStore()
  const [copied, setCopied] = useState(false)
  const [trackingCopied, setTrackingCopied] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const order = orders.find((o) => o.id === orderId)

  if (!order) {
    return (
      <PageTransition>
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
            <AlertCircle className="h-9 w-9 text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-primary">Order Not Found</h2>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            We couldn't find an order with ID "{orderId}". It may have been removed or the link is incorrect.
          </p>
          <Button asChild className="mt-6 gap-2">
            <Link to="/my-orders">
              <ArrowLeft className="h-4 w-4" />
              Back to My Orders
            </Link>
          </Button>
        </div>
      </PageTransition>
    )
  }

  const currentStepIndex = STATUS_STEPS.indexOf(order.status as typeof STATUS_STEPS[number])
  const isCancelled = order.status === 'cancelled'
  const isReturnRelated = ['return-requested', 'return-approved', 'return-picked', 'refunded'].includes(order.status)
  const completedSteps = currentStepIndex >= 0 ? currentStepIndex : 0

  const handleCopyTracking = async () => {
    if (order.trackingNumber) {
      try {
        await navigator.clipboard.writeText(order.trackingNumber)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        // silent
      }
    }
  }

  const handleShareTracking = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setTrackingCopied(true)
      setTimeout(() => setTrackingCopied(false), 2000)
    } catch {
      // silent
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    })
  }

  const formatDateTime = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
    }) + ' at ' + d.toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit',
    })
  }

  const getDaysUntilDelivery = () => {
    if (!order.estimatedDelivery) return null
    const now = new Date()
    const delivery = new Date(order.estimatedDelivery)
    const diff = Math.ceil((delivery.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  const daysLeft = getDaysUntilDelivery()

  const completionPercentage = isCancelled
    ? 0
    : Math.round((currentStepIndex / (STATUS_STEPS.length - 1)) * 100)

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
            <Link
              to="/my-orders"
              className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to My Orders
            </Link>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Order {order.id}
                  </h1>
                  <Badge className={`border capitalize ${STATUS_BADGE_STYLES[order.status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                    {STATUS_LABELS[order.status] || order.status}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm text-muted">
                  Placed on {formatDate(order.date)}
                </p>
                {order.estimatedDelivery && (
                  <p className="text-sm text-muted">
                    Estimated delivery: <span className="font-semibold text-foreground">{formatDate(order.estimatedDelivery)}</span>
                  </p>
                )}
                {daysLeft !== null && daysLeft > 0 && !isCancelled && order.status !== 'delivered' && (
                  <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                    <Clock className="h-3.5 w-3.5" />
                    Arriving in {daysLeft} {daysLeft === 1 ? 'day' : 'days'}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {!isCancelled && order.status !== 'delivered' && (
                  <Button variant="outline" size="sm" onClick={() => alert('Contact Seller: This would open a chat with the seller.')}>
                    <MessageCircle className="mr-1.5 h-4 w-4" />
                    Contact Seller
                  </Button>
                )}
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/support/tickets`}>
                    <AlertCircle className="mr-1.5 h-4 w-4" />
                    Report Issue
                  </Link>
                </Button>
                <Button variant="outline" size="sm" onClick={handleShareTracking}>
                  {trackingCopied ? (
                    <CheckCheck className="mr-1.5 h-4 w-4 text-success" />
                  ) : (
                    <Share2 className="mr-1.5 h-4 w-4" />
                  )}
                  {trackingCopied ? 'Copied!' : 'Share Tracking'}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {order.items.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <ShoppingBag className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex flex-1 items-center gap-4 overflow-x-auto">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex items-center gap-3 shrink-0">
                        <div className="h-12 w-12 overflow-hidden rounded-lg bg-neutral-100">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate max-w-[160px]">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {!isCancelled && !isReturnRelated && (
          <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-heading text-lg font-semibold text-foreground">Order Progress</h2>
                  <span className="text-sm font-medium text-muted">{completionPercentage}% complete</span>
                </div>
                <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-success transition-all duration-700"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
                <div className="relative">
                  <div className="flex items-center justify-between">
                    {STATUS_STEPS.map((step, idx) => {
                      const StepIcon = STATUS_ICONS[step]
                      const isCompleted = idx < completedSteps
                      const isCurrent = idx === completedSteps
                      const isUpcoming = idx > completedSteps

                      return (
                        <div key={step} className="flex flex-col items-center">
                          <div className="relative z-10 flex flex-col items-center">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                                isCompleted
                                  ? 'border-success bg-success text-white shadow-md shadow-emerald-200'
                                  : isCurrent
                                  ? 'border-accent bg-accent text-white shadow-md shadow-amber-200'
                                  : 'border-border bg-surface text-muted'
                              }`}
                            >
                              {isCompleted ? (
                                <CheckCircle className="h-5 w-5" />
                              ) : (
                                <StepIcon className="h-5 w-5" />
                              )}
                            </div>
                            <span
                              className={`mt-2 hidden text-center text-[11px] font-semibold uppercase tracking-wider sm:block ${
                                isCompleted
                                  ? 'text-success'
                                  : isCurrent
                                  ? 'text-accent'
                                  : 'text-muted'
                              }`}
                            >
                              {STATUS_LABELS[step]}
                            </span>
                            {idx === completedSteps && (
                              <span className="mt-0.5 text-[10px] font-medium text-muted">
                                Current
                              </span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className="absolute left-0 right-0 top-5 -z-0 hidden sm:block">
                    <div className="mx-[18px] h-0.5 bg-neutral-200">
                      <div
                        className="h-full bg-success transition-all duration-700"
                        style={{
                          width: `${STATUS_STEPS.length > 1 ? (completedSteps / (STATUS_STEPS.length - 1)) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-between sm:hidden">
                  {STATUS_STEPS.map((step, idx) => {
                    const isCompleted = idx < completedSteps
                    const isCurrent = idx === completedSteps
                    return (
                      <span
                        key={step}
                        className={`text-[10px] font-medium uppercase tracking-wider ${
                          isCompleted
                            ? 'text-success'
                            : isCurrent
                            ? 'text-accent'
                            : 'text-muted'
                        }`}
                      >
                        {STATUS_LABELS[step].charAt(0)}
                      </span>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        <section className="mx-auto max-w-4xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader>
                  <h2 className="heading-h2 text-foreground">Timeline</h2>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  {order.timeline.length === 0 ? (
                    <p className="py-6 text-center text-sm text-muted">No timeline entries yet.</p>
                  ) : (
                    <motion.div
                      variants={staggerVariants}
                      initial="hidden"
                      animate="visible"
                      className="relative space-y-0"
                    >
                      <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-0.5 bg-neutral-200" />
                      {[...order.timeline].reverse().map((entry, idx) => {
                        const Icon = STATUS_ICONS[entry.status] || Clock
                        const isLast = idx === 0
                        return (
                          <motion.div
                            key={`${entry.status}-${idx}`}
                            custom={idx}
                            variants={timelineItemVariants}
                            className="relative flex gap-4 pb-8 last:pb-0"
                          >
                            <div
                              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                                isLast
                                  ? 'border-accent bg-[#FEF3C7] text-accent'
                                  : 'border-border bg-surface text-muted'
                              }`}
                            >
                              {isLast ? (
                                <CheckCheck className="h-5 w-5" />
                              ) : (
                                <Icon className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1 pt-1.5">
                              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm font-semibold text-foreground">
                                  {entry.description}
                                </p>
                                <Badge className={`border capitalize text-[10px] ${STATUS_BADGE_STYLES[entry.status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                                  {STATUS_LABELS[entry.status] || entry.status}
                                </Badge>
                              </div>
                              <p className="mt-0.5 text-xs text-muted">
                                {formatDateTime(entry.date)}
                              </p>
                            </div>
                          </motion.div>
                        )
                      })}
                    </motion.div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <h2 className="heading-h2 text-foreground">Order Items</h2>
                  <button
                    type="button"
                    onClick={() => setShowDetails(!showDetails)}
                    className="flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    {showDetails ? 'Hide Details' : 'Show Details'}
                    {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="divide-y divide-neutral-100">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted">
                            {item.brandName} &middot; {item.color} &middot; Size {item.size}
                          </p>
                          <p className="text-xs text-muted">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-bold text-foreground">
                          NPR {item.product.price.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                  <AnimatePresence>
                    {showDetails && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <Separator className="my-4" />
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Subtotal</span>
                            <span className="font-medium text-foreground">NPR {order.subtotal.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Shipping</span>
                            <span className="font-medium text-foreground">{order.shipping === 0 ? 'FREE' : `NPR ${order.shipping.toLocaleString()}`}</span>
                          </div>
                          {order.discount > 0 && (
                            <div className="flex justify-between text-sm">
                              <span className="text-muted">Discount</span>
                              <span className="font-medium text-success">-NPR {order.discount.toLocaleString()}</span>
                            </div>
                          )}
                          <Separator className="my-1.5" />
                          <div className="flex justify-between text-base">
                            <span className="font-semibold text-foreground">Total</span>
                            <span className="font-bold text-foreground">NPR {order.total.toLocaleString()}</span>
                          </div>
                        </div>

                        {order.shippingAddress && (
                          <>
                            <Separator className="my-4" />
                            <div>
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Shipping Address</p>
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

                        {order.paymentMethod && (
                          <>
                            <Separator className="my-4" />
                            <div>
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Payment Method</p>
                              <div className="flex items-center gap-2 text-sm text-muted">
                                <CreditCard className="h-4 w-4 text-muted-light" />
                                <p className="font-medium text-foreground">{order.paymentMethod}</p>
                              </div>
                            </div>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {order.trackingNumber && (
                <Card>
                  <CardHeader>
                    <h2 className="heading-h2 text-foreground">Shipment Details</h2>
                  </CardHeader>
                  <CardContent className="space-y-4 p-6 pt-0">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted">
                        Tracking Number
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <code className="flex-1 rounded-lg bg-neutral-100 px-3 py-1.5 font-mono text-sm font-medium text-foreground">
                          {order.trackingNumber}
                        </code>
                        <button
                          onClick={handleCopyTracking}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted transition-colors hover:border-accent hover:text-accent"
                          aria-label="Copy tracking number"
                        >
                          {copied ? (
                            <CheckCheck className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      {copied && (
                        <p className="mt-1 text-xs text-success">Copied to clipboard!</p>
                      )}
                    </div>
                    {order.deliveryPartner && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted">
                          Delivery Partner
                        </p>
                        <p className="mt-1 text-sm font-medium text-foreground">{order.deliveryPartner}</p>
                      </div>
                    )}
                    {order.estimatedDelivery && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted">
                          Estimated Delivery
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                          {formatDate(order.estimatedDelivery)}
                        </p>
                        {daysLeft !== null && daysLeft > 0 && (
                          <p className="mt-1 text-xs text-muted">
                            Delivery window: {daysLeft - 2 > 0 ? `${daysLeft - 2} - ` : ''}{daysLeft} {daysLeft === 1 ? 'day' : 'days'} from now
                          </p>
                        )}
                      </div>
                    )}
                    <Button variant="outline" size="sm" className="w-full gap-2" asChild>
                      <Link to={order.deliveryPartner ? `https://track.example.com/${order.trackingNumber}` : '#'} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Track with {order.deliveryPartner || 'Courier'}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <h2 className="heading-h2 text-foreground">Need Help?</h2>
                </CardHeader>
                <CardContent className="space-y-3 p-6 pt-0">
                  <Button variant="outline" className="w-full justify-start gap-2 text-sm" asChild>
                    <Link to={`/support/tickets`}>
                      <AlertCircle className="h-4 w-4" />
                      Report an Issue
                    </Link>
                  </Button>
                  {order.items.map((item) => (
                    <Button key={item.productId} variant="outline" className="w-full justify-start gap-2 text-sm" asChild>
                      <Link to={`/return-request/${order.id}/${item.productId}`}>
                        <RotateCcw className="h-4 w-4" />
                        Request Return - {item.product.name.slice(0, 24)}{item.product.name.length > 24 ? '...' : ''}
                      </Link>
                    </Button>
                  ))}
                  <Button variant="outline" className="w-full justify-start gap-2 text-sm" onClick={() => alert('Contact Seller: This feature will connect you with the seller directly.')}>
                    <MessageCircle className="h-4 w-4" />
                    Contact Seller
                  </Button>
                  <Separator className="my-1" />
                  <Button variant="outline" className="w-full justify-start gap-2 text-sm" onClick={() => {
                    const link = document.createElement('a')
                    const content = `
                      INVOICE
                      Order: ${order.id}
                      Date: ${order.date}
                      Items:
                      ${order.items.map((i) => `  - ${i.product.name} x${i.quantity}: NPR ${(i.product.price * i.quantity).toLocaleString()}`).join('\n')}
                      Total: NPR ${order.total.toLocaleString()}
                      Payment: ${order.paymentMethod}
                    `
                    const blob = new Blob([content], { type: 'text/plain' })
                    link.href = URL.createObjectURL(blob)
                    link.download = `invoice-${order.id}.txt`
                    link.click()
                    URL.revokeObjectURL(link.href)
                  }}>
                    <Download className="h-4 w-4" />
                    Download Invoice
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
