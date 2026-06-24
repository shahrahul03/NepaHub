import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, ShoppingBag, Users, TrendingUp, CreditCard,
  Star, Percent, Settings, BarChart3, Eye, MousePointerClick, DollarSign,
  ExternalLink, Search, Plus, Edit2, Trash2, ChevronDown, MoreHorizontal
} from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type TabId = 'dashboard' | 'products' | 'orders' | 'analytics' | 'revenue' | 'customers' | 'reviews' | 'coupons' | 'settings'

interface TabDef { id: TabId; label: string; icon: React.ElementType }

const tabs: TabDef[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'revenue', label: 'Revenue', icon: CreditCard },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'coupons', label: 'Coupons', icon: Percent },
  { id: 'settings', label: 'Store Settings', icon: Settings },
]

const mockOrders = [
  { id: '#ORD-0042', customer: 'Anita Sharma', items: 3, total: 12500, status: 'delivered', date: '2026-06-21' },
  { id: '#ORD-0041', customer: 'Ramesh KC', items: 1, total: 4500, status: 'shipped', date: '2026-06-20' },
  { id: '#ORD-0040', customer: 'Sita Rai', items: 2, total: 8900, status: 'processing', date: '2026-06-19' },
  { id: '#ORD-0039', customer: 'Binod Thapa', items: 4, total: 22300, status: 'pending', date: '2026-06-18' },
  { id: '#ORD-0038', customer: 'Maya Gurung', items: 1, total: 3200, status: 'cancelled', date: '2026-06-17' },
]

const mockProducts = [
  { id: 1, name: 'Hiking Boots Pro', price: 8500, stock: 23, status: 'active' as const, sales: 47, image: 'https://placehold.co/48x48/0F172A/F59E0B?text=HB' },
  { id: 2, name: 'Wool Pashmina Shawl', price: 3500, stock: 15, status: 'active' as const, sales: 89, image: 'https://placehold.co/48x48/F59E0B/FFFFFF?text=PS' },
  { id: 3, name: 'Dhaka Top', price: 2800, stock: 0, status: 'draft' as const, sales: 0, image: 'https://placehold.co/48x48/1E293B/FFFFFF?text=DT' },
  { id: 4, name: 'Leather Sandals', price: 4200, stock: 31, status: 'active' as const, sales: 156, image: 'https://placehold.co/48x48/6366F1/FFFFFF?text=LS' },
  { id: 5, name: 'Cotton Tote Bag', price: 1200, stock: 8, status: 'active' as const, sales: 203, image: 'https://placehold.co/48x48/10B981/FFFFFF?text=TB' },
]

const mockTopProducts = [
  { name: 'Cotton Tote Bag', sales: 203, revenue: 243600 },
  { name: 'Leather Sandals', sales: 156, revenue: 655200 },
  { name: 'Wool Pashmina Shawl', sales: 89, revenue: 311500 },
  { name: 'Hiking Boots Pro', sales: 47, revenue: 399500 },
  { name: 'Handmade Ceramic Mug', sales: 34, revenue: 78200 },
]

const monthlyRevenue = [
  { month: 'Jan', revenue: 185000 },
  { month: 'Feb', revenue: 220000 },
  { month: 'Mar', revenue: 258000 },
  { month: 'Apr', revenue: 195000 },
  { month: 'May', revenue: 312000 },
  { month: 'Jun', revenue: 289000 },
]

const mockCustomers = [
  { name: 'Anita Sharma', email: 'anita@example.com', orders: 12, spent: 89500, lastOrder: '2026-06-21' },
  { name: 'Ramesh KC', email: 'ramesh@example.com', orders: 5, spent: 34200, lastOrder: '2026-06-20' },
  { name: 'Sita Rai', email: 'sita@example.com', orders: 8, spent: 67100, lastOrder: '2026-06-19' },
  { name: 'Binod Thapa', email: 'binod@example.com', orders: 3, spent: 22300, lastOrder: '2026-06-18' },
  { name: 'Maya Gurung', email: 'maya@example.com', orders: 15, spent: 128500, lastOrder: '2026-06-17' },
]

