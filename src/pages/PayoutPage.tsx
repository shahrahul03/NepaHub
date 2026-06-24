import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, CreditCard, Banknote, Download, Calendar, Check, ChevronRight, Plus, Edit2, Building, ArrowUpRight, ArrowDownRight, FileText, Search, Clock, AlertCircle } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type TabId = 'history' | 'upcoming' | 'bank'

const tabs: { id: TabId; label: string }[] = [
  { id: 'history', label: 'Payout History' },
  { id: 'upcoming', label: 'Upcoming Payouts' },
  { id: 'bank', label: 'Bank Account' },
]

const mockPayouts = [
  { id: 'PAY-001', period: 'Jun 1-15, 2026', amount: 124500, status: 'completed' as const, date: '2026-06-20', txId: 'TXN8A3F2B9C' },
  { id: 'PAY-002', period: 'May 16-31, 2026', amount: 98700, status: 'completed' as const, date: '2026-06-05', txId: 'TXN7D1E4F5G' },
  { id: 'PAY-003', period: 'May 1-15, 2026', amount: 145200, status: 'completed' as const, date: '2026-05-20', txId: 'TXN6H2I3J4K' },
  { id: 'PAY-004', period: 'Apr 16-30, 2026', amount: 78900, status: 'completed' as const, date: '2026-05-05', txId: 'TXN5L7M8N9O' },
  { id: 'PAY-005', period: 'Apr 1-15, 2026', amount: 112300, status: 'completed' as const, date: '2026-04-20', txId: 'TXN4P1Q2R3S' },
  { id: 'PAY-006', period: 'Mar 16-31, 2026', amount: 67800, status: 'failed' as const, date: '2026-04-05', txId: 'TXN3T4U5V6W' },
  { id: 'PAY-007', period: 'Mar 1-15, 2026', amount: 156700, status: 'completed' as const, date: '2026-03-20', txId: 'TXN2X7Y8Z9A' },
  { id: 'PAY-008', period: 'Feb 16-28, 2026', amount: 89200, status: 'completed' as const, date: '2026-03-05', txId: 'TXN1B2C3D4E' },
]

const upcomingBreakdown = {
  grossSales: 289000,
  commissions: 23120,
  fees: 2450,
}

const nepaliBanks = [
  'Nepal Bank Limited',
  'NMB Bank Limited',
  'Global IME Bank',
  'Prabhu Bank Limited',
  'Siddhartha Bank',
  'NIC Asia Bank',
  'Everest Bank',
  'Himalayan Bank',
  'Standard Chartered Bank Nepal',
  'Machhapuchchhre Bank',
]

const statusStyles: Record<string, string> = {
  completed: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  failed: 'bg-red-100 text-red-700',
}

