import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Check, AlertTriangle, RotateCcw, ArrowLeft, ChevronRight, Ruler, Shield, X, Image as ImageIcon, MessageSquare } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { ReturnReason, ReturnRequest } from '@/types'

const RETURN_REASONS: { value: ReturnReason; label: string; icon: any; description: string }[] = [
  { value: 'wrong-size', label: 'Wrong Size', icon: Ruler, description: "The size doesn't fit as expected" },
  { value: 'damaged', label: 'Damaged Product', icon: Shield, description: 'Product arrived damaged or defective' },
  { value: 'wrong-item', label: 'Wrong Item Received', icon: X, description: 'Received a different item than ordered' },
  { value: 'quality-issue', label: 'Quality Issue', icon: AlertTriangle, description: 'Product quality is not satisfactory' },
]

const STEPS = [
  { number: 1, label: 'Select Items' },
  { number: 2, label: 'Reason' },
  { number: 3, label: 'Details' },
  { number: 4, label: 'Preview' },
]

const TIMELINE_PREVIEW = [
  { status: 'Requested', icon: RotateCcw, color: 'text-amber-500' },
  { status: 'Brand Review', icon: MessageSquare, color: 'text-blue-500' },
  { status: 'Approved', icon: Check, color: 'text-emerald-500' },
  { status: 'Pickup Scheduled', icon: Package, color: 'text-purple-500' },
  { status: 'Refund Completed', icon: Check, color: 'text-emerald-500' },
]