const mockReviews = [
  { id: 1, product: 'Hiking Boots Pro', user: 'Prakash A.', rating: 5, text: 'Amazing quality, very comfortable for long treks!', date: '2026-06-20' },
  { id: 2, product: 'Wool Pashmina Shawl', user: 'Sunita D.', rating: 4, text: 'Beautiful shawl, soft and warm. Colors are vibrant.', date: '2026-06-18' },
  { id: 3, product: 'Cotton Tote Bag', user: 'Raj K.', rating: 5, text: 'Perfect for daily use. Sturdy and stylish.', date: '2026-06-15' },
  { id: 4, product: 'Leather Sandals', user: 'Deepa M.', rating: 4, text: 'Good quality leather. Slight adjustment needed on sizing.', date: '2026-06-12' },
]

const mockCoupons = [
  { code: 'WELCOME10', discount: '10%', minOrder: 2000, uses: 45, maxUses: 100, active: true },
  { code: 'FREESHIP', discount: 'Free Shipping', minOrder: 5000, uses: 28, maxUses: 50, active: true },
  { code: 'SUMMER50', discount: 'Rs 500 off', minOrder: 10000, uses: 12, maxUses: 30, active: false },
]

const statusColor: Record<string, string> = {
  delivered: 'bg-emerald-100 text-emerald-700',
  shipped: 'bg-blue-100 text-blue-700',
  processing: 'bg-amber-100 text-amber-700',
  pending: 'bg-gray-100 text-gray-700',
  cancelled: 'bg-red-100 text-red-700',
}

const statusColorBadge: Record<string, 'success' | 'warning' | 'default' | 'outline'> = {
  active: 'success',
  draft: 'outline',
}

const DashboardContent = () => {
  const maxRev = Math.max(...monthlyRevenue.map(r => r.revenue))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'Views', value: '12,450', icon: Eye, change: '+12%' },
          { label: 'Clicks', value: '3,890', icon: MousePointerClick, change: '+8%' },
          { label: 'Orders', value: '156', icon: ShoppingBag, change: '+23%' },
          { label: 'Conversion', value: '4.2%', icon: TrendingUp, change: '+1.2%' },
          { label: 'Revenue', value: 'Rs 4,52,800', icon: DollarSign, change: '+18%' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <Card key={s.label}>
              <CardContent className="p-4 md:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{s.change}</span>
                </div>
                <p className="mt-3 text-2xl font-bold font-heading text-primary">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-primary">Revenue Trend</h3>
              <span className="text-xs text-gray-400">Last 6 months</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyRevenue.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.revenue / maxRev) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-amber-500 to-amber-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-gray-400">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Top Products</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTopProducts.slice(0, 4).map((p, i) => (
                <div key={p.name} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-primary truncate">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.sales} sales</p>
                  </div>
                  <span className="text-xs font-semibold text-gray-600">Rs {p.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-bold text-primary">Recent Orders</h3>
            <Button variant="ghost" size="sm" className="text-xs">View All</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                  <th className="pb-3 pr-4 font-medium">Order ID</th>
                  <th className="pb-3 pr-4 font-medium">Customer</th>
                  <th className="pb-3 pr-4 font-medium">Items</th>
                  <th className="pb-3 pr-4 font-medium">Total</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 pr-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 text-primary">
                    <td className="py-3 pr-4 font-medium">{o.id}</td>
                    <td className="py-3 pr-4">{o.customer}</td>
                    <td className="py-3 pr-4">{o.items}</td>
                    <td className="py-3 pr-4">Rs {o.total.toLocaleString()}</td>
                    <td className="py-3 pr-4">
                      <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusColor[o.status])}>{o.status}</span>
                    </td>
                    <td className="py-3 pr-4 text-gray-400">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const ProductsContent = () => (
  <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="relative flex-1 max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input className="pl-9" placeholder="Search products..." />
      </div>
      <Button variant="accent-soft" className="gap-1.5">
        <Plus className="h-4 w-4" /> Add Product
      </Button>
    </div>
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Product</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Stock</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Sales</th>
                <th className="p-4 pr-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 text-primary">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-4">Rs {p.price.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={cn(p.stock === 0 ? 'text-red-500' : 'text-gray-600')}>{p.stock === 0 ? 'Out of Stock' : p.stock}</span>
                  </td>
                  <td className="p-4">
                    <Badge variant={statusColorBadge[p.status]} className="capitalize">{p.status}</Badge>
                  </td>
                  <td className="p-4">{p.sales}</td>
                  <td className="p-4 pr-6 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  </div>
)

