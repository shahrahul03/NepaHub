import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Shield, Package, ShoppingBag, Percent, Users,
  MessageSquare, BarChart3, Check, X, Clock, Search, ChevronDown,
  MoreHorizontal, Eye, Ban, Mail, DollarSign, Scale, AlertTriangle,
  CheckCircle, XCircle, Wallet, UserCheck, Building, FileText,
  ThumbsUp, RefreshCw, Download, Filter, ChevronRight
} from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type TabId = 'dashboard' | 'brand-approvals' | 'product-approvals' | 'order-monitoring' | 'commission' | 'user-management' | 'support-tickets' | 'analytics' | 'seller-approval' | 'dispute-resolution' | 'payout-management'

interface Tab { id: TabId; label: string; icon: React.ElementType; badge?: number }

const tabs: Tab[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'brand-approvals', label: 'Brand Approvals', icon: Shield, badge: 3 },
  { id: 'seller-approval', label: 'Seller Approval', icon: UserCheck, badge: 2 },
  { id: 'product-approvals', label: 'Product Approvals', icon: Package, badge: 7 },
  { id: 'order-monitoring', label: 'Order Monitoring', icon: ShoppingBag },
  { id: 'commission', label: 'Commission Mgmt', icon: Percent },
  { id: 'user-management', label: 'User Management', icon: Users },
  { id: 'support-tickets', label: 'Support Tickets', icon: MessageSquare, badge: 5 },
  { id: 'dispute-resolution', label: 'Dispute Resolution', icon: Scale, badge: 3 },
  { id: 'payout-management', label: 'Payout Mgmt', icon: DollarSign, badge: 4 },
  { id: 'analytics', label: 'Platform Analytics', icon: BarChart3 },
]

const pendingBrands = [
  { brand: 'Mountain Spirit', owner: 'Rajesh Hamal', category: 'Outdoor', date: '2026-06-22', status: 'pending' as const },
  { brand: 'Patan Craft', owner: 'Anita Shrestha', category: 'Accessories', date: '2026-06-21', status: 'pending' as const },
  { brand: 'Himalayan Weave', owner: 'Suman Rai', category: 'Clothing', date: '2026-06-20', status: 'pending' as const },
]

const approvedBrands = [
  { brand: 'Goldstar Shoes', owner: 'Krishna Maharjan', category: 'Footwear', date: '2026-06-15', status: 'approved' as const },
  { brand: 'Sherpa Adventure', owner: 'Pasang Sherpa', category: 'Outdoor', date: '2026-06-10', status: 'approved' as const },
  { brand: 'Sparsha', owner: 'Maya Devi', category: 'Clothing', date: '2026-06-08', status: 'approved' as const },
]

const pendingProducts = [
  { name: 'Alpine Down Jacket', brand: 'Sherpa Adventure', price: 12500, status: 'pending' as const, image: 'https://placehold.co/40x40/1E293B/FFFFFF?text=AJ' },
  { name: 'Hemp Messenger Bag', brand: 'Patan Craft', price: 3200, status: 'pending' as const, image: 'https://placehold.co/40x40/F59E0B/FFFFFF?text=MB' },
  { name: 'Bamboo Sunglasses', brand: 'Mountain Spirit', price: 1800, status: 'pending' as const, image: 'https://placehold.co/40x40/6366F1/FFFFFF?text=BS' },
  { name: 'Dhaka Kurta Set', brand: 'Himalayan Weave', price: 5500, status: 'pending' as const, image: 'https://placehold.co/40x40/10B981/FFFFFF?text=DK' },
  { name: 'Khukuri Keychain', brand: 'Patan Craft', price: 800, status: 'pending' as const, image: 'https://placehold.co/40x40/0F172A/F59E0B?text=KK' },
  { name: 'Cashmere Beanie', brand: 'Himalayan Weave', price: 2200, status: 'pending' as const, image: 'https://placehold.co/40x40/8B5CF6/FFFFFF?text=CB' },
  { name: 'Leather Hiking Belt', brand: 'Mountain Spirit', price: 2800, status: 'pending' as const, image: 'https://placehold.co/40x40/EC4899/FFFFFF?text=HB' },
]

