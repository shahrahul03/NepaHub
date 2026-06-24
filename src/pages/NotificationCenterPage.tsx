import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Package, Truck, Gift, Star, X, CheckCheck, Settings, ChevronRight, ShoppingBag, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/context/StoreContext'

const TABS = ['All', 'Orders', 'Promotions', 'Rewards'] as const
type Tab = typeof TABS[number]

const NOTIFICATION_ICONS: Record<string, React.ReactNode> = {
  order: <Package className="h-5 w-5 text-primary" />,
  delivery: <Truck className="h-5 w-5 text-accent" />,
  promotion: <Gift className="h-5 w-5 text-rose-500" />,
  reward: <Star className="h-5 w-5 text-emerald-500" />,
}

const NOTIFICATION_BG: Record<string, string> = {
  order: 'bg-slate-100',
  delivery: 'bg-amber-50',
  promotion: 'bg-rose-50',
  reward: 'bg-emerald-50',
}

const TAB_ICONS: Record<Tab, React.ReactNode> = {
  All: <Bell className="h-4 w-4" />,
  Orders: <ShoppingBag className="h-4 w-4" />,
  Promotions: <Gift className="h-4 w-4" />,
  Rewards: <Star className="h-4 w-4" />,
}

function getIcon(type: string): React.ReactNode {
  return NOTIFICATION_ICONS[type] || <Bell className="h-5 w-5 text-neutral-400" />
}

function getBg(type: string): string {
  return NOTIFICATION_BG[type] || 'bg-neutral-100'
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, x: 80, transition: { duration: 0.2 } },
}

export default function NotificationCenterPage() {
  const { notifications, markNotificationRead } = useStore()
  const [activeTab, setActiveTab] = useState<Tab>('All')
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  const filtered = notifications.filter((n) => {
    if (dismissed.has(n.id)) return false
    if (activeTab === 'All') return true
    if (activeTab === 'Orders') return n.type === 'order' || n.type === 'delivery'
    if (activeTab === 'Promotions') return n.type === 'promotion'
    if (activeTab === 'Rewards') return n.type === 'reward'
    return true
  })

  const unreadCount = notifications.filter((n) => !n.read && !dismissed.has(n.id)).length
  const tabCounts = TABS.reduce(
    (acc, tab) => {
      if (tab === 'All') acc[tab] = notifications.filter((n) => !dismissed.has(n.id)).length
      else if (tab === 'Orders') acc[tab] = notifications.filter((n) => (n.type === 'order' || n.type === 'delivery') && !dismissed.has(n.id)).length
      else if (tab === 'Promotions') acc[tab] = notifications.filter((n) => n.type === 'promotion' && !dismissed.has(n.id)).length
      else if (tab === 'Rewards') acc[tab] = notifications.filter((n) => n.type === 'reward' && !dismissed.has(n.id)).length
      return acc
    },
    {} as Record<string, number>
  )

  const handleMarkAllRead = () => {
    notifications.forEach((n) => {
      if (!n.read) markNotificationRead(n.id)
    })
  }

  const handleDismiss = (id: string) => {
    setDismissed((prev) => new Set(prev).add(id))
  }

  const handleClick = (id: string) => {
    markNotificationRead(id)
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50">
                  <Bell className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h1 className="font-heading text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                    Notifications
                  </h1>
                  <p className="mt-0.5 text-sm text-neutral-500">
                    {unreadCount > 0 ? (
                      <span>
                        <span className="font-semibold text-neutral-900">{unreadCount}</span> unread notification{unreadCount !== 1 ? 's' : ''}
                      </span>
                    ) : (
                      'All caught up!'
                    )}
                  </p>
                </div>
              </div>
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={handleMarkAllRead} className="gap-1.5">
                  <CheckCheck className="h-4 w-4" />
                  <span className="hidden sm:inline">Mark All Read</span>
                </Button>
              )}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto border-b border-neutral-200 py-3 scrollbar-hide">
            {TABS.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                  }`}
                >
                  {TAB_ICONS[tab]}
                  <span>{tab}</span>
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                      isActive ? 'bg-white/20 text-white' : 'bg-neutral-200 text-neutral-600'
                    }`}
                  >
                    {tabCounts[tab]}
                  </span>
                </button>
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
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100">
                    <Bell className="h-7 w-7 text-neutral-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">No notifications</h3>
                  <p className="mt-1 max-w-xs text-sm text-neutral-500">
                    {activeTab === 'All'
                      ? 'You have no notifications yet. We\'ll notify you when something arrives.'
                      : `No ${activeTab.toLowerCase()} notifications to show.`}
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-2">
                  {filtered.map((notification, idx) => {
                    const isUnread = !notification.read
                    return (
                      <motion.div
                        key={notification.id}
                        layout
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3, delay: idx * 0.03 }}
                      >
                        <div
                          onClick={() => handleClick(notification.id)}
                          className={`group relative flex cursor-pointer items-start gap-4 rounded-xl p-4 transition-all ${
                            isUnread ? 'bg-primary-light ring-1 ring-neutral-200' : 'bg-white hover:bg-neutral-50'
                          }`}
                        >
                          {isUnread && (
                            <span className="absolute top-4 right-4 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-white" />
                          )}
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getBg(notification.type)}`}
                          >
                            {getIcon(notification.type)}
                          </div>
                          <div className="min-w-0 flex-1 pr-8">
                            <div className="flex items-start justify-between gap-2">
                              <h4
                                className={`text-sm leading-tight ${
                                  isUnread ? 'font-semibold text-neutral-900' : 'font-medium text-neutral-700'
                                }`}
                              >
                                {notification.title}
                              </h4>
                              <span className="flex shrink-0 items-center gap-1 text-[11px] text-neutral-400">
                                <Clock className="h-3 w-3" />
                                {formatDate(notification.date)}
                              </span>
                            </div>
                            <p
                              className={`mt-0.5 text-sm leading-relaxed ${
                                isUnread ? 'text-neutral-600' : 'text-neutral-500'
                              }`}
                            >
                              {notification.message}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDismiss(notification.id)
                            }}
                            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full opacity-0 transition-all group-hover:opacity-100 hover:bg-rose-50 hover:text-rose-500"
                            aria-label="Dismiss notification"
                          >
                            <X className="h-4 w-4" />
                          </button>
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
            <Link
              to="/help/notifications"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-accent"
            >
              <Settings className="h-4 w-4" />
              Notification Settings
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
