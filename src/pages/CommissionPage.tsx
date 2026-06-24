import { useState } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, Percent, TrendingUp, Wallet, Calendar, ChevronRight, Info, ArrowUpRight, ArrowDownRight, FileText, Download } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const monthlyData = [
  { month: 'January', orders: 34, sales: 425000, rate: 8, commission: 34000, payout: 391000, status: 'paid' as const },
  { month: 'February', orders: 41, sales: 512000, rate: 8, commission: 40960, payout: 471040, status: 'paid' as const },
  { month: 'March', orders: 38, sales: 478000, rate: 8, commission: 38240, payout: 439760, status: 'paid' as const },
  { month: 'April', orders: 52, sales: 645000, rate: 8, commission: 51600, payout: 593400, status: 'paid' as const },
  { month: 'May', orders: 47, sales: 589000, rate: 8, commission: 47120, payout: 541880, status: 'pending' as const },
  { month: 'June', orders: 29, sales: 356000, rate: 8, commission: 28480, payout: 327520, status: 'pending' as const },
]

const annualSummary = {
  totalOrders: monthlyData.reduce((a, b) => a + b.orders, 0),
  totalSales: monthlyData.reduce((a, b) => a + b.sales, 0),
  totalCommission: monthlyData.reduce((a, b) => a + b.commission, 0),
  totalPayout: monthlyData.reduce((a, b) => a + b.payout, 0),
}

const stagger = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const } },
}

export default function CommissionPage() {
  const [showTooltip, setShowTooltip] = useState(false)
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null)

  const summaryCards = [
    { label: 'Total Orders Value', value: `Rs ${annualSummary.totalSales.toLocaleString()}`, icon: DollarSign, change: '+18.3%', color: 'bg-blue-100 text-blue-600' },
    { label: 'Total Commission', value: `Rs ${annualSummary.totalCommission.toLocaleString()}`, icon: Percent, change: '8% rate', color: 'bg-amber-100 text-amber-600' },
    { label: 'Your Earnings', value: `Rs ${annualSummary.totalPayout.toLocaleString()}`, icon: TrendingUp, change: '+22.1%', color: 'bg-emerald-100 text-emerald-600' },
    { label: 'Pending Settlement', value: `Rs ${(annualSummary.totalPayout - monthlyData.filter(m => m.status === 'paid').reduce((a, b) => a + b.payout, 0)).toLocaleString()}`, icon: Wallet, change: '2 months', color: 'bg-purple-100 text-purple-600' },
  ]

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-6 lg:p-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-bold text-[#0F172A]">Commission & Earnings</h1>
              <p className="mt-1 text-sm text-gray-500">Track your sales commissions, payouts, and earnings at a glance.</p>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-2.5">
              <Percent className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-700">Standard Commission: 8%</span>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-auto w-auto ml-1 text-amber-400 hover:text-amber-600"
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                >
                  <Info className="h-3.5 w-3.5" />
                </Button>
                {showTooltip && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 rounded-lg bg-[#0F172A] px-4 py-3 text-xs text-white shadow-lg z-10">
                    <p className="leading-relaxed">
                      An 8% platform fee is deducted from each sale to cover transaction processing, marketing, and platform maintenance. The remaining 92% is your net earnings.
                    </p>
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-[#0F172A]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((s) => {
            const Icon = s.icon
            return (
              <motion.div key={s.label} variants={staggerItem}>
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg transition-transform group-hover:scale-110 duration-300', s.color)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="flex items-center gap-0.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                        <ArrowUpRight className="h-3 w-3" />
                        {s.change}
                      </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold font-heading text-[#0F172A]">{s.value}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{s.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-base font-bold text-[#0F172A]">Commission Breakdown</h3>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Calendar className="h-3.5 w-3.5" />
                  Last 6 months
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                      <th className="p-4 pl-6 font-medium">Month</th>
                      <th className="p-4 font-medium">Orders</th>
                      <th className="p-4 font-medium">Total Sales</th>
                      <th className="p-4 font-medium">Rate</th>
                      <th className="p-4 font-medium">Commission</th>
                      <th className="p-4 font-medium">Payout</th>
                      <th className="p-4 pr-6 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyData.map((m) => (
                      <tr
                        key={m.month}
                        onClick={() => setExpandedMonth(expandedMonth === m.month ? null : m.month)}
                        className={cn(
                          'border-b border-gray-50 text-[#0F172A] transition-colors cursor-pointer',
                          expandedMonth === m.month ? 'bg-amber-50/50' : 'hover:bg-gray-50'
                        )}
                      >
                        <td className="p-4 pl-6 font-medium">{m.month}</td>
                        <td className="p-4">{m.orders}</td>
                        <td className="p-4">Rs {m.sales.toLocaleString()}</td>
                        <td className="p-4">
                          <span className="inline-flex items-center gap-1 text-amber-600 font-medium">
                            <Percent className="h-3 w-3" />
                            {m.rate}%
                          </span>
                        </td>
                        <td className="p-4 font-medium text-amber-600">Rs {m.commission.toLocaleString()}</td>
                        <td className="p-4 font-semibold">Rs {m.payout.toLocaleString()}</td>
                        <td className="p-4 pr-6">
                          <Badge variant={m.status === 'paid' ? 'success' : 'warning'} className="capitalize">
                            {m.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-heading text-base font-bold text-[#0F172A]">Annual Summary</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: 'Total Orders', value: annualSummary.totalOrders, icon: ShoppingBagIcon },
                  { label: 'Gross Sales', value: annualSummary.totalSales, accent: false },
                  { label: 'Platform Commission', value: annualSummary.totalCommission, accent: true },
                  { label: 'Net Payout', value: annualSummary.totalPayout, accent: false },
                ].map((s, i) => {
                  const Icon = s.icon
                  return (
                    <div key={s.label}>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm text-gray-600">
                          {Icon && <Icon className="h-4 w-4 text-gray-400" />}
                          {s.label}
                        </span>
                        <span className={cn('text-sm font-semibold', s.accent ? 'text-amber-600' : 'text-[#0F172A]')}>
                          {s.label === 'Total Orders' ? s.value : `Rs ${(s.value as number).toLocaleString()}`}
                        </span>
                      </div>
                      {i < 3 && <Separator className="mt-4" />}
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-heading text-base font-bold text-[#0F172A]">How Commissions Work</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { step: '01', title: 'You make a sale', desc: 'When a customer purchases your product, the full amount is recorded in your account.' },
                  { step: '02', title: 'Commission is deducted', desc: 'An 8% platform fee is automatically deducted from each sale to cover platform costs.' },
                  { step: '03', title: 'Net amount credited', desc: 'The remaining 92% is added to your available balance as net earnings.' },
                  { step: '04', title: 'Monthly payout', desc: 'Your accumulated earnings are paid out monthly via bank transfer to your registered account.' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-700">{item.step}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-amber-50 to-white border border-amber-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Download Full Commission Report</p>
              <p className="text-xs text-gray-500">Get a detailed CSV of all your commissions and payouts</p>
            </div>
          </div>
          <Button variant="accent-soft" className="gap-1.5">
            <Download className="h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>
    </PageTransition>
  )
}

const ShoppingBagIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
)