const allOrders = [
  { id: '#ORD-0042', customer: 'Anita Sharma', items: 3, total: 12500, status: 'delivered' as const, date: '2026-06-21', brand: 'Goldstar Shoes' },
  { id: '#ORD-0041', customer: 'Ramesh KC', items: 1, total: 4500, status: 'shipped' as const, date: '2026-06-20', brand: 'Sherpa Adventure' },
  { id: '#ORD-0040', customer: 'Sita Rai', items: 2, total: 8900, status: 'processing' as const, date: '2026-06-19', brand: 'Sparsha' },
  { id: '#ORD-0039', customer: 'Binod Thapa', items: 4, total: 22300, status: 'pending' as const, date: '2026-06-18', brand: 'Goldstar Shoes' },
  { id: '#ORD-0038', customer: 'Maya Gurung', items: 1, total: 3200, status: 'cancelled' as const, date: '2026-06-17', brand: 'Patan Craft' },
  { id: '#ORD-0037', customer: 'Prakash Adhikari', items: 2, total: 7800, status: 'delivered' as const, date: '2026-06-16', brand: 'Himalayan Weave' },
  { id: '#ORD-0036', customer: 'Sunita Dhakal', items: 3, total: 15600, status: 'shipped' as const, date: '2026-06-15', brand: 'Mountain Spirit' },
]

const allUsers = [
  { name: 'Anita Sharma', email: 'anita@example.com', joined: '2026-01-15', orders: 12, status: 'active' as const },
  { name: 'Ramesh KC', email: 'ramesh@example.com', joined: '2026-02-20', orders: 5, status: 'active' as const },
  { name: 'Sita Rai', email: 'sita@example.com', joined: '2026-03-10', orders: 8, status: 'active' as const },
  { name: 'Binod Thapa', email: 'binod@example.com', joined: '2026-04-05', orders: 3, status: 'suspended' as const },
  { name: 'Maya Gurung', email: 'maya@example.com', joined: '2026-01-02', orders: 15, status: 'active' as const },
  { name: 'Prakash Adhikari', email: 'prakash@example.com', joined: '2026-05-18', orders: 2, status: 'active' as const },
]

const tickets = [
  { subject: 'Order not delivered yet', customer: 'Anita Sharma', status: 'open' as const, date: '2026-06-21', priority: 'high' as const },
  { subject: 'Wrong size received', customer: 'Binod Thapa', status: 'in-progress' as const, date: '2026-06-20', priority: 'medium' as const },
  { subject: 'Payment not refunded', customer: 'Maya Gurung', status: 'open' as const, date: '2026-06-19', priority: 'high' as const },
  { subject: 'Product quality concern', customer: 'Sita Rai', status: 'resolved' as const, date: '2026-06-17', priority: 'low' as const },
  { subject: 'Shipping address change', customer: 'Ramesh KC', status: 'open' as const, date: '2026-06-16', priority: 'medium' as const },
]

const monthlyGrowth = [
  { month: 'Jan', brands: 18, products: 110, orders: 3200, revenue: 5200000 },
  { month: 'Feb', brands: 19, products: 118, orders: 3600, revenue: 5800000 },
  { month: 'Mar', brands: 20, products: 125, orders: 4100, revenue: 6300000 },
  { month: 'Apr', brands: 21, products: 132, orders: 4400, revenue: 6900000 },
  { month: 'May', brands: 22, products: 140, orders: 4700, revenue: 7600000 },
  { month: 'Jun', brands: 24, products: 150, orders: 5000, revenue: 8500000 },
]

const statusBadge: Record<string, 'success' | 'warning' | 'default' | 'outline'> = {
  active: 'success',
  suspended: 'outline',
  approved: 'success',
  pending: 'warning',
  rejected: 'default',
  delivered: 'success',
  shipped: 'default',
  processing: 'warning',
  cancelled: 'outline',
  open: 'warning',
  'in-progress': 'default',
  resolved: 'success',
}

