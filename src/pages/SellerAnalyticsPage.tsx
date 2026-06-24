import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Eye, MousePointerClick, DollarSign, ShoppingBag, BarChart3, PieChart, Calendar, ChevronDown, Download, Users, Search, ArrowUpRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type DateRange = '7d' | '30d' | '3m' | '1y'

const dateRanges: { id: DateRange; label: string }[] = [
  { id: '7d', label: 'Last 7 days' },
  { id: '30d', label: 'Last 30 days' },
  { id: '3m', label: 'Last 3 months' },
  { id: '1y', label: 'This Year' },
]

const dailyRevenue = [
  { day: 'Mon', revenue: 28500, orders: 18 },
  { day: 'Tue', revenue: 32200, orders: 22 },
  { day: 'Wed', revenue: 19800, orders: 14 },
  { day: 'Thu', revenue: 45100, orders: 31 },
  { day: 'Fri', revenue: 38900, orders: 26 },
  { day: 'Sat', revenue: 52300, orders: 35 },
  { day: 'Sun', revenue: 41200, orders: 28 },
]

const products = [
  { name: 'Hiking Boots Pro', category: 'Footwear', sold: 34, revenue: 289000, views: 1250, conv: 2.72 },
  { name: 'Wool Pashmina Shawl', category: 'Clothing', sold: 28, revenue: 98000, views: 890, conv: 3.15 },
  { name: 'Leather Sandals', category: 'Footwear', sold: 22, revenue: 92400, views: 720, conv: 3.06 },
  { name: 'Cotton Tote Bag', category: 'Accessories', sold: 19, revenue: 22800, views: 540, conv: 3.52 },
  { name: 'Dhaka Top', category: 'Clothing', sold: 16, revenue: 44800, views: 480, conv: 3.33 },
  { name: 'Handmade Ceramic Mug', category: 'Accessories', sold: 14, revenue: 32200, views: 410, conv: 3.41 },
  { name: 'Trekking Backpack', category: 'Outdoor', sold: 11, revenue: 82500, views: 380, conv: 2.89 },
  { name: 'Yoga Mat Premium', category: 'Outdoor', sold: 9, revenue: 31500, views: 310, conv: 2.90 },
  { name: 'Silver Earrings Set', category: 'Accessories', sold: 7, revenue: 17500, views: 290, conv: 2.41 },
  { name: 'Cashmere Beanie', category: 'Clothing', sold: 5, revenue: 12500, views: 230, conv: 2.17 },
]

const categoryData = [
  { name: 'Footwear', value: 35, color: 'bg-amber-500' },
  { name: 'Clothing', value: 28, color: 'bg-indigo-500' },
  { name: 'Accessories', value: 22, color: 'bg-emerald-500' },
  { name: 'Outdoor', value: 15, color: 'bg-rose-500' },
]

const trafficSources = [
  { name: 'Direct', value: 40, color: 'bg-amber-500' },
  { name: 'Search', value: 30, color: 'bg-indigo-500' },
  { name: 'Social', value: 18, color: 'bg-emerald-500' },
  { name: 'Email', value: 7, color: 'bg-purple-500' },
  { name: 'Other', value: 5, color: 'bg-gray-400' },
]

const topCustomers = [
  { name: 'Anita Sharma', email: 'anita@example.com', orders: 12, revenue: 89500 },
  { name: 'Maya Gurung', email: 'maya@example.com', orders: 15, revenue: 128500 },
  { name: 'Binod Thapa', email: 'binod@example.com', orders: 8, revenue: 67100 },
  { name: 'Sita Rai', email: 'sita@example.com', orders: 6, revenue: 52300 },
  { name: 'Ramesh KC', email: 'ramesh@example.com', orders: 5, revenue: 34200 },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const } },
}

