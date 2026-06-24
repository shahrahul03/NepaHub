import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CreditCard, Wallet, Banknote, Smartphone, Check, X, ArrowLeft, Loader, AlertCircle, Building, ShoppingBag, Landmark } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'

type PaymentMethodType = 'esewa' | 'khalti' | 'connectips' | 'debit' | 'credit' | 'cod'
type Step = 'method' | 'form' | 'processing' | 'result'

interface PaymentMethod {
  id: PaymentMethodType
  label: string
  icon: React.ReactNode
  color: string
  bgColor: string
  borderColor: string
  description: string
}

interface CardForm {
  number: string
  expiry: string
  cvv: string
  name: string
}

const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'esewa',
    label: 'eSewa',
    icon: <Smartphone className="h-6 w-6" />,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-500',
    description: 'Pay with your eSewa mobile wallet',
  },
  {
    id: 'khalti',
    label: 'Khalti',
    icon: <Smartphone className="h-6 w-6" />,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-500',
    description: 'Pay with your Khalti digital wallet',
  },
  {
    id: 'connectips',
    label: 'ConnectIPS',
    icon: <Building className="h-6 w-6" />,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-500',
    description: 'Pay directly from your bank account',
  },
  {
    id: 'debit',
    label: 'Debit Card',
    icon: <CreditCard className="h-6 w-6" />,
    color: 'text-neutral-900',
    bgColor: 'bg-neutral-100',
    borderColor: 'border-neutral-900',
    description: 'Visa, Mastercard, and local cards',
  },
  {
    id: 'credit',
    label: 'Credit Card',
    icon: <CreditCard className="h-6 w-6" />,
    color: 'text-neutral-900',
    bgColor: 'bg-neutral-100',
    borderColor: 'border-neutral-900',
    description: 'Visa, Mastercard, American Express',
  },
  {
    id: 'cod',
    label: 'Cash on Delivery',
    icon: <Banknote className="h-6 w-6" />,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-500',
    description: 'Pay cash when you receive your order',
  },
]

const BANKS = ['Nepal Bank Limited', 'NMB Bank', 'Prabhu Bank', 'Siddhartha Bank', 'Global IME Bank', 'Himalayan Bank', 'Standard Chartered', 'Everest Bank', 'Kumari Bank', 'Laxmi Bank']

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({ x: direction > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -200 : 200, opacity: 0 }),
}

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length > 2) return digits.slice(0, 2) + '/' + digits.slice(2)
  return digits
}

function detectCardBrand(number: string): string {
  const cleaned = number.replace(/\s/g, '')
  if (cleaned.startsWith('4')) return 'Visa'
  if (cleaned.startsWith('5')) return 'Mastercard'
  if (cleaned.startsWith('3')) return 'Amex'
  if (cleaned.startsWith('6')) return 'Discover'
  return ''
}