const statusStyles: Record<string, string> = {
  delivered: 'bg-emerald-100 text-emerald-700',
  shipped: 'bg-blue-100 text-blue-700',
  processing: 'bg-amber-100 text-amber-700',
  pending: 'bg-gray-100 text-gray-700',
  cancelled: 'bg-red-100 text-red-700',
  open: 'bg-amber-100 text-amber-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  resolved: 'bg-emerald-100 text-emerald-700',
  active: 'bg-emerald-100 text-emerald-700',
  suspended: 'bg-red-100 text-red-700',
  approved: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
}

const priorityColors: Record<string, string> = {
  high: 'text-red-500 bg-red-50',
  medium: 'text-amber-500 bg-amber-50',
  low: 'text-gray-500 bg-gray-50',
}

const pendingSellers = [
  { name: 'Rajesh Hamal', brand: 'Mountain Spirit', email: 'rajesh@mountainspirit.com', phone: '+977-9841234567', category: 'Outdoor', docs: 'Submitted', date: '2026-06-22', status: 'pending' as const },
  { name: 'Anita Shrestha', brand: 'Patan Craft', email: 'anita@patancraft.com', phone: '+977-9852345678', category: 'Accessories', docs: 'Under Review', date: '2026-06-21', status: 'pending' as const },
]

const disputes = [
  { id: 'DSP-001', order: '#ORD-0038', customer: 'Maya Gurung', seller: 'Patan Craft', issue: 'Product received in damaged condition. Customer requesting full refund.', status: 'open' as const, date: '2026-06-20' },
  { id: 'DSP-002', order: '#ORD-0035', customer: 'Binod Thapa', seller: 'Goldstar Shoes', issue: 'Wrong size delivered. Customer wants exchange but seller claims customer ordered wrong size.', status: 'open' as const, date: '2026-06-18' },
  { id: 'DSP-003', order: '#ORD-0032', customer: 'Sita Rai', seller: 'Himalayan Weave', issue: 'Item not as described. Color mismatch between listing and actual product.', status: 'open' as const, date: '2026-06-15' },
  { id: 'DSP-004', order: '#ORD-0028', customer: 'Prakash Adhikari', seller: 'Mountain Spirit', issue: 'Seller did not ship within promised timeframe. Customer wants cancellation.', status: 'resolved' as const, date: '2026-06-10' },
  { id: 'DSP-005', order: '#ORD-0025', customer: 'Sunita Dhakal', seller: 'Sherpa Adventure', issue: 'Refund not processed after return was delivered to seller 2 weeks ago.', status: 'resolved' as const, date: '2026-06-05' },
]

const pendingPayouts = [
  { seller: 'Goldstar Shoes', amount: 125000, period: 'June 1-15', requestDate: '2026-06-20', status: 'pending' as const },
  { seller: 'Sherpa Adventure', amount: 98200, period: 'June 1-15', requestDate: '2026-06-19', status: 'pending' as const },
  { seller: 'Sparsha', amount: 67500, period: 'June 1-15', requestDate: '2026-06-18', status: 'pending' as const },
  { seller: 'Himalayan Weave', amount: 150000, period: 'June 1-15', requestDate: '2026-06-17', status: 'pending' as const },
]

const completedPayouts = [
  { seller: 'Patan Craft', amount: 34000, period: 'May 16-31', processedDate: '2026-06-10', status: 'completed' as const },
  { seller: 'Goldstar Shoes', amount: 110000, period: 'May 16-31', processedDate: '2026-06-10', status: 'completed' as const },
  { seller: 'Sherpa Adventure', amount: 87500, period: 'May 16-31', processedDate: '2026-06-10', status: 'completed' as const },
]