export default function SellerAnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>('30d')

  const maxRevenue = Math.max(...dailyRevenue.map(d => d.revenue))
  const maxOrders = Math.max(...dailyRevenue.map(d => d.orders))
  const totalRevenue = dailyRevenue.reduce((a, d) => a + d.revenue, 0)
  const totalOrders = dailyRevenue.reduce((a, d) => a + d.orders, 0)
  const totalViews = products.reduce((a, p) => a + p.views, 0)
  const totalSold = products.reduce((a, p) => a + p.sold, 0)
  const conversionRate = ((totalOrders / totalViews) * 100).toFixed(1)

  const metrics = [
    { label: 'Revenue', value: `Rs ${totalRevenue.toLocaleString()}`, icon: DollarSign, change: '+18.2%', up: true, color: 'bg-emerald-100 text-emerald-600' },
    { label: 'Orders', value: totalOrders.toString(), icon: ShoppingBag, change: '+12.5%', up: true, color: 'bg-blue-100 text-blue-600' },
    { label: 'Views', value: totalViews.toLocaleString(), icon: Eye, change: '+8.3%', up: true, color: 'bg-purple-100 text-purple-600' },
    { label: 'Conversion Rate', value: `${conversionRate}%`, icon: MousePointerClick, change: '-0.4%', up: false, color: 'bg-amber-100 text-amber-600' },
  ]

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-6 lg:p-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-bold text-[#0F172A]">Analytics</h1>
              <p className="mt-1 text-sm text-gray-500">Detailed insights into your store performance and customer behavior.</p>
            </div>
            <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
              {dateRanges.map((dr) => (
                <Button
                  key={dr.id}
                  onClick={() => setDateRange(dr.id)}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'text-xs',
                    dateRange === dr.id && 'bg-white text-[#0F172A] shadow-sm hover:bg-white'
                  )}
                >
                  {dr.label}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => {
            const Icon = m.icon
            return (
              <motion.div key={m.label} variants={staggerItem}>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', m.color)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={cn('flex items-center gap-0.5 text-xs font-medium rounded-full px-1.5 py-0.5', m.up ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50')}>
                        {m.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {m.change}
                      </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold font-heading text-[#0F172A]">{m.value}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{m.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-base font-bold text-[#0F172A]">Revenue</h3>
                <span className="text-xs text-gray-400">Daily</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 h-48">
                {dailyRevenue.map((d) => (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-1.5">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-amber-500 to-amber-400 relative group"
                      style={{ minHeight: 6 }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[#0F172A] text-white text-[10px] px-2 py-1 rounded pointer-events-none">
                        Rs {d.revenue.toLocaleString()}
                      </div>
                    </motion.div>
                    <span className="text-[10px] text-gray-400">{d.day}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-base font-bold text-[#0F172A]">Orders</h3>
                <span className="text-xs text-gray-400">Daily</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 h-48">
                {dailyRevenue.map((d) => (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-1.5">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.orders / maxOrders) * 100}%` }}
                      transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
                      className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-indigo-500 to-indigo-400 relative group"
                      style={{ minHeight: 6 }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[#0F172A] text-white text-[10px] px-2 py-1 rounded pointer-events-none">
                        {d.orders} orders
                      </div>
                    </motion.div>
                    <span className="text-[10px] text-gray-400">{d.day}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-[#0F172A]">Product Performance</h3>
              <Button variant="ghost" size="sm" className="text-xs gap-1">
                <Download className="h-3.5 w-3.5" /> Export
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                    <th className="p-4 pl-6 font-medium">Product</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">Units Sold</th>
                    <th className="p-4 font-medium">Revenue</th>
                    <th className="p-4 font-medium">Views</th>
                    <th className="p-4 pr-6 font-medium">Conversion</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p.name} className={cn('border-b border-gray-50 text-[#0F172A]', i < 3 && 'bg-amber-50/30')}>
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                            i === 0 ? 'bg-amber-500 text-white' : i === 1 ? 'bg-gray-300 text-gray-600' : i === 2 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-400'
                          )}>
                            {i + 1}
                          </span>
                          <span className="font-medium">{p.name}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className="text-[11px]">{p.category}</Badge>
                      </td>
                      <td className="p-4 font-semibold">{p.sold}</td>
                      <td className="p-4 font-semibold">Rs {p.revenue.toLocaleString()}</td>
                      <td className="p-4 text-gray-500">{p.views.toLocaleString()}</td>
                      <td className="p-4 pr-6">
                        <span className={cn(
                          'text-xs font-semibold',
                          p.conv >= 3 ? 'text-emerald-600' : p.conv >= 2.5 ? 'text-amber-600' : 'text-red-500'
                        )}>
                          {p.conv}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <h3 className="font-heading text-sm font-bold text-[#0F172A]">Category Breakdown</h3>
            </CardHeader>
            <CardContent>
              <div className="flex h-32 items-center justify-center mb-5">
                <div className="relative h-28 w-28 rounded-full overflow-hidden flex">
                  {categoryData.map((c) => {
                    const totalDeg = categoryData.reduce((a, d) => a + d.value, 0)
                    const segs = categoryData.map(d => (d.value / totalDeg) * 360)
                    let offset = 0
                    return segs.map((deg, idx) => {
                      const seg = (
                        <div
                          key={categoryData[idx].name}
                          className={cn('absolute inset-0', categoryData[idx].color)}
                          style={{
                            clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos((offset * Math.PI) / 180)}% ${50 + 50 * Math.sin((offset * Math.PI) / 180)}%, ${50 + 50 * Math.cos(((offset + deg) * Math.PI) / 180)}% ${50 + 50 * Math.sin(((offset + deg) * Math.PI) / 180)}%)`,
                          }}
                        />
                      )
                      offset += deg
                      return seg
                    })
                  })}
                  <div className="absolute inset-3 rounded-full bg-white flex items-center justify-center">
                    <span className="text-xs font-bold text-[#0F172A]">100%</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2.5">
                {categoryData.map((c) => (
                  <div key={c.name} className="flex items-center gap-2">
                    <div className={cn('h-2.5 w-2.5 rounded-full shrink-0', c.color)} />
                    <span className="flex-1 text-xs text-gray-600">{c.name}</span>
                    <span className="text-xs font-semibold text-[#0F172A]">{c.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-heading text-sm font-bold text-[#0F172A]">Traffic Sources</h3>
            </CardHeader>
            <CardContent>
              <div className="flex h-8 w-full rounded-full overflow-hidden mb-5">
                {trafficSources.map((s) => (
                  <div key={s.name} className={cn(s.color, 'first:rounded-l-full last:rounded-r-full')} style={{ width: `${s.value}%` }} />
                ))}
              </div>
              <div className="space-y-3">
                {trafficSources.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className={cn('h-2 w-2 rounded-full', s.color)} />
                        <span className="text-xs text-gray-600">{s.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#0F172A]">{s.value}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.value}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={cn('h-full rounded-full', s.color)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-bold text-[#0F172A]">Top Customers</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topCustomers.map((c, i) => (
                  <div key={c.email} className="flex items-center gap-3">
                    <div className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                      i === 0 ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-500'
                    )}>
                      {c.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#0F172A] truncate">{c.name}</p>
                      <p className="text-xs text-gray-400 truncate">{c.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-[#0F172A]">Rs {c.revenue.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-400">{c.orders} orders</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
