import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Percent, Tag, Clock, CheckCircle, XCircle, Copy, ExternalLink, ChevronRight, Gift } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'

type CouponStatus = 'available' | 'used' | 'expired'

interface Coupon {
  id: string
  code: string
  description: string
  discount: string
  minPurchase: string
  expiryDate: string
  brand?: string
  brandColor?: string
  status: CouponStatus
}

const MOCK_COUPONS: Coupon[] = [
  { id: 'c1', code: 'WELCOME10', description: '10% off on your next order', discount: '10% OFF', minPurchase: 'Min. purchase Rs 1,000', expiryDate: '2026-07-15', status: 'available' },
  { id: 'c2', code: 'NEPAL15', description: '15% off on Nepali handcrafted items', discount: '15% OFF', minPurchase: 'Min. purchase Rs 500', expiryDate: '2026-07-30', brand: 'NepaHub Originals', brandColor: '#0F172A', status: 'available' },
  { id: 'c3', code: 'GOLDSTAR20', description: '20% off on premium footwear', discount: '20% OFF', minPurchase: 'Min. purchase Rs 2,000', expiryDate: '2026-08-01', brand: 'Gold Star', brandColor: '#F59E0B', status: 'available' },
  { id: 'c4', code: 'SPARSHA25', description: '25% off on pashmina and woolen items', discount: '25% OFF', minPurchase: 'Min. purchase Rs 1,500', expiryDate: '2026-07-20', brand: 'Spasha', brandColor: '#10B981', status: 'available' },
  { id: 'c5', code: 'FREESHIP', description: 'Free shipping on all orders', discount: 'FREE SHIPPING', minPurchase: 'Min. purchase Rs 800', expiryDate: '2026-07-10', status: 'available' },
  { id: 'c6', code: 'SUMMER20', description: '20% off on summer collection', discount: '20% OFF', minPurchase: 'Min. purchase Rs 1,200', expiryDate: '2026-06-25', status: 'used' },
  { id: 'c7', code: 'NEPALI50', description: 'Rs 50 off on first order', discount: 'FLAT Rs 50', minPurchase: 'Min. purchase Rs 300', expiryDate: '2026-06-01', status: 'expired' },
  { id: 'c8', code: 'PASHMINA10', description: '10% off on all pashmina products', discount: '10% OFF', minPurchase: 'Min. purchase Rs 1,000', expiryDate: '2026-05-15', status: 'expired' },
]

const TABS: { key: CouponStatus | 'all'; label: string }[] = [
  { key: 'available', label: 'Available' },
  { key: 'used', label: 'Used' },
  { key: 'expired', label: 'Expired' },
]

export default function CouponsPage() {
  const [activeTab, setActiveTab] = useState<CouponStatus | 'all'>('available')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filtered = MOCK_COUPONS.filter((c) => {
    if (activeTab === 'all') return true
    return c.status === activeTab
  })

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50">
                <Percent className="h-5 w-5 text-[#F59E0B]" />
              </div>
              <div>
                <h1 className="heading-h1 text-neutral-900">
                  My Coupons
                </h1>
                <p className="mt-0.5 text-sm text-neutral-500">
                  <span className="font-semibold text-neutral-900">{MOCK_COUPONS.filter((c) => c.status === 'available').length}</span> coupons available
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-1 bg-neutral-100 rounded-lg p-0.5 mb-6 w-fit">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === tab.key
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-700'
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-xs opacity-60">
                  ({MOCK_COUPONS.filter((c) => tab.key === 'all' ? true : c.status === tab.key).length})
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filtered.length === 0 ? (
                <div className="sm:col-span-2 lg:col-span-3">
                  <Card>
                    <CardContent className="p-12 text-center">
                      <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                        activeTab === 'available' ? 'bg-amber-50' : activeTab === 'used' ? 'bg-blue-50' : 'bg-neutral-100'
                      }`}>
                        {activeTab === 'available' ? (
                          <Tag className="h-7 w-7 text-[#F59E0B]" />
                        ) : activeTab === 'used' ? (
                          <CheckCircle className="h-7 w-7 text-blue-400" />
                        ) : (
                          <XCircle className="h-7 w-7 text-neutral-300" />
                        )}
                      </div>
                      <h3 className="heading-h3 text-neutral-900 mb-1">
                        {activeTab === 'available' ? 'No coupons available' : activeTab === 'used' ? 'No used coupons' : 'No expired coupons'}
                      </h3>
                      <p className="text-sm text-neutral-500">
                        {activeTab === 'available' ? 'Check back later for new offers and discounts.' : ''}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                filtered.map((coupon, idx) => {
                  const isAvailable = coupon.status === 'available'
                  const isCopied = copiedId === coupon.id
                  return (
                    <motion.div
                      key={coupon.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                    >
                      <Card className={`overflow-hidden h-full transition-all duration-300 ${
                        isAvailable
                          ? 'border-[#F59E0B]/30 shadow-md hover:shadow-lg hover:border-[#F59E0B]/60'
                          : 'opacity-60'
                      }`}>
                        {coupon.brand && (
                          <div
                            className="px-5 py-1.5 text-[11px] font-semibold text-white uppercase tracking-wider"
                            style={{ backgroundColor: coupon.brandColor }}
                          >
                            {coupon.brand}
                          </div>
                        )}
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <motion.p
                                initial={false}
                                className={`text-xl sm:text-2xl font-black tracking-wider ${
                                  isAvailable ? 'text-[#0F172A]' : 'text-neutral-400'
                                }`}
                              >
                                {coupon.code}
                              </motion.p>
                              <Badge
                                variant={isAvailable ? 'accent' : 'outline'}
                                className={`mt-1.5 text-[10px] font-bold ${
                                  isAvailable ? '' : 'border-neutral-300 text-neutral-400'
                                }`}
                              >
                                {coupon.discount}
                              </Badge>
                            </div>
                            {coupon.status === 'used' && (
                              <CheckCircle className="h-6 w-6 text-blue-400 shrink-0" />
                            )}
                            {coupon.status === 'expired' && (
                              <XCircle className="h-6 w-6 text-neutral-300 shrink-0" />
                            )}
                          </div>

                          <p className={`text-sm mb-3 ${isAvailable ? 'text-neutral-700' : 'text-neutral-400'}`}>
                            {coupon.description}
                          </p>

                          <div className="space-y-1 mb-4">
                            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                              <Tag className="h-3.5 w-3.5 shrink-0" />
                              {coupon.minPurchase}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                              <Clock className="h-3.5 w-3.5 shrink-0" />
                              Expires {new Date(coupon.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                          </div>

                          {isAvailable && (
                            <Button
                              onClick={() => handleCopy(coupon.id, coupon.code)}
                              variant={isCopied ? 'accent' : 'outline'}
                              size="sm"
                              className={`w-full gap-1.5 text-xs font-semibold ${
                                isCopied ? 'bg-emerald-500 text-white border-emerald-500 hover:bg-emerald-600' : ''
                              }`}
                            >
                              {isCopied ? (
                                <>
                                  <CheckCircle className="h-3.5 w-3.5" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy Code
                                </>
                              )}
                            </Button>
                          )}

                          {coupon.status === 'used' && (
                            <div className="flex items-center gap-1.5 text-xs text-blue-500 font-medium">
                              <CheckCircle className="h-3.5 w-3.5" />
                              Applied on your last order
                            </div>
                          )}

                          {coupon.status === 'expired' && (
                            <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                              <XCircle className="h-3.5 w-3.5" />
                              Coupon expired
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </PageTransition>
  )
}