const OrdersContent = () => (
  <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="relative flex-1 max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input className="pl-9" placeholder="Search orders..." />
      </div>
      <div className="flex gap-2">
        {['All', 'Pending', 'Processing', 'Shipped', 'Delivered'].map((f) => (
          <Button key={f} variant="ghost" size="sm" className={cn('text-xs', f === 'All' && 'bg-gray-100')}>{f}</Button>
        ))}
      </div>
    </div>
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Order ID</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Items</th>
                <th className="p-4 font-medium">Total</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 pr-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 text-primary">
                  <td className="p-4 pl-6 font-medium">{o.id}</td>
                  <td className="p-4">{o.customer}</td>
                  <td className="p-4">{o.items}</td>
                  <td className="p-4">Rs {o.total.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusColor[o.status])}>{o.status}</span>
                  </td>
                  <td className="p-4 text-gray-400">{o.date}</td>
                  <td className="p-4 pr-6 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  </div>
)

const CustomersContent = () => (
  <div className="space-y-6">
    <div className="relative max-w-xs">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      <Input className="pl-9" placeholder="Search customers..." />
    </div>
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Customer</th>
                <th className="p-4 font-medium">Orders</th>
                <th className="p-4 font-medium">Total Spent</th>
                <th className="p-4 pr-6 font-medium text-right">Last Order</th>
              </tr>
            </thead>
            <tbody>
              {mockCustomers.map((c) => (
                <tr key={c.email} className="border-b border-gray-50 text-primary">
                  <td className="p-4 pl-6">
                    <div>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.email}</p>
                    </div>
                  </td>
                  <td className="p-4">{c.orders}</td>
                  <td className="p-4">Rs {c.spent.toLocaleString()}</td>
                  <td className="p-4 pr-6 text-right text-gray-400">{c.lastOrder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  </div>
)

const AnalyticsContent = () => {
  const maxRev = Math.max(...monthlyRevenue.map(r => r.revenue))
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Views', value: '1,24,890', icon: Eye },
          { label: 'Avg. Session', value: '3m 42s', icon: TrendingUp },
          { label: 'Bounce Rate', value: '32.5%', icon: BarChart3 },
          { label: 'Repeat Rate', value: '28.3%', icon: Users },
        ].map((s) => {
          const Icon = s.icon
          return (
            <Card key={s.label}>
              <CardContent className="p-4 md:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 text-2xl font-bold font-heading text-primary">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Monthly Revenue</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyRevenue.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.revenue / maxRev) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-violet-500 to-indigo-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-gray-400">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Product Performance</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTopProducts.map((p) => {
                const maxSales = mockTopProducts[0].sales
                return (
                  <div key={p.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-700">{p.name}</span>
                      <span className="text-xs text-gray-400">{p.sales} sold</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(p.sales / maxSales) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Category Breakdown</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Footwear', value: 42, color: 'bg-amber-500' },
                { name: 'Accessories', value: 28, color: 'bg-indigo-500' },
                { name: 'Clothing', value: 18, color: 'bg-emerald-500' },
                { name: 'Outdoor', value: 12, color: 'bg-rose-500' },
              ].map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">{c.name}</span>
                    <span className="text-xs text-gray-400">{c.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${c.value}%` }}
                      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                      className={cn('h-full rounded-full', c.color)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const RevenueContent = () => {
  const maxRev = Math.max(...monthlyRevenue.map(r => r.revenue))
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Revenue', value: 'Rs 45,28,000', change: '+18%' },
          { label: 'This Month', value: 'Rs 2,89,000', change: '+12%' },
          { label: 'Commission Paid', value: 'Rs 2,26,400', change: '5% rate' },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="mt-1 text-2xl font-bold font-heading text-primary">{s.value}</p>
              <span className="text-xs font-medium text-emerald-600">{s.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Monthly Breakdown</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyRevenue.map((m) => (
                <div key={m.month} className="flex items-center gap-3">
                  <span className="w-10 text-xs font-medium text-gray-500">{m.month}</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(m.revenue / maxRev) * 100}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
                    />
                  </div>
                  <span className="w-24 text-right text-xs font-medium text-gray-700">Rs {m.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Commission Summary</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Total Sales', amount: 4528000 },
                { label: 'Commission (5%)', amount: 226400, highlight: true },
                { label: 'Payout Received', amount: 4301600 },
                { label: 'Pending Payout', amount: 52400 },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{s.label}</span>
                  <span className={cn('text-sm font-semibold', s.highlight ? 'text-amber-600' : 'text-primary')}>Rs {s.amount.toLocaleString()}</span>
                </div>
              ))}
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-primary">Net Revenue</span>
                <span className="text-sm font-bold text-primary">Rs 43,01,600</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const ReviewsContent = () => (
  <div className="space-y-6">
    <div className="flex items-center gap-4">
      <span className="heading-h2 text-primary">4.6</span>
      <div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn('h-4 w-4', i < 4 ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200')} />
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-0.5">Based on 24 reviews</p>
      </div>
    </div>
    <div className="space-y-3">
      {mockReviews.map((r) => (
        <Card key={r.id}>
          <CardContent className="p-4 md:p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">{r.user}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn('h-3 w-3', i < r.rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200')} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">on {r.product}</span>
                </div>
              </div>
              <span className="text-xs text-gray-400">{r.date}</span>
            </div>
            <p className="mt-2 text-sm text-gray-600">{r.text}</p>
            <div className="mt-3 flex gap-2">
              <Button variant="ghost" size="sm" className="text-xs text-emerald-600">Reply</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
)

const CouponsContent = () => (
  <div className="space-y-6">
    <Button variant="accent-soft" className="gap-1.5">
      <Plus className="h-4 w-4" /> Create Coupon
    </Button>
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Code</th>
                <th className="p-4 font-medium">Discount</th>
                <th className="p-4 font-medium">Min. Order</th>
                <th className="p-4 font-medium">Uses</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 pr-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockCoupons.map((c) => (
                <tr key={c.code} className="border-b border-gray-50 text-primary">
                  <td className="p-4 pl-6 font-mono font-bold">{c.code}</td>
                  <td className="p-4">{c.discount}</td>
                  <td className="p-4">Rs {c.minOrder.toLocaleString()}</td>
                  <td className="p-4">{c.uses}/{c.maxUses}</td>
                  <td className="p-4">
                    <Badge variant={c.active ? 'success' : 'outline'}>{c.active ? 'Active' : 'Inactive'}</Badge>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  </div>
)

const SettingsContent = () => (
  <div className="space-y-6 max-w-2xl">
    <Card>
      <CardHeader>
        <h3 className="font-heading text-base font-bold text-primary">Store Details</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input label="Store Name" defaultValue="Nepal Heritage Store" />
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-900">Store Description</label>
          <textarea rows={3} defaultValue="Authentic Nepali products delivered nationwide." className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 resize-none" />
        </div>
        <Input label="Contact Email" type="email" defaultValue="store@example.com" />
        <Input label="Phone" defaultValue="+977-98XXXXXXXX" />
        <Button variant="default">Save Changes</Button>
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <h3 className="font-heading text-base font-bold text-primary">Shipping Settings</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input label="Free Shipping Threshold" defaultValue="Rs 5,000" />
        <Input label="Standard Shipping Fee" defaultValue="Rs 200" />
        <Button variant="default">Save Changes</Button>
      </CardContent>
    </Card>
  </div>
)

const tabContent: Record<TabId, React.ReactNode> = {
  dashboard: <DashboardContent />,
  products: <ProductsContent />,
  orders: <OrdersContent />,
  customers: <CustomersContent />,
  analytics: <AnalyticsContent />,
  revenue: <RevenueContent />,
  reviews: <ReviewsContent />,
  coupons: <CouponsContent />,
  settings: <SettingsContent />,
}

const fadeSlide = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

export default function BrandDashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')

  return (
    <PageTransition>
      <div className="flex min-h-[calc(100vh-10rem)]">
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white lg:block">
          <div className="p-4">
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-amber-50 to-white p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-black font-bold font-heading">N</div>
              <div>
                <p className="text-sm font-bold text-primary">NepaHub Store</p>
                <Badge variant="success" className="text-[10px] mt-0.5">Active</Badge>
              </div>
            </div>
          </div>
          <nav className="px-3 pb-4">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  variant="ghost"
                  className={cn(
                    'w-full justify-start gap-3 px-3 py-2.5 text-sm font-medium h-auto mb-0.5',
                    activeTab === tab.id
                      ? 'bg-amber-50 text-amber-700 hover:bg-amber-50'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {tab.label}
                </Button>
              )
            })}
          </nav>
        </aside>

        <div className="lg:hidden sticky top-0 z-20 border-b border-gray-200 bg-white overflow-x-auto">
          <div className="flex gap-1 p-2 flex-nowrap">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'shrink-0 gap-1.5 px-3 py-2 text-xs',
                    activeTab === tab.id ? 'bg-amber-50 text-amber-700 hover:bg-amber-50' : 'text-gray-500 hover:bg-gray-50'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </Button>
              )
            })}
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="p-4 md:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} variants={fadeSlide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.2 }}>
                {tabContent[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
