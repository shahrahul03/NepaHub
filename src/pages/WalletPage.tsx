import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, Send, Gift, TrendingUp, Clock, Check, ChevronRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

type FilterTab = 'all' | 'money-in' | 'money-out'

interface Transaction {
  id: string
  icon: 'send' | 'receive' | 'payment'
  merchant: string
  description: string
  amount: number
  date: string
  status: 'completed' | 'pending' | 'failed'
}

interface PointsEntry {
  id: string
  description: string
  points: number
  date: string
  type: 'earned' | 'redeemed'
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', icon: 'receive', merchant: 'NepaHub Order #3842', description: 'Handwoven Pashmina Shawl', amount: 2450, date: '2026-06-20', status: 'completed' },
  { id: 't2', icon: 'send', merchant: 'Send to Rojina', description: 'Split payment', amount: -800, date: '2026-06-19', status: 'completed' },
  { id: 't3', icon: 'payment', merchant: 'Mount & Mellow', description: 'Khukuri Canvas Boots', amount: -5200, date: '2026-06-18', status: 'completed' },
  { id: 't4', icon: 'receive', merchant: 'Refund - Order #3711', description: 'Size exchange adjustment', amount: 1200, date: '2026-06-16', status: 'completed' },
  { id: 't5', icon: 'send', merchant: 'Send to Binita', description: 'Gift contribution', amount: -500, date: '2026-06-15', status: 'pending' },
  { id: 't6', icon: 'payment', merchant: 'Dhaka Topi Co.', description: 'Premium Dhaka Topi', amount: -1800, date: '2026-06-14', status: 'completed' },
  { id: 't7', icon: 'receive', merchant: 'NepaHub Order #3610', description: 'Hemp Tote Bag', amount: 3400, date: '2026-06-12', status: 'completed' },
  { id: 't8', icon: 'payment', merchant: 'Himalayan Leather', description: 'Tooled Leather Belt', amount: -2900, date: '2026-06-10', status: 'failed' },
]

const MOCK_POINTS_HISTORY: PointsEntry[] = [
  { id: 'p1', description: 'Order #3842 - Pashmina Shawl', points: 49, date: '2026-06-20', type: 'earned' },
  { id: 'p2', description: 'Redeemed - Free Shipping Coupon', points: -200, date: '2026-06-17', type: 'redeemed' },
  { id: 'p3', description: 'Order #3610 - Hemp Tote Bag', points: 68, date: '2026-06-12', type: 'earned' },
  { id: 'p4', description: 'Product Review - Khukuri Boots', points: 50, date: '2026-06-11', type: 'earned' },
  { id: 'p5', description: 'Referral Bonus - Anish Sharma', points: 100, date: '2026-06-08', type: 'earned' },
  { id: 'p6', description: 'Redeemed - Rs 200 Discount', points: -500, date: '2026-06-05', type: 'redeemed' },
]

const FILTERS: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'money-in', label: 'Money In' },
  { key: 'money-out', label: 'Money Out' },
]