export default function ReturnRequestPage() {
  const { orderId, productId } = useParams<{ orderId?: string; productId?: string }>()
  const { orders, addReturnRequest } = useStore()

  const [step, setStep] = useState(1)
  const [selectedItems, setSelectedItems] = useState<string[]>(productId ? [productId] : [])
  const [selectedReason, setSelectedReason] = useState<ReturnReason | null>(null)
  const [description, setDescription] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)

  const order = orders.find((o) => o.id === orderId)
  const items = order?.items ?? []

  const handleToggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const handleImageUpload = () => {
    const placeholder = `https://placehold.co/200x200/F59E0B/FFFFFF?text=Upload+${images.length + 1}`
    setImages((prev) => [...prev, placeholder])
  }

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = () => {
    const returnRequest: ReturnRequest = {
      id: `RET-${Date.now()}`,
      orderId: orderId ?? '',
      productId: selectedItems[0],
      reason: selectedReason ?? 'wrong-size',
      status: 'requested',
      details: description,
      date: new Date().toISOString().split('T')[0],
      timeline: [
        { status: 'requested', date: new Date().toISOString(), description: 'Return request submitted' },
      ],
    }
    addReturnRequest(returnRequest)
    setSubmitted(true)
  }

  const canProceed = () => {
    if (step === 1) return selectedItems.length > 0
    if (step === 2) return selectedReason !== null
    if (step === 3) return description.trim().length > 0
    return true
  }

  if (submitted) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100"
            >
              <Check className="h-10 w-10 text-emerald-600" />
            </motion.div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Return Request Submitted!</h1>
            <p className="mt-2 text-gray-500">
              Your return request #{`RET-${Date.now()}`} has been submitted successfully.
              The brand will review it within 2-3 business days.
            </p>
            <div className="mt-8 space-y-3">
              {TIMELINE_PREVIEW.map((item, idx) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.status}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="relative flex flex-col items-center">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${idx === 0 ? 'border-amber-500 bg-amber-50' : 'border-gray-200 bg-gray-50'}`}>
                        <Icon className={`h-4 w-4 ${idx === 0 ? item.color : 'text-gray-400'}`} />
                      </div>
                      {idx < TIMELINE_PREVIEW.length - 1 && (
                        <div className="mt-0.5 h-6 w-0.5 bg-gray-200" />
                      )}
                    </div>
                    <div className={`text-sm font-medium ${idx === 0 ? 'text-[#0F172A]' : 'text-gray-400'}`}>
                      {item.status}
                    </div>
                    {idx === 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                      >
                        <Badge variant="warning" className="text-[10px]">Current</Badge>
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Link to="/orders">
                <Button variant="outline">View Orders</Button>
              </Link>
              <Link to="/">
                <Button variant="accent">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/orders" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#0F172A] transition-colors mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Link>
          <h1 className="heading-h3 text-[#0F172A] lg:heading-h2">Return Request</h1>
          <p className="text-gray-500 mt-1">Submit a return or exchange request for your order</p>
        </div>

        <div className="mb-8 overflow-x-auto">
          <div className="flex items-center justify-between min-w-0">
            {STEPS.map((s, idx) => (
              <div key={s.number} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all ${
                      step === s.number
                        ? 'bg-[#F59E0B] text-black'
                        : step > s.number
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {step > s.number ? <Check className="h-4 w-4" /> : s.number}
                  </div>
                  <span
                    className={`text-sm font-medium hidden sm:block ${
                      step >= s.number ? 'text-[#0F172A]' : 'text-gray-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`mx-3 h-0.5 w-12 sm:w-20 transition-colors ${
                    step > s.number ? 'bg-emerald-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Select Items to Return</h2>
                  {items.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                      <p className="text-gray-500">No items found in this order</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {items.map((item) => (
                        <label
                          key={item.productId}
                          className={`flex items-center gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${
                            selectedItems.includes(item.productId)
                              ? 'border-[#F59E0B] bg-amber-50/50'
                              : 'border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.productId)}
                            onChange={() => handleToggleItem(item.productId)}
                            className="h-5 w-5 rounded border-gray-300 text-[#F59E0B] focus:ring-[#F59E0B]"
                          />
                          <div className="h-16 w-16 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                            <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#0F172A] truncate">{item.product.name}</p>
                            <p className="text-xs text-gray-500 mt-0.5">Size: {item.size} | Color: {item.color}</p>
                            <p className="text-sm font-bold text-[#0F172A] mt-1">NPR {item.product.price.toLocaleString()}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
              <div className="mt-6 flex justify-end">
                <Button
                  onClick={() => setStep(2)}
                  disabled={!canProceed()}
                  variant="accent"
                >
                  Continue
                  <ChevronRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Select Return Reason</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {RETURN_REASONS.map((reason) => {
                      const Icon = reason.icon
                      const isSelected = selectedReason === reason.value
                      return (
                        <button
                          key={reason.value}
                          onClick={() => setSelectedReason(reason.value)}
                          className={`flex items-start gap-4 rounded-xl border-2 p-4 text-left transition-all ${
                            isSelected
                              ? 'border-[#F59E0B] bg-amber-50/50'
                              : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isSelected ? 'bg-[#F59E0B] text-black' : 'bg-gray-100 text-gray-500'
                          }`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#0F172A]">{reason.label}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{reason.description}</p>
                          </div>
                          {isSelected && (
                            <div className="ml-auto">
                              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B]">
                                <Check className="h-3.5 w-3.5 text-black" />
                              </div>
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
              <div className="mt-6 flex items-center justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  <ArrowLeft className="mr-1.5 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!canProceed()}
                  variant="accent"
                >
                  Continue
                  <ChevronRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Additional Details</h2>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#0F172A]">
                        Describe the issue
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Please describe the issue in detail. Include any relevant information that might help the brand process your return..."
                        rows={5}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent resize-none"
                      />
                      <p className="text-xs text-gray-400">{description.length} characters</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Upload Images (Optional)</h3>
                    <div className="flex flex-wrap gap-3">
                      {images.map((img, idx) => (
                        <div key={idx} className="relative h-20 w-20 rounded-xl overflow-hidden border border-gray-200 group">
                          <img src={img} alt={`Upload ${idx + 1}`} className="h-full w-full object-cover" />
                          <button
                            onClick={() => handleRemoveImage(idx)}
                            className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3 w-3 text-white" />
                          </button>
                        </div>
                      ))}
                      {images.length < 4 && (
                        <button
                          onClick={handleImageUpload}
                          className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 hover:border-[#F59E0B] hover:bg-amber-50/30 transition-all"
                        >
                          <ImageIcon className="h-6 w-6 text-gray-400" />
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Upload up to 4 images (placeholder mode)</p>
                  </div>
                </CardContent>
              </Card>
              <div className="mt-6 flex items-center justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>
                  <ArrowLeft className="mr-1.5 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  disabled={!canProceed()}
                  variant="accent"
                >
                  Preview
                  <ChevronRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <Card>
                <CardContent className="p-6 space-y-5">
                  <h2 className="text-lg font-semibold text-[#0F172A]">Review Your Return</h2>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">Items</p>
                    <div className="space-y-2">
                      {items
                        .filter((item) => selectedItems.includes(item.productId))
                        .map((item) => (
                          <div key={item.productId} className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                            <div className="h-12 w-12 rounded-lg overflow-hidden shrink-0">
                              <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[#0F172A] truncate">{item.product.name}</p>
                              <p className="text-xs text-gray-500">{item.size} / {item.color}</p>
                            </div>
                            <p className="text-sm font-bold text-[#0F172A]">NPR {item.product.price.toLocaleString()}</p>
                          </div>
                        ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">Return Reason</p>
                    <div className="flex items-center gap-3 rounded-lg bg-amber-50 p-3">
                      {selectedReason && (() => {
                        const reason = RETURN_REASONS.find((r) => r.value === selectedReason)
                        if (!reason) return null
                        const Icon = reason.icon
                        return (
                          <>
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F59E0B]">
                              <Icon className="h-5 w-5 text-black" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#0F172A]">{reason.label}</p>
                              <p className="text-xs text-gray-500">{reason.description}</p>
                            </div>
                          </>
                        )
                      })()}
                    </div>
                  </div>

                  {description && (
                    <>
                      <Separator />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">Description</p>
                        <div className="rounded-lg bg-gray-50 p-3">
                          <p className="text-sm text-[#0F172A]">{description}</p>
                        </div>
                      </div>
                    </>
                  )}

                  {images.length > 0 && (
                    <>
                      <Separator />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">Images ({images.length})</p>
                        <div className="flex gap-2">
                          {images.map((img, idx) => (
                            <div key={idx} className="h-16 w-16 rounded-lg overflow-hidden border border-gray-200">
                              <img src={img} alt={`Upload ${idx + 1}`} className="h-full w-full object-cover" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <Separator />

                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-amber-800">Return Policy Reminder</p>
                        <p className="text-xs text-amber-700 mt-1">
                          Items must be unused and in original packaging. Refund will be processed within 5-7 business days after the brand receives and inspects the returned item.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="mt-6 flex items-center justify-between">
                <Button variant="outline" onClick={() => setStep(3)}>
                  <ArrowLeft className="mr-1.5 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  variant="accent"
                >
                  <RotateCcw className="mr-1.5 h-4 w-4" />
                  Submit Return Request
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
