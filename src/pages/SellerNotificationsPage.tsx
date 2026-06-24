import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, ShoppingBag, Star, Package, AlertTriangle, RefreshCw, DollarSign, Check, X, CheckCheck, ChevronRight, Settings, Clock, MessageSquare, ThumbsUp, Truck, Shield } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type TabId = 'all' | 'orders' | 'reviews' | 'system'

interface SellerNotification {
  id: string
  type: 'new_order' | 'low_stock' | 'new_review' | 'return_request' | 'payout' | 'product_approved' | 'system_update'
  title: string
  message: string
  timestamp: string
  read: boolean
}

const notifications: SellerNotification[] = [
  { id: 'n1', type: 'new_order', title: 'New Order Received', message: 'New order #ORD-0045 from Anita Sharma', timestamp: '2026-06-23T09:30:00', read: false },
  { id: 'n2', type: 'new_order', title: 'New Order Received', message: 'New order #ORD-0044 from Ramesh KC', timestamp: '2026-06-23T08:15:00', read: false },
  { id: 'n3', type: 'low_stock', title: 'Low Stock Alert', message: 'Hiking Boots Pro is running low (3 remaining)', timestamp: '2026-06-23T07:00:00', read: false },
  { id: 'n4', type: 'new_review', title: 'New Review', message: 'Prakash A. reviewed Hiking Boots Pro (5 stars)', timestamp: '2026-06-22T18:45:00', read: false },
  { id: 'n5', type: 'return_request', title: 'Return Requested', message: 'Return requested for Order #ORD-0038 - Damaged Product', timestamp: '2026-06-22T15:20:00', read: true },
  { id: 'n6', type: 'payout', title: 'Payout Processed', message: 'Payout of Rs 45,200 has been processed to your account', timestamp: '2026-06-22T12:00:00', read: true },
  { id: 'n7', type: 'product_approved', title: 'Product Approved', message: 'Hemp Backpack has been approved and is now live', timestamp: '2026-06-21T16:30:00', read: true },
  { id: 'n8', type: 'system_update', title: 'New Feature Available', message: 'New feature: Bulk product upload now available', timestamp: '2026-06-21T10:00:00', read: false },
  { id: 'n9', type: 'new_order', title: 'New Order Received', message: 'New order #ORD-0043 from Sita Rai', timestamp: '2026-06-20T14:00:00', read: true },
  { id: 'n10', type: 'low_stock', title: 'Low Stock Alert', message: 'Wool Pashmina Shawl is running low (5 remaining)', timestamp: '2026-06-20T11:30:00', read: true },
  { id: 'n11', type: 'new_review', title: 'New Review', message: 'Sunita D. reviewed Wool Pashmina Shawl (4 stars)', timestamp: '2026-06-19T20:15:00', read: false },
  { id: 'n12', type: 'return_request', title: 'Return Resolved', message: 'Return for Order #ORD-0035 has been resolved', timestamp: '2026-06-19T09:45:00', read: true },
  { id: 'n13', type: 'payout', title: 'Payout Initiated', message: 'Payout of Rs 32,800 has been initiated (processing)', timestamp: '2026-06-18T16:00:00', read: false },
  { id: 'n14', type: 'product_approved', title: 'Product Approved', message: 'Bamboo Water Bottle has been approved', timestamp: '2026-06-18T13:20:00', read: true },
  { id: 'n15', type: 'system_update', title: 'Platform Update', message: 'Dashboard analytics have been improved with new charts', timestamp: '2026-06-17T22:00:00', read: true },
  { id: 'n16', type: 'new_order', title: 'New Order Received', message: 'New order #ORD-0042 from Maya Gurung', timestamp: '2026-06-17T10:30:00', read: true },
  { id: 'n17', type: 'low_stock', title: 'Low Stock Alert', message: 'Cotton Tote Bag is running low (8 remaining)', timestamp: '2026-06-16T15:00:00', read: true },
  { id: 'n18', type: 'new_review', title: 'New Review', message: 'Raj K. reviewed Leather Sandals (4 stars)', timestamp: '2026-06-16T11:10:00', read: true },
  { id: 'n19', type: 'system_update', title: 'Scheduled Maintenance', message: 'Platform will be down for maintenance on June 25, 2-4 AM', timestamp: '2026-06-15T09:00:00', read: false },
  { id: 'n20', type: 'payout', title: 'Payout Processed', message: 'Payout of Rs 28,500 has been processed to your account', timestamp: '2026-06-14T12:00:00', read: true },
]

const typeConfig: Record<string, { icon: React.ElementType; bg: string; iconColor: string }> = {
  new_order: { icon: ShoppingBag, bg: 'bg-blue-50', iconColor: 'text-blue-600' },
  low_stock: { icon: AlertTriangle, bg: 'bg-amber-50', iconColor: 'text-amber-600' },
  new_review: { icon: Star, bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  return_request: { icon: RefreshCw, bg: 'bg-rose-50', iconColor: 'text-rose-600' },
  payout: { icon: DollarSign, bg: 'bg-violet-50', iconColor: 'text-violet-600' },
  product_approved: { icon: Check, bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  system_update: { icon: Shield, bg: 'bg-indigo-50', iconColor: 'text-indigo-600' },
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'orders', label: 'Orders' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'system', label: 'System' },
]

function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const mins = Math.floor(diff / 60000)
  const hrs = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  if (hrs < 24) return `${hrs}h ago`
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, x: 80, transition: { duration: 0.2 } },
}

