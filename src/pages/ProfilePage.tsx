import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Package, Heart, MapPin, Settings, LogOut, Edit2, Trash2, Plus, Bell, Moon, Sun, ChevronRight, Clock } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { WishlistItem } from '@/types'

type Tab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'settings'

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'Order History', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const tabContentVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
}

const statusColor: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800 border-amber-200',
  confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
  shipped: 'bg-purple-100 text-purple-800 border-purple-200',
  delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelled: 'bg-red-100 text-red-800 border-red-200',
}

const mockOrders = [
  {
    id: 'ORD-2026-001',
    date: '2026-03-15',
    status: 'delivered' as const,
    total: 12500,
    items: [
      { name: 'Goldstar Classic Running Shoes', qty: 1, image: 'https://placehold.co/80x80/0F172A/FFFFFF?text=Shoe' },
      { name: 'KTM CTY Street Hoodie', qty: 1, image: 'https://placehold.co/80x80/1E40AF/FFFFFF?text=Hoodie' },
    ],
  },
  {
    id: 'ORD-2026-002',
    date: '2026-04-02',
    status: 'shipped' as const,
    total: 8500,
    items: [
      { name: 'Shikhar Trekking Boots', qty: 1, image: 'https://placehold.co/80x80/059669/FFFFFF?text=Boots' },
    ],
  },
  {
    id: 'ORD-2026-003',
    date: '2026-05-10',
    status: 'pending' as const,
    total: 3200,
    items: [
      { name: 'Goldstar Casual Sneakers White', qty: 1, image: 'https://placehold.co/80x80/F59E0B/FFFFFF?text=Sneakers' },
      { name: 'Dochaa Traditional Slippers', qty: 2, image: 'https://placehold.co/80x80/DC2626/FFFFFF?text=Slippers' },
    ],
  },
  {
    id: 'ORD-2026-004',
    date: '2026-06-05',
    status: 'confirmed' as const,
    total: 6800,
    items: [
      { name: 'Caliber Leather Formal Shoes', qty: 1, image: 'https://placehold.co/80x80/6B4423/FFFFFF?text=Formal' },
    ],
  },
]

const mockAddresses = [
  { id: 'addr-1', fullName: 'Rojina Sharma', street: '123 New Baneshwor', city: 'Kathmandu', state: 'Bagmati', zip: '44600', phone: '+977-9841234567', isDefault: true },
  { id: 'addr-2', fullName: 'Rojina Sharma', street: '456 Lakeside', city: 'Pokhara', state: 'Gandaki', zip: '33700', phone: '+977-9859876543', isDefault: false },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile')
  const { user, wishlist, toggleWishlist } = useStore()

  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [phone, setPhone] = useState('+977-9841234567')
  const [saved, setSaved] = useState(false)

  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div key="profile" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  <div className="relative shrink-0">
                    <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-amber-200">
                      <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                    </div>
                    <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md hover:bg-amber-400 transition-colors">
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-xl font-bold text-primary">{user.name}</h2>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center justify-center sm:justify-start gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Member since January 2025
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-5">
                <h3 className="heading-h3 text-primary">Personal Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Full Name" value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
                  <Input label="Email" type="email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
                  <Input label="Phone" value={phone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)} />
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleSave} variant="accent-soft">
                    {saved ? 'Saved!' : 'Save Changes'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center">
                      <LogOut className="h-5 w-5 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">Sign Out</p>
                      <p className="text-xs text-gray-500">Sign out from this account</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )

      case 'orders':
        return (
          <motion.div key="orders" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit" className="space-y-4">
            {mockOrders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-primary">{order.id}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <Badge className={`border ${statusColor[order.status]} capitalize`}>{order.status}</Badge>
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    {order.items.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="h-12 w-12 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                    ))}
                    <div className="text-xs text-gray-500 truncate min-w-0">{order.items.map((i) => `${i.name} x${i.qty}`).join(', ')}</div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-sm font-bold text-primary">NPR {order.total.toLocaleString()}</span>
                    <Button variant="outline" size="sm" className="text-xs">
                      View Details
                      <ChevronRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        )

      case 'wishlist':
        return (
          <motion.div key="wishlist" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit">
            {wishlist.length === 0 ? (
              <div className="text-center py-16">
                <div className="h-16 w-16 rounded-full bg-rose-50 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-rose-400" />
                </div>
                <p className="text-gray-500 font-medium">Your wishlist is empty</p>
                <p className="text-xs text-gray-400 mt-1">Save your favorite items here</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {wishlist.map((item: WishlistItem) => (
                  <Card key={item.product.id} className="overflow-hidden group">
                    <div className="aspect-square bg-gray-50 relative overflow-hidden">
                      <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <button
                        onClick={() => toggleWishlist(item.product)}
                        className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
                      >
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </button>
                    </div>
                    <CardContent className="p-3">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">{item.product.brandName}</p>
                      <h3 className="text-sm font-semibold text-primary truncate mt-0.5">{item.product.name}</h3>
                      <p className="text-sm font-bold text-primary mt-1">NPR {item.product.price.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </motion.div>
        )

      case 'addresses':
        return (
          <motion.div key="addresses" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit" className="space-y-4">
            {mockAddresses.map((addr) => (
              <Card key={addr.id}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold text-primary">{addr.fullName}</p>
                        {addr.isDefault && (
                          <Badge variant="outline" className="text-[10px] border-amber-200 text-amber-700 bg-amber-50">Default</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{addr.street}</p>
                      <p className="text-sm text-gray-600">{addr.city}, {addr.state} {addr.zip}</p>
                      <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button className="h-8 w-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-primary transition-colors">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button className="h-8 w-8 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button variant="default" className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Address
            </Button>
          </motion.div>
        )

      case 'settings':
        return (
          <motion.div key="settings" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit" className="space-y-4">
            <Card>
              <CardContent className="p-5">
                <h3 className="heading-h4 text-primary mb-4">Notifications</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-primary">Push Notifications</p>
                      <p className="text-xs text-gray-500">Receive order updates and offers</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotifications(!notifications)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${notifications ? 'bg-amber-500' : 'bg-gray-200'}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${notifications ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <h3 className="heading-h4 text-primary mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="h-5 w-5 text-gray-400" /> : <Sun className="h-5 w-5 text-gray-400" />}
                    <div>
                      <p className="text-sm font-medium text-primary">Dark Mode</p>
                      <p className="text-xs text-gray-500">Toggle dark theme</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${darkMode ? 'bg-amber-500' : 'bg-gray-200'}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <h3 className="heading-h4 text-primary mb-4">Account</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2">
                    <p className="text-sm text-primary">Delete Account</p>
                    <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50 text-xs">Delete</Button>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between py-2">
                    <p className="text-sm text-primary">Download My Data</p>
                    <Button variant="outline" size="sm" className="text-xs">Download</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )
    }
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="heading-h1 text-primary">My Account</h1>
          <p className="text-gray-500 mt-1">Manage your profile and preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 shrink-0">
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {renderTabContent()}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
