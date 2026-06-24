import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, MessageCircle, Ticket, Phone, Mail, HelpCircle, ShoppingBag, Truck, RotateCcw, Store, CreditCard, User, Send, Bot, ArrowLeft, X } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { FAQItem } from '@/types'

const CATEGORIES: { key: FAQItem['category']; label: string; icon: any; color: string }[] = [
  { key: 'orders', label: 'Orders', icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
  { key: 'shipping', label: 'Shipping', icon: Truck, color: 'text-emerald-600 bg-emerald-50' },
  { key: 'returns', label: 'Returns', icon: RotateCcw, color: 'text-red-500 bg-red-50' },
  { key: 'brands', label: 'Brands', icon: Store, color: 'text-purple-600 bg-purple-50' },
  { key: 'payments', label: 'Payments', icon: CreditCard, color: 'text-amber-600 bg-amber-50' },
  { key: 'account', label: 'Account', icon: User, color: 'text-cyan-600 bg-cyan-50' },
]

const CATEGORY_LABELS: Record<string, string> = {
  orders: 'Orders',
  shipping: 'Shipping',
  returns: 'Returns',
  brands: 'Brands',
  payments: 'Payments',
  account: 'Account',
}

const CHAT_MESSAGES = [
  { id: 'm1', role: 'bot', text: 'Hi there! 👋 Welcome to NepaHub Support. How can I help you today?', time: '2:30 PM' },
  { id: 'm2', role: 'bot', text: 'You can ask me about orders, returns, shipping, or anything else!', time: '2:30 PM' },
]

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      {items.map((faq) => {
        const isOpen = openId === faq.id
        return (
          <Card key={faq.id} className="overflow-hidden border border-gray-100">
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left transition-colors hover:bg-gray-50/50"
            >
              <div className="flex items-center gap-3 min-w-0 pr-4">
                <HelpCircle className="h-5 w-5 shrink-0 text-[#F59E0B]" />
                <span className="text-sm sm:text-base font-medium text-[#0F172A]">{faq.question}</span>
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0"
              >
                <ChevronDown className="h-5 w-5 text-gray-400" />
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                    <Separator className="mb-3" />
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        )
      })}
    </div>
  )
}

function LiveChatModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState(CHAT_MESSAGES)
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = { id: `m${Date.now()}`, role: 'user', text: input.trim(), time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTimeout(() => {
      const botMsg = { id: `m${Date.now()}-bot`, role: 'bot', text: 'Thank you for your message! Our team will get back to you shortly.', time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }
      setMessages((prev) => [...prev, botMsg])
    }, 1000)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[400px] h-[85vh] sm:h-[560px] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between bg-[#0F172A] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F59E0B]/20">
                  <Bot className="h-5 w-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">NepaHub Support</p>
                  <p className="text-[11px] text-gray-400">Typically replies instantly</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="text-white/70 hover:text-white hover:bg-white/10">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.role === 'bot' && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/10">
                      <Bot className="h-4 w-4 text-[#F59E0B]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === 'user'
                        ? 'bg-[#F59E0B] text-black rounded-tr-sm'
                        : 'bg-white border border-gray-100 shadow-sm rounded-tl-sm'
                    }`}
                  >
                    <p className={msg.role === 'user' ? 'text-black' : 'text-gray-700'}>{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-black/60' : 'text-gray-400'}`}>{msg.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="border-t border-gray-100 p-4 bg-white">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
                  placeholder="Type your message..."
                  className="flex-1 h-10 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  variant="accent"
                  size="icon"
                  className="h-10 w-10"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function HelpCenterPage() {
  const { faqs } = useStore()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<FAQItem['category'] | null>(null)
  const [chatOpen, setChatOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = faqs
    if (selectedCategory) {
      result = result.filter((f) => f.category === selectedCategory)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
    }
    return result
  }, [faqs, selectedCategory, search])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    faqs.forEach((f) => { counts[f.category] = (counts[f.category] || 0) + 1 })
    return counts
  }, [faqs])

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-10 text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F59E0B]/10">
              <HelpCircle className="h-8 w-8 text-[#F59E0B]" />
            </div>
            <h1 className="heading-h1 text-[#0F172A]">How can we help you?</h1>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">Search through our FAQs or browse by category</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.3 }} className="mt-6 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setSelectedCategory(null) }}
              placeholder="Search for answers..."
              className="w-full h-12 rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent shadow-sm"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const isSelected = selectedCategory === cat.key
            const count = categoryCounts[cat.key] || 0
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(isSelected ? null : cat.key)}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                  isSelected ? 'border-[#F59E0B] bg-amber-50/50' : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${cat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-[#0F172A]">{cat.label}</span>
                <span className="text-[10px] text-gray-400 -mt-1">{count} {count === 1 ? 'article' : 'articles'}</span>
              </button>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.3 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="heading-h2 text-[#0F172A]">
              {selectedCategory
                ? `${CATEGORY_LABELS[selectedCategory] || selectedCategory} FAQs`
                : search.trim()
                  ? `Search Results (${filtered.length})`
                  : 'Frequently Asked Questions'}
            </h2>
            {(selectedCategory || search.trim()) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => { setSelectedCategory(null); setSearch('') }}
                className="text-xs text-gray-500"
              >
                Clear filters
              </Button>
            )}
          </div>
          {filtered.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Search className="mx-auto h-10 w-10 text-gray-300 mb-3" />
                <p className="text-gray-500 font-medium">No results found</p>
                <p className="text-xs text-gray-400 mt-1">Try different keywords or browse categories</p>
              </CardContent>
            </Card>
          ) : (
            <FAQAccordion items={filtered} />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.3 }}
        >
          <Card className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] border-0">
            <CardContent className="p-6 sm:p-8">
              <h2 className="heading-h2 text-white mb-2">Still need help?</h2>
              <p className="text-sm text-gray-400 mb-6 max-w-lg">Our support team is ready to assist you with any questions or concerns.</p>
              <div className="flex flex-wrap gap-3">
                <a href="/support/new">
                  <Button variant="accent">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Support
                  </Button>
                </a>
                <Button
                  onClick={() => setChatOpen(true)}
                  variant="outline-dark"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Live Chat
                </Button>
                <a href="/support/tickets">
                  <Button
                    variant="outline-dark"
                  >
                    <Ticket className="mr-2 h-4 w-4" />
                    View Tickets
                  </Button>
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-gray-500">
                <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> 01-4XXXXXX</span>
                <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> support@nepahub.com</span>
                <span className="flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> 24/7 Support</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <LiveChatModal open={chatOpen} onClose={() => setChatOpen(false)} />
    </PageTransition>
  )
}