export default function PayoutPage() {
  const [activeTab, setActiveTab] = useState<TabId>('history')
  const [showBankForm, setShowBankForm] = useState(false)
  const [bankForm, setBankForm] = useState({
    bankName: 'Nepal Bank Limited',
    accountNumber: '',
    confirmAccount: '',
    accountHolder: 'NepaHub Store',
    branch: 'Kathmandu',
  })
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPayouts = mockPayouts.filter(p =>
    p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.period.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const netPayout = upcomingBreakdown.grossSales - upcomingBreakdown.commissions - upcomingBreakdown.fees

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-6 lg:p-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <h1 className="font-heading text-2xl font-bold text-[#0F172A]">Payouts</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your payout schedule and bank account details.</p>
        </motion.div>

        <div className="flex gap-1 rounded-xl bg-gray-100 p-1 w-fit">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setShowBankForm(false) }}
              variant="ghost"
              size="sm"
              className={cn(
                'text-sm',
                activeTab === tab.id && 'bg-white text-[#0F172A] shadow-sm hover:bg-white'
              )}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'history' && (
            <motion.div key="history" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="relative flex-1 max-w-xs">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input className="pl-9" placeholder="Search payouts..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                </div>
                <div className="flex gap-2">
                  {['All', '2026', '2025'].map((f) => (
                    <Button key={f} variant="ghost" size="sm" className={cn('text-xs', f === 'All' && 'bg-gray-100')}>{f}</Button>
                  ))}
                </div>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] text-sm">
                      <thead>
                        <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wider">
                          <th className="p-4 pl-6 font-medium">Payout ID</th>
                          <th className="p-4 font-medium">Period</th>
                          <th className="p-4 font-medium">Amount</th>
                          <th className="p-4 font-medium">Status</th>
                          <th className="p-4 font-medium">Date</th>
                          <th className="p-4 font-medium">Transaction ID</th>
                          <th className="p-4 pr-6 font-medium text-right">Report</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPayouts.map((p) => (
                          <tr key={p.id} className="border-b border-gray-50 text-[#0F172A] hover:bg-gray-50 transition-colors">
                            <td className="p-4 pl-6 font-mono text-xs font-bold">{p.id}</td>
                            <td className="p-4 text-gray-600">{p.period}</td>
                            <td className="p-4 font-semibold">Rs {p.amount.toLocaleString()}</td>
                            <td className="p-4">
                              <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize', statusStyles[p.status])}>
                                {p.status === 'completed' && <Check className="h-3 w-3 mr-1" />}
                                {p.status === 'failed' && <AlertCircle className="h-3 w-3 mr-1" />}
                                {p.status}
                              </span>
                            </td>
                            <td className="p-4 text-gray-400">{p.date}</td>
                            <td className="p-4 font-mono text-xs text-gray-400">{p.txId}</td>
                            <td className="p-4 pr-6 text-right">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-[#0F172A]">
                                <Download className="h-4 w-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === 'upcoming' && (
            <motion.div key="upcoming" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2 bg-gradient-to-br from-amber-50 to-white border-amber-200">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-amber-600">Current Pending Balance</p>
                        <motion.p
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                          className="mt-2 heading-h1 text-[#0F172A]"
                        >
                          Rs {netPayout.toLocaleString()}
                        </motion.p>
                        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          Expected payout: <span className="font-semibold text-[#0F172A]">July 5, 2026</span>
                        </div>
                      </div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                        <Wallet className="h-7 w-7" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h3 className="font-heading text-sm font-bold text-[#0F172A]">Payout Breakdown</h3>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { label: 'Gross Sales', value: upcomingBreakdown.grossSales, color: 'text-[#0F172A]' },
                      { label: 'Commissions (8%)', value: -upcomingBreakdown.commissions, color: 'text-amber-600' },
                      { label: 'Processing Fees', value: -upcomingBreakdown.fees, color: 'text-red-500' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{item.label}</span>
                        <span className={cn('text-sm font-semibold', item.color)}>
                          {item.value > 0 ? 'Rs ' : '-Rs '}{Math.abs(item.value).toLocaleString()}
                        </span>
                      </div>
                    ))}
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0F172A]">Net Payout</span>
                      <span className="text-sm font-bold text-[#0F172A]">Rs {netPayout.toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <h3 className="font-heading text-base font-bold text-[#0F172A]">Payout Timeline</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-0">
                    {[
                      { step: 'Period End', date: 'June 30, 2026', desc: 'Current payout period closes', done: false },
                      { step: 'Calculation', date: 'July 1-2, 2026', desc: 'Sales, commissions, and fees are calculated', done: false },
                      { step: 'Processing', date: 'July 3-4, 2026', desc: 'Payout is processed by the platform', done: false },
                      { step: 'Transfer', date: 'July 5, 2026', desc: 'Amount is transferred to your bank account', done: false },
                    ].map((item, i) => (
                      <div key={item.step} className="relative flex gap-4 pb-8 last:pb-0">
                        {i < 3 && <div className="absolute left-[15px] top-8 bottom-0 w-px bg-gray-200" />}
                        <div className={cn(
                          'relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold z-10',
                          item.done ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        )}>
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0 pt-1">
                          <p className="text-sm font-semibold text-[#0F172A]">{item.step}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === 'bank' && (
            <motion.div key="bank" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="space-y-6 max-w-2xl">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-base font-bold text-[#0F172A]">Current Bank Account</h3>
                    <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShowBankForm(!showBankForm)}>
                      <Edit2 className="h-3.5 w-3.5" /> Update
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { icon: Building, label: 'Bank Name', value: 'Nepal Bank Limited' },
                      { icon: CreditCard, label: 'Account Number', value: '****1234' },
                      { icon: UserIcon, label: 'Account Holder', value: 'NepaHub Store' },
                      { icon: MapPinIcon, label: 'Branch', value: 'Kathmandu' },
                    ].map((item) => {
                      const Icon = item.icon
                      return (
                        <div key={item.label} className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">{item.label}</p>
                            <p className="text-sm font-medium text-[#0F172A]">{item.value}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <AnimatePresence>
                {showBankForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <Card>
                      <CardHeader>
                        <h3 className="font-heading text-base font-bold text-[#0F172A]">Update Bank Details</h3>
                        <p className="text-xs text-gray-500">Fill in your new bank account information below.</p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-1.5">
                          <label className="text-sm font-medium text-foreground">Bank Name</label>
                          <select
                            value={bankForm.bankName}
                            onChange={e => setBankForm({ ...bankForm, bankName: e.target.value })}
                            className="flex h-10 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            {nepaliBanks.map(b => (
                              <option key={b} value={b}>{b}</option>
                            ))}
                          </select>
                        </div>
                        <Input
                          label="Account Number"
                          value={bankForm.accountNumber}
                          onChange={e => {
                            const val = e.target.value.replace(/\D/g, '')
                            setBankForm({ ...bankForm, accountNumber: val })
                          }}
                          maxLength={18}
                          placeholder="Enter account number"
                        />
                        <Input
                          label="Confirm Account Number"
                          value={bankForm.confirmAccount}
                          onChange={e => {
                            const val = e.target.value.replace(/\D/g, '')
                            setBankForm({ ...bankForm, confirmAccount: val })
                          }}
                          maxLength={18}
                          placeholder="Re-enter account number"
                          error={bankForm.confirmAccount.length > 0 && bankForm.confirmAccount !== bankForm.accountNumber}
                        />
                        {bankForm.confirmAccount.length > 0 && bankForm.confirmAccount !== bankForm.accountNumber && (
                          <p className="text-xs text-red-500 -mt-3">Account numbers do not match</p>
                        )}
                        <Input
                          label="Account Holder Name"
                          value={bankForm.accountHolder}
                          onChange={e => setBankForm({ ...bankForm, accountHolder: e.target.value })}
                          placeholder="Full name as per bank"
                        />
                        <Input
                          label="Branch"
                          value={bankForm.branch}
                          onChange={e => setBankForm({ ...bankForm, branch: e.target.value })}
                          placeholder="Branch name"
                        />
                        <div className="flex gap-3 pt-2">
                          <Button
                            variant="accent-soft"
                            disabled={bankForm.accountNumber.length < 6 || bankForm.accountNumber !== bankForm.confirmAccount}
                          >
                            <Check className="h-4 w-4 mr-1" /> Save Details
                          </Button>
                          <Button variant="outline" onClick={() => setShowBankForm(false)}>Cancel</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-5">
                  <div className="flex gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Important</p>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                        Make sure your bank account details are correct. Incorrect information may result in failed payouts.
                        Changes to your bank account may take up to 48 hours to take effect for pending payouts.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}

const UserIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
)

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
)
