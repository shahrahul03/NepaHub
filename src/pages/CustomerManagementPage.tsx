import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Star, MessageSquare, Search, ChevronRight, Send, Phone, Mail, Clock, ThumbsUp, Reply, MoreHorizontal, ArrowLeft, Filter, Repeat, Award, User, CheckCircle, XCircle } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type TabId = 'all' | 'repeat' | 'reviews' | 'messages'

interface Customer {
  name: string
  email: string
  phone: string
  orders: number
  spent: number
  lastOrder: string
}

interface Review {
  product: string
  customer: string
  rating: number
  text: string
  date: string
  status: 'published' | 'pending'
}

interface Message {
  id: string
  name: string
  avatar: string
  lastMessage: string
  lastTime: string
  unread: number
  online: boolean
  messages: ChatMessage[]
}

interface ChatMessage {
  text: string
  time: string
  sent: boolean
}

const customers: Customer[] = [
  { name: 'Anita Sharma', email: 'anita.sharma@email.com', phone: '+977-9841234567', orders: 12, spent: 89500, lastOrder: '2026-06-21' },
  { name: 'Ramesh KC', email: 'ramesh.kc@email.com', phone: '+977-9852345678', orders: 5, spent: 34200, lastOrder: '2026-06-20' },
  { name: 'Sita Rai', email: 'sita.rai@email.com', phone: '+977-9863456789', orders: 8, spent: 67100, lastOrder: '2026-06-19' },
  { name: 'Binod Thapa', email: 'binod.thapa@email.com', phone: '+977-9844567890', orders: 3, spent: 22300, lastOrder: '2026-06-18' },
  { name: 'Maya Gurung', email: 'maya.gurung@email.com', phone: '+977-9855678901', orders: 15, spent: 128500, lastOrder: '2026-06-17' },
  { name: 'Prakash Adhikari', email: 'prakash.a@email.com', phone: '+977-9866789012', orders: 2, spent: 15800, lastOrder: '2026-06-16' },
  { name: 'Sunita Dhakal', email: 'sunita.dhakal@email.com', phone: '+977-9847890123', orders: 7, spent: 51400, lastOrder: '2026-06-15' },
  { name: 'Rajesh Hamal', email: 'rajesh.hamal@email.com', phone: '+977-9858901234', orders: 4, spent: 28900, lastOrder: '2026-06-14' },
  { name: 'Deepa Maharjan', email: 'deepa.m@email.com', phone: '+977-9869012345', orders: 10, spent: 76500, lastOrder: '2026-06-13' },
  { name: 'Krishna Rai', email: 'krishna.rai@email.com', phone: '+977-9840123456', orders: 1, spent: 4500, lastOrder: '2026-06-12' },
  { name: 'Pema Sherpa', email: 'pema.sherpa@email.com', phone: '+977-9851234567', orders: 6, spent: 41200, lastOrder: '2026-06-11' },
  { name: 'Gita Poudel', email: 'gita.poudel@email.com', phone: '+977-9862345678', orders: 9, spent: 63200, lastOrder: '2026-06-10' },
]

const reviewsData: Review[] = [
  { product: 'Hiking Boots Pro', customer: 'Prakash Adhikari', rating: 5, text: 'Amazing quality! Very comfortable for long treks. Highly recommend for serious hikers.', date: '2026-06-20', status: 'published' },
  { product: 'Wool Pashmina Shawl', customer: 'Sunita Dhakal', rating: 4, text: 'Beautiful shawl, so soft and warm. The colors are vibrant. Slight pilling after first wash though.', date: '2026-06-18', status: 'published' },
  { product: 'Leather Sandals', customer: 'Deepa Maharjan', rating: 4, text: 'Great quality leather. Runs a bit small, size up if unsure.', date: '2026-06-15', status: 'pending' },
  { product: 'Cotton Tote Bag', customer: 'Rajesh Hamal', rating: 5, text: 'Perfect for daily use. Sturdy stitching and looks stylish.', date: '2026-06-14', status: 'published' },
  { product: 'Dhaka Kurta Set', customer: 'Sita Rai', rating: 3, text: 'Nice design but the fabric is thinner than expected. Good for casual wear.', date: '2026-06-12', status: 'pending' },
  { product: 'Hemp Messenger Bag', customer: 'Maya Gurung', rating: 5, text: 'Eco-friendly and durable. Gets compliments everywhere!', date: '2026-06-10', status: 'published' },
  { product: 'Cashmere Beanie', customer: 'Pema Sherpa', rating: 4, text: 'Very warm and cozy. The fit is perfect. Worth the price.', date: '2026-06-08', status: 'pending' },
  { product: 'Bamboo Sunglasses', customer: 'Gita Poudel', rating: 5, text: 'Lightweight and stylish. Polarized lenses work great.', date: '2026-06-06', status: 'published' },
]