export default function PaymentPage() {
  const navigate = useNavigate()
  const { cart, getCartTotal } = useStore()

  const [step, setStep] = useState<Step>('method')
  const [direction, setDirection] = useState(1)
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType | null>(null)
  const [cardForm, setCardForm] = useState<CardForm>({ number: '', expiry: '', cvv: '', name: '' })
  const [selectedBank, setSelectedBank] = useState('')
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState<{ success: boolean; orderId?: string; message?: string } | null>(null)

  const subtotal = getCartTotal()
  const shipping = subtotal >= 5000 ? 0 : 299
  const total = subtotal + shipping

  const canProceedToForm = selectedMethod !== null

  const goToStep = (next: Step) => {
    const order = ['method', 'form', 'processing', 'result']
    const currentIdx = order.indexOf(step)
    const nextIdx = order.indexOf(next)
    setDirection(nextIdx > currentIdx ? 1 : -1)
    setStep(next)
  }

  const handleMethodSelect = (method: PaymentMethodType) => {
    setSelectedMethod(method)
    if (method === 'cod') {
      goToStep('processing')
    } else if (method === 'esewa' || method === 'khalti' || method === 'connectips') {
      setCardForm({ number: '', expiry: '', cvv: '', name: '' })
      setSelectedBank('')
    } else {
      setCardForm({ number: '', expiry: '', cvv: '', name: '' })
    }
  }

  const handleProceedToForm = () => {
    if (!selectedMethod) return
    if (selectedMethod === 'cod') return
    goToStep('form')
  }

  const handleSubmitForm = () => {
    goToStep('processing')
  }

  useEffect(() => {
    if (step !== 'processing') return
    setProcessing(true)
    const delay = 2000 + Math.random() * 1500
    const timer = setTimeout(() => {
      setProcessing(false)
      const success = Math.random() < 0.8
      if (success) {
        const orderId = `NH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
        setResult({ success: true, orderId })
      } else {
        setResult({
          success: false,
          message: 'Payment could not be processed. Please check your details or try a different payment method.',
        })
      }
      setStep('result')
    }, delay)
    return () => clearTimeout(timer)
  }, [step])

  const handleTryAgain = () => {
    setResult(null)
    setStep('method')
    setSelectedMethod(null)
  }

  const methodFormContent = selectedMethod
    ? PAYMENT_METHODS.find((m) => m.id === selectedMethod)
    : null

  const isWalletMethod = selectedMethod === 'esewa' || selectedMethod === 'khalti'
  const isCardMethod = selectedMethod === 'debit' || selectedMethod === 'credit'
  const isConnectIPS = selectedMethod === 'connectips'

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => {
              if (step === 'form') goToStep('method')
              else if (step === 'processing') navigate(-1)
              else if (step === 'result' && result?.success) navigate('/orders')
              else navigate('/checkout')
            }}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="h-4 w-4" />
            {step === 'result' && result?.success ? 'Go to Orders' : 'Back'}
          </button>

          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="min-w-0">
              <div className="mb-6">
                <h1 className="font-heading text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Payment
                </h1>
                <p className="mt-1 text-sm text-neutral-500">
                  {step === 'method' && 'Choose your preferred payment method'}
                  {step === 'form' && `Complete ${methodFormContent?.label} payment details`}
                  {step === 'processing' && 'Processing your payment...'}
                  {step === 'result' && (result?.success ? 'Payment complete!' : 'Payment failed')}
                </p>
              </div>

              <div className="mb-6 flex items-center gap-2">
                {(['method', 'form', 'processing', 'result'] as Step[]).map((s, idx) => {
                  const isActive = step === s
                  const isPast = ['method', 'form', 'processing', 'result'].indexOf(step) > idx
                  return (
                    <div key={s} className="flex items-center gap-2">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-[#F59E0B] text-white shadow-md'
                            : isPast
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-neutral-200 text-neutral-500'
                        }`}
                      >
                        {isPast ? <Check className="h-4 w-4" /> : idx + 1}
                      </div>
                      {idx < 3 && (
                        <div
                          className={`h-0.5 w-8 transition-colors ${
                            isPast || (isActive && idx === ['method', 'form', 'processing', 'result'].indexOf(step) - 1)
                              ? 'bg-[#0F172A]'
                              : 'bg-neutral-200'
                          }`}
                        />
                      )}
                    </div>
                  )
                })}
              </div>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                >
                  {step === 'method' && (
                    <div>
                      <div className="grid gap-3">
                        {PAYMENT_METHODS.map((method) => {
                          const isSelected = selectedMethod === method.id
                          return (
                            <motion.button
                              key={method.id}
                              type="button"
                              onClick={() => handleMethodSelect(method.id)}
                              whileTap={{ scale: 0.99 }}
                              className={`relative flex items-center gap-4 rounded-2xl border-2 p-5 text-left transition-all ${
                                isSelected
                                  ? `${method.borderColor} ${method.bgColor} shadow-sm`
                                  : 'border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-sm'
                              }`}
                            >
                              {isSelected && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className={`absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full ${method.bgColor} ${method.borderColor} border-2 border-white`}
                                >
                                  <Check className={`h-3.5 w-3.5 ${method.color}`} />
                                </motion.div>
                              )}
                              <div
                                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${method.bgColor} ${method.color}`}
                              >
                                {method.icon}
                              </div>
                              <div className="flex-1">
                                <p className={`text-base font-bold ${method.color}`}>
                                  {method.label}
                                </p>
                                <p className="mt-0.5 text-sm text-neutral-500">
                                  {method.description}
                                </p>
                              </div>
                              {method.id === selectedMethod && method.id !== 'cod' && (
                                <Button
                                  variant="accent"
                                  size="sm"
                                  className="shrink-0"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleProceedToForm()
                                  }}
                                >
                                  Continue
                                </Button>
                              )}
                            </motion.button>
                          )
                        })}
                      </div>

                      {selectedMethod && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6 flex justify-end"
                        >
                          <Button
                            variant="accent"
                            size="lg"
                            onClick={handleProceedToForm}
                            className="gap-2 px-8"
                          >
                            {selectedMethod === 'cod' ? 'Place Order' : 'Continue'}
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {step === 'form' && methodFormContent && (
                    <div>
                      <Card>
                        <div className={`rounded-t-xl p-6 ${methodFormContent.bgColor}`}>
                          <div className="flex items-center gap-3">
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white ${methodFormContent.color}`}>
                              {methodFormContent.icon}
                            </div>
                            <div>
                              <h2 className={`text-lg font-bold ${methodFormContent.color}`}>
                                {methodFormContent.label}
                              </h2>
                              <p className="text-sm text-neutral-600">
                                {methodFormContent.description}
                              </p>
                            </div>
                          </div>
                        </div>
                        <CardContent className="space-y-6 p-6">
                          {isWalletMethod && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="space-y-4"
                            >
                              <div className="rounded-xl border-2 border-dashed border-neutral-200 bg-neutral-50 p-8 text-center">
                                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-sm">
                                  <Smartphone className={`h-10 w-10 ${methodFormContent.color}`} />
                                </div>
                                <p className="text-sm text-neutral-600">
                                  You will be redirected to{' '}
                                  <span className={`font-semibold ${methodFormContent.color}`}>
                                    {methodFormContent.label}
                                  </span>{' '}
                                  to complete this payment securely.
                                </p>
                                <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                                  <div className="h-2 w-2 animate-bounce rounded-full bg-amber-400" style={{ animationDelay: '0ms' }} />
                                  <div className="h-2 w-2 animate-bounce rounded-full bg-amber-400" style={{ animationDelay: '150ms' }} />
                                  <div className="h-2 w-2 animate-bounce rounded-full bg-amber-400" style={{ animationDelay: '300ms' }} />
                                </div>
                              </div>
                              <div className="mx-auto max-w-[200px]">
                                <div className="aspect-square rounded-xl border-2 border-neutral-200 bg-white p-4 shadow-sm">
                                  <div className="flex h-full items-center justify-center">
                                    <div className="text-center">
                                      <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-lg bg-neutral-100">
                                        <Landmark className={`h-8 w-8 ${methodFormContent.color}`} />
                                      </div>
                                      <p className="text-[10px] text-neutral-400">
                                        Mock QR / Redirect
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {isCardMethod && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="space-y-4"
                            >
                              {cardForm.number.length >= 8 && (
                                <motion.div
                                  initial={{ opacity: 0, y: -8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="mb-2"
                                >
                                  <Badge variant="outline" className="text-xs">
                                    {detectCardBrand(cardForm.number) || 'Card'}
                                  </Badge>
                                </motion.div>
                              )}
                              <Input
                                label="Cardholder Name"
                                placeholder="John Doe"
                                value={cardForm.name}
                                onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
                              />
                              <Input
                                label="Card Number"
                                placeholder="1234 5678 9012 3456"
                                value={cardForm.number}
                                onChange={(e) =>
                                  setCardForm({ ...cardForm, number: formatCardNumber(e.target.value) })
                                }
                              />
                              <div className="grid gap-4 sm:grid-cols-2">
                                <Input
                                  label="Expiry Date"
                                  placeholder="MM/YY"
                                  value={cardForm.expiry}
                                  onChange={(e) =>
                                    setCardForm({ ...cardForm, expiry: formatExpiry(e.target.value) })
                                  }
                                />
                                <Input
                                  label="CVV"
                                  type="password"
                                  placeholder="•••"
                                  maxLength={4}
                                  value={cardForm.cvv}
                                  onChange={(e) =>
                                    setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })
                                  }
                                />
                              </div>
                            </motion.div>
                          )}

                          {isConnectIPS && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="space-y-4"
                            >
                              <div>
                                <label className="mb-1.5 block text-sm font-medium text-neutral-900">
                                  Select Your Bank
                                </label>
                                <select
                                  value={selectedBank}
                                  onChange={(e) => setSelectedBank(e.target.value)}
                                  className="flex h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                                >
                                  <option value="">Choose a bank...</option>
                                  {BANKS.map((bank) => (
                                    <option key={bank} value={bank}>
                                      {bank}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <Button
                                variant="primary"
                                disabled={!selectedBank}
                                onClick={handleSubmitForm}
                                className="w-full gap-2"
                              >
                                <Building className="h-4 w-4" />
                                Connect to your bank
                              </Button>
                            </motion.div>
                          )}
                        </CardContent>
                      </Card>

                      {!isConnectIPS && (
                        <div className="mt-6 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => goToStep('method')}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
                          >
                            <ArrowLeft className="h-4 w-4" />
                            Change Method
                          </button>
                          <Button
                            variant="accent"
                            size="lg"
                            onClick={handleSubmitForm}
                            className="gap-2 px-8"
                          >
                            {isCardMethod ? 'Pay Now' : 'Continue'}
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {step === 'processing' && (
                    <div className="flex flex-col items-center justify-center py-20">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50"
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        >
                          <Loader className="h-10 w-10 text-[#F59E0B]" />
                        </motion.div>
                      </motion.div>
                      <h3 className="text-xl font-bold text-neutral-900">Processing Payment</h3>
                      <p className="mt-2 text-sm text-neutral-500">
                        Please wait while we securely process your payment...
                      </p>
                      <div className="mt-6 flex gap-1.5">
                        <motion.div
                          className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        />
                        <motion.div
                          className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                        />
                        <motion.div
                          className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                        />
                      </div>
                    </div>
                  )}

                  {step === 'result' && result && (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      {result.success ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
                          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50"
                        >
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.4 }}
                          >
                            <Check className="h-12 w-12 text-emerald-600" />
                          </motion.div>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
                          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-rose-50"
                        >
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.4 }}
                          >
                            <X className="h-12 w-12 text-rose-600" />
                          </motion.div>
                        </motion.div>
                      )}

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                      >
                        <h2
                          className={`font-heading text-2xl font-bold sm:text-3xl ${
                            result.success ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {result.success ? 'Payment Successful!' : 'Payment Failed'}
                        </h2>

                        {result.success ? (
                          <div className="mt-6 space-y-3">
                            <div className="mx-auto max-w-sm rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                              <p className="text-sm text-emerald-800">
                                Your payment has been processed successfully.
                              </p>
                            </div>
                            {result.orderId && (
                              <div className="rounded-xl border border-neutral-200 bg-white p-4">
                                <p className="text-xs text-neutral-500">Order ID</p>
                                <p className="font-mono text-sm font-bold text-neutral-900">
                                  {result.orderId}
                                </p>
                              </div>
                            )}
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                              <Button
                                variant="accent"
                                size="lg"
                                onClick={() => navigate('/orders')}
                                className="gap-2"
                              >
                                View My Orders
                              </Button>
                              <Button
                                variant="outline"
                                size="lg"
                                onClick={() => navigate('/products')}
                                className="gap-2"
                              >
                                Continue Shopping
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-6 space-y-4">
                            <div className="mx-auto max-w-sm rounded-xl border border-rose-100 bg-rose-50/50 p-4">
                              <div className="flex items-start gap-3">
                                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                                <p className="text-left text-sm text-rose-700">
                                  {result.message}
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                              <Button
                                variant="accent"
                                size="lg"
                                onClick={handleTryAgain}
                                className="gap-2"
                              >
                                Try Again
                              </Button>
                              <Button
                                variant="outline"
                                size="lg"
                                onClick={() => navigate('/checkout')}
                                className="gap-2"
                              >
                                Back to Checkout
                              </Button>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hidden lg:block">
              <div className="lg:sticky lg:top-24">
                <Card>
                  <div className="p-6 pb-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A]">
                        <ShoppingBag className="h-5 w-5 text-white" />
                      </div>
                      <h2 className="text-lg font-bold text-neutral-900">Order Summary</h2>
                    </div>
                  </div>
                  <CardContent className="space-y-4 pt-4">
                    {cart.length === 0 ? (
                      <p className="py-4 text-center text-sm text-neutral-400">
                        No items in cart
                      </p>
                    ) : (
                      <div className="divide-y divide-neutral-100">
                        {cart.map((item) => (
                          <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex items-center gap-3 py-3">
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0F172A] text-[10px] font-bold text-white">
                                {item.quantity}
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-neutral-900">
                                {item.product.name}
                              </p>
                              <p className="text-xs text-neutral-400">
                                {item.size && `Size: ${item.size}`}
                                {item.size && item.color && ' · '}
                                {item.color && `Color: ${item.color}`}
                              </p>
                            </div>
                            <p className="shrink-0 text-sm font-semibold text-neutral-900">
                              NPR {(item.product.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <Separator />

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-neutral-600">
                        <span>Subtotal</span>
                        <span className="font-medium text-neutral-900">
                          NPR {subtotal.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-neutral-600">
                        <span>Shipping</span>
                        <span className={shipping === 0 ? 'font-medium text-emerald-600' : 'font-medium text-neutral-900'}>
                          {shipping === 0 ? 'Free' : `NPR ${shipping.toLocaleString()}`}
                        </span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-neutral-900">Total</span>
                      <span className="text-lg font-bold text-[#F59E0B]">
                        NPR {total.toLocaleString()}
                      </span>
                    </div>

                    {selectedMethod && (
                      <div className="rounded-lg bg-neutral-50 p-3">
                        <p className="text-xs text-neutral-500">Payment Method</p>
                        <p className="flex items-center gap-1.5 text-sm font-medium text-neutral-900">
                          {PAYMENT_METHODS.find((m) => m.id === selectedMethod)?.icon}
                          {PAYMENT_METHODS.find((m) => m.id === selectedMethod)?.label}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
