import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, Plus, ChevronDown, Send, ArrowLeft, Clock, CheckCircle, AlertCircle, HelpCircle, ChevronRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { SupportTicket } from '@/types'

type TabType = 'open' | 'resolved' | 'new'

const CATEGORY_OPTIONS: { value: SupportTicket['category']; label: string }[] = [
  { value: 'order', label: 'Order' },
  { value: 'product', label: 'Product' },
  { value: 'payment', label: 'Payment' },
  { value: 'return', label: 'Return' },
  { value: 'brand', label: 'Brand' },
  { value: 'other', label: 'Other' },
]

const CATEGORY_LABELS: Record<string, string> = {
  order: 'Order',
  product: 'Product',
  payment: 'Payment',
  return: 'Return',
  brand: 'Brand',
  other: 'Other',
}

function StatusBadge({ status }: { status: SupportTicket['status'] }) {
  const config: Record<string, { label: string; variant: 'warning' | 'success' | 'default' | 'outline'; icon: any }> = {
    'open': { label: 'Open', variant: 'warning', icon: AlertCircle },
    'in-progress': { label: 'In Progress', variant: 'warning', icon: Clock },
    'resolved': { label: 'Resolved', variant: 'success', icon: CheckCircle },
    'closed': { label: 'Closed', variant: 'outline', icon: CheckCircle },
  }
  const c = config[status] || { label: status, variant: 'default' as const, icon: HelpCircle }
  const Icon = c.icon
  return (
    <Badge variant={c.variant} className="flex items-center gap-1 text-[10px] capitalize">
      <Icon className="h-3 w-3" />
      {c.label}
    </Badge>
  )
}

function CategoryBadge({ category }: { category: SupportTicket['category'] }) {
  return (
    <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600 capitalize">
      {CATEGORY_LABELS[category] || category}
    </span>
  )
}