const mockMessages: Message[] = [
  {
    id: '1', name: 'Anita Sharma', avatar: 'AS', lastMessage: 'Thank you! The boots fit perfectly.', lastTime: '2m ago', unread: 2, online: true,
    messages: [
      { text: 'Hi, I received the Hiking Boots Pro today!', time: '10:30 AM', sent: false },
      { text: 'That\'s great to hear! How do they fit?', time: '10:32 AM', sent: true },
      { text: 'Perfect size! Love the quality.', time: '10:35 AM', sent: false },
      { text: 'Thank you! The boots fit perfectly.', time: '10:36 AM', sent: false },
    ],
  },
  {
    id: '2', name: 'Ramesh KC', avatar: 'RK', lastMessage: 'Can I exchange for a larger size?', lastTime: '1h ago', unread: 0, online: false,
    messages: [
      { text: 'The sandals are a bit tight.', time: '9:00 AM', sent: false },
      { text: 'Can I exchange for a larger size?', time: '9:01 AM', sent: false },
    ],
  },
  {
    id: '3', name: 'Sita Rai', avatar: 'SR', lastMessage: 'When will you restock the Dhaka Kurta?', lastTime: '3h ago', unread: 1, online: true,
    messages: [
      { text: 'I love the kurta set! Want to buy more.', time: 'Yesterday', sent: false },
      { text: 'When will you restock the Dhaka Kurta?', time: 'Yesterday', sent: false },
    ],
  },
  {
    id: '4', name: 'Binod Thapa', avatar: 'BT', lastMessage: 'Order #ORD-0039 status update?', lastTime: '5h ago', unread: 0, online: false,
    messages: [
      { text: 'Order #ORD-0039 status update?', time: 'Yesterday', sent: false },
      { text: 'It has been shipped, will arrive in 2 days.', time: 'Yesterday', sent: true },
      { text: 'Thanks for the update!', time: 'Yesterday', sent: false },
    ],
  },
  {
    id: '5', name: 'Maya Gurung', avatar: 'MG', lastMessage: 'Return process was smooth, thanks!', lastTime: '1d ago', unread: 0, online: false,
    messages: [
      { text: 'I need to return the bag.', time: '2 days ago', sent: false },
      { text: 'Sure, I\'ll send you the return label.', time: '2 days ago', sent: true },
      { text: 'Return process was smooth, thanks!', time: '1 day ago', sent: false },
    ],
  },
]

const tabs = [
  { id: 'all' as TabId, label: 'All Customers', icon: Users },
  { id: 'repeat' as TabId, label: 'Repeat Customers', icon: Repeat },
  { id: 'reviews' as TabId, label: 'Reviews', icon: Star },
  { id: 'messages' as TabId, label: 'Messages', icon: MessageSquare },
]

const fadeSlide = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const sizeClass = size === 'md' ? 'h-5 w-5' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(sizeClass, star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300')}
        />
      ))}
    </div>
  )
}

