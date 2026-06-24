import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Clock, CheckCircle, XCircle, Truck, ChevronRight, ArrowLeft, RotateCcw, Star, Download, MessageCircle } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { Order, OrderStatus } from '@/types'

const STATUS_STYLES: Record<string, string> = {
  'confirmed': 'bg-blue-100 text-blue-800', 'processing': 'bg-yellow-100 text-yellow-800',
  'packed': 'bg-orange-100 text-orange-800', 'shipped': 'bg-indigo-100 text-indigo-800',
  'out-for-delivery': 'bg-purple-100 text-purple-800', 'delivered': 'bg-green-100 text-green-800',
  'cancelled': 'bg-red-100 text-red-800', 'pending': 'bg-gray-100 text-gray-800',
  'return-requested': 'bg-rose-100 text-rose-800', 'return-approved': 'bg-pink-100 text-pink-800',
  'return-picked': 'bg-fuchsia-100 text-fuchsia-800', 'refunded': 'bg-teal-100 text-teal-800',
}

const STATUS_LABELS: Record<string, string> = {
  'pending': 'Pending', 'confirmed': 'Confirmed', 'processing': 'Processing',
  'packed': 'Packed', 'shipped': 'Shipped', 'out-for-delivery': 'Out for Delivery',
  'delivered': 'Delivered', 'cancelled': 'Cancelled',
  'return-requested': 'Return Requested', 'return-approved': 'Return Approved',
  'return-picked': 'Item Picked Up', 'refunded': 'Refunded',
}

type TabId = 'active' | 'delivered' | 'cancelled' | 'returned' | 'all'

const TAB_OPTIONS: { id: TabId; label: string }[] = [
  { id: 'active', label: 'Active' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'cancelled', label: 'Cancelled' },
  { id: 'returned', label: 'Returns' },
  { id: 'all', label: 'All' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.2 },
  },
}