function TicketCard({ ticket, onView }: { ticket: SupportTicket; onView: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="cursor-pointer hover:shadow-md transition-shadow border border-gray-100" onClick={onView}>
        <CardContent className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <h3 className="text-sm font-semibold text-[#0F172A] truncate">{ticket.subject}</h3>
                <StatusBadge status={ticket.status} />
                <CategoryBadge category={ticket.category} />
              </div>
              <p className="text-xs text-gray-500 line-clamp-2">{ticket.message}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="flex items-center gap-1 text-[10px] text-gray-400">
                  <Clock className="h-3 w-3" />
                  {new Date(ticket.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
                {ticket.lastMessage && (
                  <span className="flex items-center gap-1 text-[10px] text-gray-400">
                    <MessageSquare className="h-3 w-3" />
                    {ticket.lastMessage}
                  </span>
                )}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-300 shrink-0 mt-1" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function TicketDetail({ ticket, onBack }: { ticket: SupportTicket; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#0F172A] transition-colors mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to tickets
      </button>
      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-bold text-[#0F172A]">{ticket.subject}</h2>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={ticket.status} />
                <CategoryBadge category={ticket.category} />
                <span className="text-[10px] text-gray-400">{new Date(ticket.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <Separator className="mb-4" />
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/10">
                <HelpCircle className="h-4 w-4 text-[#F59E0B]" />
              </div>
              <div className="flex-1 rounded-2xl bg-gray-50 px-4 py-3">
                <p className="text-xs font-medium text-[#0F172A] mb-1">You</p>
                <p className="text-sm text-gray-700">{ticket.message}</p>
              </div>
            </div>
            {ticket.lastMessage && (
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F172A]/10">
                  <MessageSquare className="h-4 w-4 text-[#0F172A]" />
                </div>
                <div className="flex-1 rounded-2xl bg-[#F59E0B]/5 border border-[#F59E0B]/10 px-4 py-3">
                  <p className="text-xs font-medium text-[#0F172A] mb-1">Support Team</p>
                  <p className="text-sm text-gray-700">{ticket.lastMessage}</p>
                </div>
              </div>
            )}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100">
            <a href="/support/new">
              <Button variant="outline" className="text-xs">
                <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
                Reply to Ticket
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function NewTicketForm({ onSuccess }: { onSuccess: () => void }) {
  const { addTicket } = useStore()
  const [subject, setSubject] = useState('')
  const [category, setCategory] = useState<SupportTicket['category']>('other')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!subject.trim() || !message.trim()) {
      setError('Subject and message are required.')
      return
    }
    const ticket: SupportTicket = {
      id: `st-${Date.now()}`,
      subject: subject.trim(),
      message: message.trim(),
      status: 'open',
      date: new Date().toISOString().split('T')[0],
      category,
      lastMessage: '',
    }
    addTicket(ticket)
    setSubmitted(true)
    setError('')
    setTimeout(() => {
      onSuccess()
    }, 2000)
  }

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}>
        <Card>
          <CardContent className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 300 }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"
            >
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            </motion.div>
            <h2 className="text-lg font-bold text-[#0F172A]">Ticket Submitted!</h2>
            <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
              Your support ticket has been created. Our team will respond within 24 hours.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <Card>
        <CardContent className="p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">New Support Ticket</h2>
            <p className="text-sm text-gray-500 mt-1">Describe your issue and we'll get back to you.</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#0F172A]">Subject</label>
            <Input
              value={subject}
              onChange={(e) => { setSubject(e.target.value); setError('') }}
              placeholder="Brief title for your issue"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#0F172A]">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setCategory(opt.value)}
                  className={`rounded-lg border-2 px-3.5 py-1.5 text-xs font-medium transition-all ${
                    category === opt.value
                      ? 'border-[#F59E0B] bg-amber-50 text-[#0F172A]'
                      : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:text-[#0F172A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#0F172A]">Message</label>
            <textarea
              value={message}
              onChange={(e) => { setMessage(e.target.value); setError('') }}
              placeholder="Describe your issue in detail..."
              rows={6}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent resize-none"
            />
          </div>

          {error && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              {error}
            </motion.p>
          )}

          <Button
            onClick={handleSubmit}
            variant="accent"
            className="w-full"
          >
            <Send className="mr-2 h-4 w-4" />
            Submit Ticket
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function SupportTicketPage() {
  const { supportTickets } = useStore()
  const [tab, setTab] = useState<TabType>('open')
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)

  const openTickets = supportTickets.filter((t) => t.status === 'open' || t.status === 'in-progress')
  const resolvedTickets = supportTickets.filter((t) => t.status === 'resolved' || t.status === 'closed')

  const handleViewTicket = (ticket: SupportTicket) => setSelectedTicket(ticket)
  const handleBackToList = () => setSelectedTicket(null)

  const tabs: { key: TabType; label: string; count: number; icon: any }[] = [
    { key: 'open', label: 'Open Tickets', count: openTickets.length, icon: AlertCircle },
    { key: 'resolved', label: 'Resolved Tickets', count: resolvedTickets.length, icon: CheckCircle },
    { key: 'new', label: 'New Ticket', count: 0, icon: Plus },
  ]

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="heading-h3 text-[#0F172A] lg:heading-h2">Support Tickets</h1>
          <p className="text-gray-500 mt-1">Manage your support requests and contact our team</p>
        </div>

        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map((t) => {
            const Icon = t.icon
            const isActive = tab === t.key
            return (
              <button
                key={t.key}
                onClick={() => { setTab(t.key); setSelectedTicket(null) }}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
                }`}
              >
                <Icon className={`h-4 w-4 ${t.key === 'new' ? 'text-[#F59E0B]' : ''}`} />
                {t.label}
                {t.count > 0 && (
                  <span className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {t.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {tab === 'new' ? (
            <NewTicketForm key="new-ticket" onSuccess={() => setTab('open')} />
          ) : selectedTicket ? (
            <TicketDetail key="ticket-detail" ticket={selectedTicket} onBack={handleBackToList} />
          ) : (
            <motion.div
              key="ticket-list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {tab === 'open' && openTickets.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-gray-500 font-medium">No open tickets</p>
                    <p className="text-xs text-gray-400 mt-1">All your issues are resolved!</p>
                    <Button
                      onClick={() => setTab('new')}
                      variant="accent"
                      className="mt-4"
                    >
                      <Plus className="mr-1.5 h-4 w-4" />
                      Create New Ticket
                    </Button>
                  </CardContent>
                </Card>
              )}
              {tab === 'resolved' && resolvedTickets.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <MessageSquare className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-gray-500 font-medium">No resolved tickets</p>
                    <p className="text-xs text-gray-400 mt-1">Your resolved and closed tickets will appear here</p>
                  </CardContent>
                </Card>
              )}
              {tab === 'open' && openTickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} onView={() => handleViewTicket(ticket)} />
              ))}
              {tab === 'resolved' && resolvedTickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} onView={() => handleViewTicket(ticket)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