export default function SellerNotificationsPage() {
  const [list, setList] = useState(notifications)
  const [activeTab, setActiveTab] = useState<TabId>('all')
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  const filtered = list.filter(n => {
    if (dismissed.has(n.id)) return false
    if (activeTab === 'all') return true
    if (activeTab === 'orders') return ['new_order', 'return_request'].includes(n.type)
    if (activeTab === 'reviews') return ['new_review'].includes(n.type)
    if (activeTab === 'system') return ['low_stock', 'payout', 'product_approved', 'system_update'].includes(n.type)
    return true
  })

  const unreadCount = list.filter(n => !n.read && !dismissed.has(n.id)).length

  const tabCounts = tabs.reduce((acc, tab) => {
    if (tab.id === 'all') acc[tab.id] = list.filter(n => !dismissed.has(n.id)).length
    else if (tab.id === 'orders') acc[tab.id] = list.filter(n => ['new_order', 'return_request'].includes(n.type) && !dismissed.has(n.id)).length
    else if (tab.id === 'reviews') acc[tab.id] = list.filter(n => n.type === 'new_review' && !dismissed.has(n.id)).length
    else if (tab.id === 'system') acc[tab.id] = list.filter(n => ['low_stock', 'payout', 'product_approved', 'system_update'].includes(n.type) && !dismissed.has(n.id)).length
    return acc
  }, {} as Record<string, number>)

  const markRead = (id: string) => {
    setList(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllRead = () => {
    setList(prev => prev.map(n => ({ ...n, read: true })))
  }

  const dismissNotif = (id: string) => {
    setDismissed(prev => new Set(prev).add(id))
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <section className="border-b border-border bg-white">
          <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50">
                  <Bell className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h1 className="font-heading text-2xl font-bold tracking-tight text-primary">Notifications</h1>
                  <p className="text-sm text-muted mt-0.5">
                    {unreadCount > 0 ? (
                      <span><span className="font-semibold text-primary">{unreadCount}</span> unread notification{unreadCount !== 1 ? 's' : ''}</span>
                    ) : 'All caught up!'}
                  </p>
                </div>
              </div>
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllRead} className="gap-1.5">
                  <CheckCheck className="h-4 w-4" />
                  <span className="hidden sm:inline">Mark All Read</span>
                </Button>
              )}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto border-b border-border py-3">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'relative text-sm',
                    isActive && 'bg-primary text-white shadow-sm hover:bg-primary'
                  )}
                >
                  {tab.label}
                  <span className={cn(
                    'rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
                    isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-muted'
                  )}>
                    {tabCounts[tab.id]}
                  </span>
                </Button>
              )
            })}
          </div>

          <div className="py-4">
            <AnimatePresence mode="popLayout">
              {filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                    <Bell className="h-7 w-7 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary">No notifications</h3>
                  <p className="mt-1 max-w-xs text-sm text-muted">
                    {activeTab === 'all'
                      ? 'You have no notifications yet.'
                      : `No ${activeTab.toLowerCase()} notifications to show.`}
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-2">
                  {filtered.map((n, idx) => {
                    const config = typeConfig[n.type]
                    const Icon = config.icon
                    const isUnread = !n.read

                    return (
                      <motion.div
                        key={n.id}
                        layout
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3, delay: idx * 0.03 }}
                      >
                        <div
                          onClick={() => markRead(n.id)}
                          className={cn(
                            'group relative flex cursor-pointer items-start gap-4 rounded-xl p-4 transition-all',
                            isUnread ? 'bg-primary-light ring-1 ring-border' : 'bg-white hover:bg-gray-50'
                          )}
                        >
                          {isUnread && (
                            <span className="absolute top-4 right-4 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-white" />
                          )}
                          <div className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', config.bg)}>
                            <Icon className={cn('h-5 w-5', config.iconColor)} />
                          </div>
                          <div className="min-w-0 flex-1 pr-8">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className={cn('text-sm leading-tight', isUnread ? 'font-semibold text-primary' : 'font-medium text-foreground')}>
                                {n.title}
                              </h4>
                              <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted">
                                <Clock className="h-3 w-3" />
                                {formatTime(n.timestamp)}
                              </span>
                            </div>
                            <p className={cn('mt-0.5 text-sm leading-relaxed', isUnread ? 'text-foreground' : 'text-muted')}>
                              {n.message}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); dismissNotif(n.id) }}
                            className="absolute right-3 top-3 h-7 w-7 rounded-full opacity-0 transition-all group-hover:opacity-100 hover:bg-rose-50 hover:text-rose-500"
                            aria-label="Dismiss"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </AnimatePresence>
          </div>

          <Separator className="my-2" />
          <div className="py-4 text-center">
            <Button variant="ghost" className="gap-1.5 text-sm font-medium text-muted hover:text-accent">
              <Settings className="h-4 w-4" />
              Notification Settings
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