const MOCK_BALANCE = 2450

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all')
  const [pointsTab, setPointsTab] = useState<'all' | 'earned' | 'redeemed'>('all')

  const filteredTransactions = MOCK_TRANSACTIONS.filter((tx) => {
    if (activeTab === 'all') return true
    if (activeTab === 'money-in') return tx.amount > 0
    return tx.amount < 0
  })

  const filteredPoints = MOCK_POINTS_HISTORY.filter((entry) => {
    if (pointsTab === 'all') return true
    return entry.type === pointsTab
  })

  const getIcon = (icon: Transaction['icon']) => {
    switch (icon) {
      case 'receive': return <ArrowDownLeft className="h-4 w-4 text-emerald-600" />
      case 'send': return <ArrowUpRight className="h-4 w-4 text-blue-600" />
      case 'payment': return <Wallet className="h-4 w-4 text-red-500" />
    }
  }

  const getIconBg = (icon: Transaction['icon']) => {
    switch (icon) {
      case 'receive': return 'bg-emerald-50'
      case 'send': return 'bg-blue-50'
      case 'payment': return 'bg-red-50'
    }
  }

  const statusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'completed': return <Badge variant="success" className="text-[10px] px-1.5 py-0">Completed</Badge>
      case 'pending': return <Badge variant="warning" className="text-[10px] px-1.5 py-0">Pending</Badge>
      case 'failed': return <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-red-200 text-red-600">Failed</Badge>
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
                <Wallet className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="heading-h1 text-neutral-900">
                  My Wallet
                </h1>
                <p className="mt-0.5 text-sm text-neutral-500">Manage your balance and transactions</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <Card className="lg:col-span-2 bg-gradient-to-br from-primary to-primary-hover text-white border-0">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-neutral-400">Total Balance</p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                    <Wallet className="h-4 w-4 text-accent" />
                  </div>
                </div>
                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                  className="heading-h1 tracking-tight lg:heading-display"
                >
                  Rs {MOCK_BALANCE.toLocaleString()}
                </motion.p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <Button variant="accent" size="sm" className="gap-1.5">
                    <Plus className="h-4 w-4" />
                    Add Money
                  </Button>
                  <Button variant="outline-dark" size="sm" className="gap-1.5">
                    <Send className="h-4 w-4" />
                    Send
                  </Button>
                  <Button variant="outline-dark" size="sm" className="gap-1.5">
                    <ArrowDownLeft className="h-4 w-4" />
                    Request
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="heading-h4 text-neutral-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-accent" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">This month</span>
                    <span className="text-sm font-bold text-neutral-900">Rs 12,450</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">Money In</span>
                    <span className="text-sm font-bold text-emerald-600">+Rs 7,050</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">Money Out</span>
                    <span className="text-sm font-bold text-red-500">-Rs 13,700</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">Transactions</span>
                    <span className="text-sm font-bold text-neutral-900">24</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <div className="p-6 pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="heading-h2 text-neutral-900">Recent Transactions</h2>
                <div className="flex gap-1 bg-neutral-100 rounded-lg p-0.5">
                  {FILTERS.map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setActiveTab(f.key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                        activeTab === f.key
                          ? 'bg-white text-neutral-900 shadow-sm'
                          : 'text-neutral-500 hover:text-neutral-700'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {filteredTransactions.length === 0 ? (
                  <CardContent className="p-8 text-center">
                    <Wallet className="mx-auto h-12 w-12 text-neutral-300 mb-3" />
                    <p className="text-sm font-medium text-neutral-500">No transactions found</p>
                  </CardContent>
                ) : (
                  filteredTransactions.map((tx, idx) => (
                    <div key={tx.id}>
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between px-6 py-3.5 hover:bg-neutral-50 transition-colors">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${getIconBg(tx.icon)}`}>
                            {getIcon(tx.icon)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-neutral-900 truncate">{tx.merchant}</p>
                              {statusBadge(tx.status)}
                            </div>
                            <p className="text-xs text-neutral-500">{tx.description}</p>
                            <p className="text-[11px] text-neutral-400 mt-0.5">
                              {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <span className={`text-sm font-bold shrink-0 ml-4 ${
                          tx.amount > 0 ? 'text-emerald-600' : 'text-red-500'
                        }`}>
                          {tx.amount > 0 ? '+' : ''}Rs {Math.abs(tx.amount).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-accent" />
                  <h2 className="heading-h2 text-neutral-900">NepaPoints</h2>
                </div>
                <Badge variant="accent" className="text-xs">1 pt = Rs 1</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
                  <Gift className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Your Points Balance</p>
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 150 }}
                    className="text-2xl font-bold text-neutral-900"
                  >
                    1,450 pts
                  </motion.p>
                  <p className="text-xs text-neutral-400 mt-0.5">Worth Rs 1,450 in rewards</p>
                </div>
              </div>

              <div className="flex gap-1 bg-neutral-100 rounded-lg p-0.5 mb-4 w-fit">
                {(['all', 'earned', 'redeemed'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setPointsTab(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-all ${
                      pointsTab === tab
                        ? 'bg-white text-neutral-900 shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-700'
                    }`}
                  >
                    {tab === 'all' ? 'All' : tab}
                  </button>
                ))}
              </div>

              <div className="max-h-64 overflow-y-auto">
                {filteredPoints.length === 0 ? (
                  <p className="text-sm text-neutral-500 text-center py-6">No points activity yet</p>
                ) : (
                  filteredPoints.map((entry, idx) => (
                    <div key={entry.id}>
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between py-3 hover:bg-neutral-50 transition-colors px-1">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
                            entry.type === 'earned' ? 'bg-emerald-50' : 'bg-red-50'
                          }`}>
                            {entry.type === 'earned' ? (
                              <TrendingUp className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <Gift className="h-4 w-4 text-red-500" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm text-neutral-900 truncate">{entry.description}</p>
                            <p className="text-xs text-neutral-400">
                              {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <span className={`text-sm font-bold shrink-0 ml-3 ${
                          entry.type === 'earned' ? 'text-emerald-600' : 'text-red-500'
                        }`}>
                          {entry.type === 'earned' ? '+' : ''}{entry.points} pts
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </PageTransition>
  )
}