function CustomerTable({ data, showBadge }: { data: Customer[]; showBadge?: (c: Customer) => boolean }) {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<'name' | 'orders' | 'spent'>('name')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const handleSort = (key: typeof sort) => {
    if (sort === key) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    else { setSort(key); setSortDir('asc') }
  }

  const filtered = [...data]
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      let cmp = 0
      if (sort === 'name') cmp = a.name.localeCompare(b.name)
      else if (sort === 'orders') cmp = a.orders - b.orders
      else if (sort === 'spent') cmp = a.spent - b.spent
      return sortDir === 'asc' ? cmp : -cmp
    })

  const SortIcon = ({ col }: { col: typeof sort }) => {
    if (sort !== col) return <div className="inline-block h-3 w-3" />
    return <span className="text-[10px] ml-0.5">{sortDir === 'asc' ? '\u25B2' : '\u25BC'}</span>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input className="pl-9" placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <span className="text-xs text-muted">{filtered.length} customers</span>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                  <th className="p-4 pl-6 font-medium cursor-pointer select-none" onClick={() => handleSort('name')}>
                    Customer <SortIcon col="name" />
                  </th>
                  <th className="p-4 font-medium">Email</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium cursor-pointer select-none" onClick={() => handleSort('orders')}>
                    Orders <SortIcon col="orders" />
                  </th>
                  <th className="p-4 font-medium cursor-pointer select-none" onClick={() => handleSort('spent')}>
                    Total Spent <SortIcon col="spent" />
                  </th>
                  <th className="p-4 font-medium">Last Order</th>
                  <th className="p-4 pr-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.email} className="border-b border-border-light text-foreground">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                          {c.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{c.name}</span>
                            {showBadge?.(c) && (
                              <Badge variant="accent" className="text-[10px] px-1.5 py-0 leading-none">
                                <Award className="h-3 w-3 mr-0.5" />
                                Loyal
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-muted">{c.email}</td>
                    <td className="p-4 text-muted">{c.phone}</td>
                    <td className="p-4 font-semibold">{c.orders}</td>
                    <td className="p-4 font-semibold">Rs {c.spent.toLocaleString()}</td>
                    <td className="p-4 text-muted">{c.lastOrder}</td>
                    <td className="p-4 pr-6 text-right">
                      <Button variant="ghost" size="sm" className="gap-1.5 text-accent hover:text-accent-hover">
                        <User className="h-3.5 w-3.5" />
                        View Profile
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

const AllCustomersTab = () => <CustomerTable data={customers} />

const RepeatCustomersTab = () => {
  const repeat = customers.filter(c => c.orders >= 3)
  const loyalThreshold = 50000
  const showBadge = (c: Customer) => c.spent >= loyalThreshold

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-amber-50 to-amber-100/50 border-amber-200">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                <Repeat className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted">Repeat Purchase Rate</p>
                <p className="heading-h2 text-primary">42%</p>
              </div>
            </div>
            <Badge variant="success" className="text-xs">
              <Award className="h-3.5 w-3.5 mr-1" /> {repeat.length} loyal customers
            </Badge>
          </div>
        </CardContent>
      </Card>
      <CustomerTable data={repeat} showBadge={showBadge} />
    </div>
  )
}

const ReviewsTab = () => {
  const [reviews, setReviews] = useState(reviewsData)
  const [filter, setFilter] = useState<'all' | 'published' | 'pending'>('all')

  const filtered = filter === 'all' ? reviews : reviews.filter(r => r.status === filter)
  const pendingCount = reviews.filter(r => r.status === 'pending').length

  const approveReview = (idx: number) => {
    setReviews(prev => prev.map((r, i) => i === idx ? { ...r, status: 'published' as const } : r))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1">
          {(['all', 'published', 'pending'] as const).map((f) => (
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
              {f === 'all' ? 'All' : f}
              {f === 'pending' && pendingCount > 0 && (
                <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] text-white">{pendingCount}</span>
              )}
            </Button>
          ))}
        </div>
        <span className="text-xs text-muted">{filtered.length} reviews</span>
      </div>
      <div className="space-y-3">
        {filtered.map((r, idx) => (
          <Card key={`${r.product}-${r.customer}`}>
            <CardContent className="p-4 md:p-5">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-primary">{r.product}</p>
                      <p className="text-xs text-muted mt-0.5">by {r.customer} &middot; {r.date}</p>
                    </div>
                    <Badge variant={r.status === 'published' ? 'success' : 'warning'} className="shrink-0 capitalize text-[10px]">
                      {r.status === 'published' ? <CheckCircle className="h-3 w-3 mr-0.5" /> : <Clock className="h-3 w-3 mr-0.5" />}
                      {r.status}
                    </Badge>
                  </div>
                  <div className="mt-2">
                    <StarRating rating={r.rating} />
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{r.text}</p>
                  {r.status === 'pending' && (
                    <div className="mt-3 flex items-center gap-2">
                      <Button size="sm" variant="accent" className="gap-1.5" onClick={() => approveReview(idx)}>
                        <ThumbsUp className="h-3.5 w-3.5" />
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" className="gap-1.5">
                        <Reply className="h-3.5 w-3.5" />
                        Reply
                      </Button>
                    </div>
                  )}
                  {r.status === 'published' && (
                    <div className="mt-3">
                      <Button size="sm" variant="ghost" className="gap-1.5 text-muted">
                        <Reply className="h-3.5 w-3.5" />
                        Reply
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

const MessagesTab = () => {
  const [conversations, setConversations] = useState(mockMessages)
  const [activeChat, setActiveChat] = useState<string>(conversations[0].id)
  const [input, setInput] = useState('')

  const activeConversation = conversations.find(c => c.id === activeChat)!

  const handleSend = () => {
    if (!input.trim()) return
    setConversations(prev => prev.map(c => {
      if (c.id !== activeChat) return c
      return {
        ...c,
        messages: [...c.messages, { text: input, time: 'Just now', sent: true }],
        lastMessage: input,
        lastTime: 'Just now',
      }
    }))
    setInput('')
  }

  const openChat = (id: string) => {
    setActiveChat(id)
    setConversations(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c))
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex h-[600px]">
        <div className="w-72 shrink-0 border-r border-border bg-white">
          <div className="p-3 border-b border-border">
            <Input placeholder="Search conversations..." className="text-xs h-9" />
          </div>
          <div className="overflow-y-auto h-[calc(600px-53px)]">
            {conversations.map((c) => (
              <Button
                key={c.id}
                onClick={() => openChat(c.id)}
                variant="ghost"
                className={cn(
                  'flex w-full items-center gap-3 px-4 py-3 text-left h-auto rounded-none border-b border-border-light last:border-0 justify-start',
                  activeChat === c.id ? 'bg-accent-light' : 'hover:bg-gray-50'
                )}
              >
                <div className="relative shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {c.avatar}
                  </div>
                  {c.online && (
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">{c.name}</span>
                    <span className="text-[10px] text-muted shrink-0 ml-2">{c.lastTime}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-xs text-muted truncate max-w-[140px]">{c.lastMessage}</span>
                    {c.unread > 0 && (
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-white">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col bg-white">
          {activeConversation && (
            <>
              <div className="flex items-center gap-3 border-b border-border px-5 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {activeConversation.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{activeConversation.name}</p>
                  <p className="text-[11px] text-muted">{activeConversation.online ? 'Online' : 'Offline'}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {activeConversation.messages.map((msg, idx) => (
                  <div key={idx} className={cn('flex', msg.sent ? 'justify-end' : 'justify-start')}>
                    <div
                      className={cn(
                        'max-w-[70%] rounded-2xl px-4 py-2.5',
                        msg.sent
                          ? 'bg-primary text-white rounded-br-md'
                          : 'bg-gray-100 text-primary rounded-bl-md'
                      )}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <p className={cn('text-[10px] mt-1', msg.sent ? 'text-white/60' : 'text-muted')}>{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border p-4">
                <div className="flex items-center gap-2">
                  <Input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                  />
                  <Button size="icon" onClick={handleSend} variant="accent" className="shrink-0">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </Card>
  )
}

const tabContents: Record<TabId, React.ReactNode> = {
  all: <AllCustomersTab />,
  repeat: <RepeatCustomersTab />,
  reviews: <ReviewsTab />,
  messages: <MessagesTab />,
}

export default function CustomerManagementPage() {
  const [activeTab, setActiveTab] = useState<TabId>('all')

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <section className="border-b border-border bg-white">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold tracking-tight text-primary">Customer Management</h1>
                <p className="text-sm text-muted">Manage your customers, reviews, and messages</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto border-b border-border py-3">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'gap-2 text-sm',
                    activeTab === tab.id && 'bg-primary text-white shadow-sm hover:bg-primary'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </Button>
              )
            })}
          </div>

          <div className="py-6">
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