const DashboardTab = () => {
  const current = monthlyGrowth[monthlyGrowth.length - 1]
  const maxRevenue = Math.max(...monthlyGrowth.map(m => m.revenue))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Brands', value: current.brands, icon: Shield, change: '+2 this month' },
          { label: 'Total Products', value: current.products, icon: Package, change: '+10 this month' },
          { label: 'Total Orders', value: current.orders.toLocaleString(), icon: ShoppingBag, change: '+300 this month' },
          { label: 'Revenue', value: `Rs ${(current.revenue / 100000).toFixed(1)}L`, icon: BarChart3, change: '+18% growth' },
        ].map((s) => {
          const Icon = s.icon
          return (
            <Card key={s.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 text-2xl font-bold font-heading text-primary">{s.value}</p>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-xs text-muted">{s.label}</p>
                  <span className="text-[11px] font-medium text-emerald-600">{s.change}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary to-primary-hover text-white border-0">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400">Active Sellers</p>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
                <UserCheck className="h-4 w-4 text-accent" />
              </div>
            </div>
            <p className="mt-2 heading-h2">24</p>
            <p className="text-xs text-gray-400 mt-0.5">12 pending approval</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white border-0">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-emerald-200">Platform Revenue</p>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 heading-h2">Rs 85L</p>
            <p className="text-xs text-emerald-200 mt-0.5">+18% vs last month</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-amber-200">Total Commission</p>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                <Percent className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 heading-h2">Rs 4.25L</p>
            <p className="text-xs text-amber-200 mt-0.5">6.2% avg rate</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-primary">Pending Actions</h3>
              <span className="text-xs text-muted">Requires attention</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50 p-4">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-amber-500" />
                <div>
                  <p className="text-sm font-bold text-primary">Pending Approvals</p>
                  <p className="text-xs text-muted">Brands & products awaiting review</p>
                </div>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">5</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-rose-100 bg-rose-50 p-4">
              <div className="flex items-center gap-3">
                <Scale className="h-8 w-8 text-rose-500" />
                <div>
                  <p className="text-sm font-bold text-primary">Open Disputes</p>
                  <p className="text-xs text-muted">Unresolved seller disputes</p>
                </div>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">3</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-violet-100 bg-violet-50 p-4">
              <div className="flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-violet-500" />
                <div>
                  <p className="text-sm font-bold text-primary">Pending Payouts</p>
                  <p className="text-xs text-muted">Seller payouts to process</p>
                </div>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">4</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Platform Growth</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyGrowth.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-amber-500 to-amber-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-muted">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const BrandApprovalsTab = () => {
  const [brands, setBrands] = useState<{ brand: string; owner: string; category: string; date: string; status: string }[]>([...pendingBrands, ...approvedBrands] as any)

  const updateStatus = (brandName: string, status: 'approved' | 'rejected') => {
    setBrands(prev => prev.map(b => b.brand === brandName ? { ...b, status } : b))
  }

  return (
    <div className="space-y-6">
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input className="pl-9" placeholder="Search brands..." />
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Brand Name</th>
                  <th className="p-4 font-medium">Owner</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {brands.map((b) => (
                  <tr key={b.brand} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6 font-medium">{b.brand}</td>
                    <td className="p-4">{b.owner}</td>
                    <td className="p-4 capitalize">{b.category}</td>
                    <td className="p-4">
                      <Badge variant={statusBadge[b.status]} className="capitalize">{b.status}</Badge>
                    </td>
                    <td className="p-4 text-muted">{b.date}</td>
                    <td className="p-4 pr-6 text-right">
                      {b.status === 'pending' ? (
                        <div className="flex items-center justify-end gap-1">
                          <Button onClick={() => updateStatus(b.brand, 'approved')} variant="ghost" size="icon" className="h-8 w-8 text-emerald-600 hover:bg-emerald-50">
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button onClick={() => updateStatus(b.brand, 'rejected')} variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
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
}

const SellerApprovalTab = () => {
  const [sellers, setSellers] = useState(pendingSellers)

  const approve = (name: string) => {
    setSellers(prev => prev.filter(s => s.name !== name))
  }

  const reject = (name: string) => {
    setSellers(prev => prev.filter(s => s.name !== name))
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-emerald-200">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted">Approved Sellers</p>
                <p className="text-2xl font-bold font-heading text-primary">18</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100/50 border-amber-200">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-white">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted">Pending Review</p>
                <p className="text-2xl font-bold font-heading text-primary">{sellers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-heading text-base font-bold text-primary">Seller Applications</h3>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Seller</th>
                  <th className="p-4 font-medium">Brand</th>
                  <th className="p-4 font-medium">Contact</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Documents</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map((s) => (
                  <tr key={s.name} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6 font-medium">{s.name}</td>
                    <td className="p-4">{s.brand}</td>
                    <td className="p-4">
                      <div className="text-sm">{s.email}</div>
                      <div className="text-xs text-muted">{s.phone}</div>
                    </td>
                    <td className="p-4 capitalize">{s.category}</td>
                    <td className="p-4">
                      <Badge variant={s.docs === 'Submitted' ? 'success' : 'warning'} className="text-[10px]">{s.docs}</Badge>
                    </td>
                    <td className="p-4 text-muted">{s.date}</td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button onClick={() => approve(s.name)} size="sm" variant="accent" className="h-8 gap-1 text-xs">
                          <Check className="h-3.5 w-3.5" /> Approve
                        </Button>
                        <Button onClick={() => reject(s.name)} size="sm" variant="outline" className="h-8 gap-1 text-xs text-red-500">
                          <X className="h-3.5 w-3.5" /> Reject
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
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
}

const ProductApprovalsTab = () => {
  const [products, setProducts] = useState(pendingProducts)

  const updateStatus = (productName: string, status: 'approved' | 'rejected') => {
    setProducts(prev => prev.filter(p => p.name !== productName))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input className="pl-9" placeholder="Search products..." />
        </div>
        <span className="text-sm text-muted">{products.length} pending</span>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Product</th>
                  <th className="p-4 font-medium">Brand</th>
                  <th className="p-4 font-medium">Price</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.name} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td className="p-4">{p.brand}</td>
                    <td className="p-4">Rs {p.price.toLocaleString()}</td>
                    <td className="p-4">
                      <Badge variant="warning" className="capitalize">{p.status}</Badge>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button onClick={() => updateStatus(p.name, 'approved')} variant="ghost" size="icon" className="h-8 w-8 text-emerald-600 hover:bg-emerald-50">
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button onClick={() => updateStatus(p.name, 'rejected')} variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50">
                          <X className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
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
}

const OrderMonitoringTab = () => {
  const [filter, setFilter] = useState<string>('All')

  const filtered = filter === 'All' ? allOrders : allOrders.filter(o => o.status === filter.toLowerCase())

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input className="pl-9" placeholder="Search orders..." />
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              variant="ghost"
              size="sm"
              className={cn(
                'text-xs whitespace-nowrap',
                filter === f && 'bg-primary text-white hover:bg-primary'
              )}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Order ID</th>
                  <th className="p-4 font-medium">Customer</th>
                  <th className="p-4 font-medium">Brand</th>
                  <th className="p-4 font-medium">Items</th>
                  <th className="p-4 font-medium">Total</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6 font-medium">{o.id}</td>
                    <td className="p-4">{o.customer}</td>
                    <td className="p-4 text-muted">{o.brand}</td>
                    <td className="p-4">{o.items}</td>
                    <td className="p-4">Rs {o.total.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusStyles[o.status])}>{o.status}</span>
                    </td>
                    <td className="p-4 text-muted">{o.date}</td>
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
}

const CommissionTab = () => (
  <div className="space-y-6">
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: 'Total Commission Collected', value: 'Rs 4,25,000' },
        { label: 'This Month', value: 'Rs 42,500' },
        { label: 'Avg. Commission Rate', value: '6.2%' },
      ].map((s) => (
        <Card key={s.label}>
          <CardContent className="p-5">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="mt-1 text-2xl font-bold font-heading text-primary">{s.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <Card>
      <CardHeader>
        <h3 className="font-heading text-base font-bold text-primary">Commission Tiers</h3>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Tier</th>
                <th className="p-4 font-medium">Rate</th>
                <th className="p-4 font-medium">Monthly Fee</th>
                <th className="p-4 font-medium">Brands</th>
                <th className="p-4 pr-6 font-medium text-right">Revenue Share</th>
              </tr>
            </thead>
            <tbody>
              {[
                { tier: 'Basic', rate: '5%', fee: 'Free', brands: 14, share: '35%' },
                { tier: 'Premium', rate: '8%', fee: 'Rs 1,500/mo', brands: 8, share: '52%' },
                { tier: 'Enterprise', rate: 'Custom', fee: 'Negotiable', brands: 2, share: '13%' },
              ].map((c) => (
                <tr key={c.tier} className="border-b border-border-light text-foreground">
                  <td className="p-4 pl-6 font-medium">{c.tier}</td>
                  <td className="p-4">{c.rate}</td>
                  <td className="p-4">{c.fee}</td>
                  <td className="p-4">{c.brands}</td>
                  <td className="p-4 pr-6 text-right">{c.share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <h3 className="font-heading text-base font-bold text-primary">Commission by Brand</h3>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Brand</th>
                <th className="p-4 font-medium">Tier</th>
                <th className="p-4 font-medium">Sales</th>
                <th className="p-4 pr-6 font-medium text-right">Commission</th>
              </tr>
            </thead>
            <tbody>
              {[
                { brand: 'Goldstar Shoes', tier: 'Premium', sales: 1250000, commission: 100000 },
                { brand: 'Sherpa Adventure', tier: 'Premium', sales: 980000, commission: 78400 },
                { brand: 'Sparsha', tier: 'Basic', sales: 675000, commission: 33750 },
                { brand: 'Patan Craft', tier: 'Basic', sales: 340000, commission: 17000 },
                { brand: 'Himalayan Weave', tier: 'Enterprise', sales: 1500000, commission: 75000 },
              ].map((b) => (
                <tr key={b.brand} className="border-b border-border-light text-foreground">
                  <td className="p-4 pl-6 font-medium">{b.brand}</td>
                  <td className="p-4">{b.tier}</td>
                  <td className="p-4">Rs {b.sales.toLocaleString()}</td>
                  <td className="p-4 pr-6 text-right font-medium text-amber-600">Rs {b.commission.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  </div>
)

const UserManagementTab = () => (
  <div className="space-y-6">
    <div className="relative max-w-xs">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <Input className="pl-9" placeholder="Search users..." />
    </div>
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Joined</th>
                <th className="p-4 font-medium">Orders</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 pr-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allUsers.map((u) => (
                <tr key={u.email} className="border-b border-border-light text-foreground">
                  <td className="p-4 pl-6 font-medium">{u.name}</td>
                  <td className="p-4 text-muted">{u.email}</td>
                  <td className="p-4 text-muted">{u.joined}</td>
                  <td className="p-4">{u.orders}</td>
                  <td className="p-4">
                    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusStyles[u.status])}>{u.status}</span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" title="Send email">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" title="Ban user">
                        <Ban className="h-4 w-4" />
                      </Button>
                    </div>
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

const SupportTicketsTab = () => {
  const [filter, setFilter] = useState<string>('All')

  const filtered = filter === 'All' ? tickets : tickets.filter(t => t.status === filter.toLowerCase().replace(' ', '-'))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input className="pl-9" placeholder="Search tickets..." />
        </div>
        <div className="flex gap-1">
          {['All', 'Open', 'In Progress', 'Resolved'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              variant="ghost"
              size="sm"
              className={cn(
                'text-xs whitespace-nowrap',
                filter === f && 'bg-primary text-white hover:bg-primary'
              )}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {filtered.map((t) => (
          <Card key={t.subject}>
            <CardContent className="flex items-start justify-between p-4 md:p-5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-primary">{t.subject}</h4>
                  <span className={cn('rounded px-1.5 py-0.5 text-[10px] font-medium capitalize', priorityColors[t.priority])}>{t.priority}</span>
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted">
                  <span>{t.customer}</span>
                  <span>{t.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-4">
                <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusStyles[t.status])}>{t.status}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

const AnalyticsTab = () => {
  const maxRevenue = Math.max(...monthlyGrowth.map(m => m.revenue))
  const maxOrders = Math.max(...monthlyGrowth.map(m => m.orders))
  const maxProducts = Math.max(...monthlyGrowth.map(m => m.products))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Brands', value: '24', change: '+33% YoY', icon: Shield },
          { label: 'Total Products', value: '150', change: '+36% YoY', icon: Package },
          { label: 'Avg Order Value', value: 'Rs 1,700', change: '+8%', icon: ShoppingBag },
          { label: 'Customer Retention', value: '28.5%', change: '+4.2%', icon: Users },
        ].map((s) => {
          const Icon = s.icon
          return (
            <Card key={s.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-emerald-600">{s.change}</span>
                </div>
                <p className="mt-3 text-2xl font-bold font-heading text-primary">{s.value}</p>
                <p className="text-xs text-muted mt-0.5">{s.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Revenue Growth</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyGrowth.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-emerald-500 to-emerald-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-muted">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Orders Growth</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyGrowth.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.orders / maxOrders) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-violet-500 to-indigo-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-muted">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Products Growth</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyGrowth.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.products / maxProducts) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-amber-500 to-orange-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-muted">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-heading text-base font-bold text-primary">Brand Growth</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-44">
              {monthlyGrowth.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.brands / 24) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-rose-500 to-pink-400"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-muted">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const DisputeResolutionTab = () => {
  const [disputeList, setDisputeList] = useState(disputes)
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('all')

  const filtered = filter === 'all' ? disputeList : disputeList.filter(d => d.status === filter)
  const openCount = disputeList.filter(d => d.status === 'open').length

  const resolveDispute = (id: string) => {
    setDisputeList(prev => prev.map(d => d.id === id ? { ...d, status: 'resolved' as const } : d))
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-muted">Total Disputes</p>
            <p className="mt-1 text-2xl font-bold font-heading text-primary">{disputeList.length}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-5">
            <p className="text-xs text-amber-700">Open Disputes</p>
            <p className="mt-1 text-2xl font-bold font-heading text-amber-800">{openCount}</p>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-emerald-50">
          <CardContent className="p-5">
            <p className="text-xs text-emerald-700">Resolved</p>
            <p className="mt-1 text-2xl font-bold font-heading text-emerald-800">{disputeList.filter(d => d.status === 'resolved').length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-1">
        {(['all', 'open', 'resolved'] as const).map((f) => (
          <Button
            key={f}
            onClick={() => setFilter(f)}
            variant="ghost"
            size="sm"
            className={cn(
              'text-xs capitalize',
              filter === f && 'bg-primary text-white hover:bg-primary'
            )}
          >
            {f}
            {f === 'open' && openCount > 0 && (
              <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] text-white">{openCount}</span>
            )}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Dispute ID</th>
                  <th className="p-4 font-medium">Order</th>
                  <th className="p-4 font-medium">Customer</th>
                  <th className="p-4 font-medium">Seller</th>
                  <th className="p-4 font-medium">Issue</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6 font-medium">{d.id}</td>
                    <td className="p-4">{d.order}</td>
                    <td className="p-4">{d.customer}</td>
                    <td className="p-4 text-muted">{d.seller}</td>
                    <td className="p-4 max-w-[220px]">
                      <p className="truncate text-muted" title={d.issue}>{d.issue}</p>
                    </td>
                    <td className="p-4">
                      <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusStyles[d.status])}>{d.status}</span>
                    </td>
                    <td className="p-4 text-muted">{d.date}</td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {d.status === 'open' && (
                          <Button onClick={() => resolveDispute(d.id)} size="sm" variant="accent" className="h-8 gap-1 text-xs">
                            <CheckCircle className="h-3.5 w-3.5" /> Resolve
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs">
                          <Eye className="h-3.5 w-3.5" /> View Details
                        </Button>
                      </div>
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
}

const PayoutManagementTab = () => {
  const [payouts, setPayouts] = useState(pendingPayouts)
  const [completed, setCompleted] = useState(completedPayouts)

  const processPayout = (sellerName: string) => {
    const payout = payouts.find(p => p.seller === sellerName)
    if (!payout) return
    setPayouts(prev => prev.filter(p => p.seller !== sellerName))
    setCompleted(prev => [{ ...payout, status: 'completed' as const, processedDate: '2026-06-23' }, ...prev])
  }

  const totalPending = payouts.reduce((sum, p) => sum + p.amount, 0)
  const totalCompleted = completed.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-gradient-to-br from-violet-50 to-violet-100/50 border-violet-200">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500 text-white">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-violet-700">Pending Payouts</p>
                <p className="text-2xl font-bold font-heading text-violet-900">Rs {totalPending.toLocaleString()}</p>
                <p className="text-xs text-violet-600">{payouts.length} sellers</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-emerald-200">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-emerald-700">Completed Payouts</p>
                <p className="text-2xl font-bold font-heading text-emerald-900">Rs {totalCompleted.toLocaleString()}</p>
                <p className="text-xs text-emerald-600">This period</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-blue-700">Avg Processing Time</p>
                <p className="text-2xl font-bold font-heading text-blue-900">2.4 days</p>
                <p className="text-xs text-blue-600">-0.5 days vs last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-bold text-primary">Pending Payouts</h3>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Seller</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Period</th>
                  <th className="p-4 font-medium">Request Date</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((p) => (
                  <tr key={p.seller} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6 font-medium">{p.seller}</td>
                    <td className="p-4 font-semibold text-amber-600">Rs {p.amount.toLocaleString()}</td>
                    <td className="p-4 text-muted">{p.period}</td>
                    <td className="p-4 text-muted">{p.requestDate}</td>
                    <td className="p-4">
                      <Badge variant="warning">Pending</Badge>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <Button onClick={() => processPayout(p.seller)} size="sm" variant="accent" className="h-8 gap-1 text-xs">
                        <DollarSign className="h-3.5 w-3.5" /> Process Payout
                      </Button>
                    </td>
                  </tr>
                ))}
                {payouts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-sm text-muted">All payouts processed</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="font-heading text-base font-bold text-primary">Completed Payouts</h3>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium">Seller</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Period</th>
                  <th className="p-4 font-medium">Processed Date</th>
                  <th className="p-4 pr-6 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {completed.map((p) => (
                  <tr key={`${p.seller}-${p.processedDate}`} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6 font-medium">{p.seller}</td>
                    <td className="p-4 font-semibold text-emerald-600">Rs {p.amount.toLocaleString()}</td>
                    <td className="p-4 text-muted">{p.period}</td>
                    <td className="p-4 text-muted">{p.processedDate}</td>
                    <td className="p-4 pr-6 text-right">
                      <Badge variant="success">Completed</Badge>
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
}

const tabContents: Record<TabId, React.ReactNode> = {
  dashboard: <DashboardTab />,
  'brand-approvals': <BrandApprovalsTab />,
  'seller-approval': <SellerApprovalTab />,
  'product-approvals': <ProductApprovalsTab />,
  'order-monitoring': <OrderMonitoringTab />,
  commission: <CommissionTab />,
  'user-management': <UserManagementTab />,
  'support-tickets': <SupportTicketsTab />,
  'dispute-resolution': <DisputeResolutionTab />,
  'payout-management': <PayoutManagementTab />,
  analytics: <AnalyticsTab />,
}

const fadeSlide = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')

  return (
    <PageTransition>
      <div className="flex min-h-[calc(100vh-10rem)]">
        <aside className="hidden w-64 shrink-0 border-r border-border bg-white lg:block">
          <div className="p-4">
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-primary to-primary-hover p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-black font-bold font-heading">N</div>
              <div>
                <p className="text-sm font-bold text-white">Admin Panel</p>
                <p className="text-[10px] text-gray-400">NepaHub Platform</p>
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
                    'w-full justify-start gap-3 px-3 py-2.5 text-sm font-medium h-auto mb-0.5 relative',
                    activeTab === tab.id
                      ? 'bg-amber-50 text-amber-700 hover:bg-amber-50'
                      : 'text-muted hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1 text-left">{tab.label}</span>
                  {tab.badge && (
                    <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                      {tab.badge}
                    </span>
                  )}
                </Button>
              )
            })}
          </nav>
        </aside>

        <div className="lg:hidden sticky top-0 z-20 border-b border-border bg-white overflow-x-auto">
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
                    'shrink-0 gap-1.5 px-3 py-2 text-xs relative',
                    activeTab === tab.id ? 'bg-amber-50 text-amber-700 hover:bg-amber-50' : 'text-muted hover:bg-gray-50'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                  {tab.badge && (
                    <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">
                      {tab.badge}
                    </span>
                  )}
                </Button>
              )
            })}
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="p-4 md:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} variants={fadeSlide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.2 }}>
                {tabContents[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