function OrderCard({ order }: { order: Order }) {
  const navigate = useNavigate()
  const { addToCart } = useStore()

  const handleReorder = () => {
    order.items.forEach((item) => {
      addToCart(item.product, item.quantity, item.size, item.color)
    })
    navigate('/cart')
  }

  const actionButtons = () => {
    const isActive = !['delivered', 'cancelled', 'return-requested', 'return-approved', 'return-picked', 'refunded'].includes(order.status)
    const isReturned = ['return-requested', 'return-approved', 'return-picked', 'refunded'].includes(order.status)

    if (order.status === 'cancelled') {
      return (
        <Button variant="outline" size="sm" onClick={() => navigate('/support/new', { state: { orderId: order.id, subject: `Question about cancelled order ${order.id}` } })}>
          <MessageCircle className="mr-1.5 h-3.5 w-3.5" />
          Contact Support
        </Button>
      )
    }

    if (isReturned) {
      return (
        <Button variant="outline" size="sm" onClick={() => navigate(`/orders/${order.id}`)}>
          <Truck className="mr-1.5 h-3.5 w-3.5" />
          View Details
        </Button>
      )
    }

    if (order.status === 'delivered') {
      return (
        <>
          <Button size="sm" className="gap-1.5 text-xs" onClick={() => navigate(`/products/${order.items[0]?.product?.slug || ''}`)}>
            <Star className="h-3.5 w-3.5" />
            Rate & Review
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={() => navigate(`/return-request/${order.id}/${order.items[0]?.productId || ''}`)}>
            <RotateCcw className="h-3.5 w-3.5" />
            Return Item
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={handleReorder}>
            <Package className="h-3.5 w-3.5" />
            Reorder
          </Button>
        </>
      )
    }

    if (isActive) {
      return (
        <>
          <Button size="sm" className="gap-1.5 text-xs" onClick={() => navigate(`/orders/${order.id}`)}>
            <Truck className="h-3.5 w-3.5" />
            Track Order
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs" asChild>
            <Link to={order.items[0] ? `/brands/${order.items[0].brandId}` : '#'}>
              <MessageCircle className="h-3.5 w-3.5" />
              Contact Brand
            </Link>
          </Button>
        </>
      )
    }

    return null
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    })
  }

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="p-0">
        <div className="cursor-pointer" onClick={() => navigate(`/orders/${order.id}`)}>
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-primary">{order.id}</h3>
                <Badge className={`border capitalize text-[11px] ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                  {STATUS_LABELS[order.status] || order.status}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-neutral-500">{formatDate(order.date)}</p>
            </div>
            <span className="text-sm font-bold text-primary shrink-0 sm:text-right">
              NPR {order.total.toLocaleString()}
            </span>
          </div>

          <div className="border-t border-neutral-100 px-5 py-3">
            <div className="flex items-center gap-3 overflow-x-auto">
              {order.items.slice(0, 4).map((item) => (
                <div key={item.productId} className="flex items-center gap-2 shrink-0">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 max-w-[160px]">
                    <p className="text-xs font-semibold text-primary truncate">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      {item.brandName} &middot; Qty: {item.quantity}
                    </p>
                    <p className="text-[11px] font-medium text-primary">
                      NPR {item.product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
              {order.items.length > 4 && (
                <span className="shrink-0 text-xs font-medium text-neutral-400">
                  +{order.items.length - 4} more
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 px-5 py-3">
          {actionButtons()}
          <Button variant="ghost" size="sm" className="ml-auto gap-1.5 text-xs text-neutral-500" onClick={() => navigate(`/orders/${order.id}`)}>
            Details
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function EmptyState({ tab }: { tab: TabId }) {
  const config: Record<TabId, { icon: React.ElementType; title: string; description: string }> = {
    active: { icon: Clock, title: 'No active orders', description: 'Your active orders will appear here. Start shopping to place an order!' },
    delivered: { icon: CheckCircle, title: 'No delivered orders', description: 'Items you\'ve received will show up here.' },
    cancelled: { icon: XCircle, title: 'No cancelled orders', description: 'You have no cancelled orders.' },
    returned: { icon: RotateCcw, title: 'No returned orders', description: 'Your returned or refunded orders will appear here.' },
    all: { icon: Package, title: 'No orders yet', description: 'You haven\'t placed any orders yet. Explore our brands and find something you love!' },
  }

  const { icon: Icon, title, description } = config[tab]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100">
        <Icon className="h-8 w-8 text-neutral-400" />
      </div>
      <h3 className="heading-h3 text-primary">{title}</h3>
      <p className="mt-1.5 max-w-xs text-sm text-neutral-500">{description}</p>
      {tab !== 'cancelled' && tab !== 'returned' && (
        <Button asChild className="mt-6 gap-2">
          <Link to="/products">
            <Package className="h-4 w-4" />
            Start Shopping
          </Link>
        </Button>
      )}
    </motion.div>
  )
}

export default function MyOrdersPage() {
  const [activeTab, setActiveTab] = useState<TabId>('active')
  const { getOrdersByStatus } = useStore()

  const tabOrders = getOrdersByStatus(activeTab)

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="heading-h1 text-primary">
                  My Orders
                </h1>
                <p className="mt-0.5 text-sm text-neutral-500">
                  <span className="font-semibold text-primary">{tabOrders.length}</span>{' '}
                  {tabOrders.length === 1 ? 'order' : 'orders'}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 flex gap-1 overflow-x-auto rounded-xl bg-neutral-100 p-1">
            {TAB_OPTIONS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-neutral-500 hover:text-primary'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {tabOrders.length === 0 ? (
                <EmptyState tab={activeTab} />
              ) : (
                <div className="space-y-4">
                  {tabOrders.map((order) => (
                    <motion.div key={order.id} variants={itemVariants} layout exit="exit">
                      <OrderCard order={order} />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </PageTransition>
  )
}
