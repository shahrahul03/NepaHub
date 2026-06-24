import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, CreditCard, Truck, Package, MapPin, Phone, User, Building, Hash, ArrowLeft, ShoppingBag, LogIn, UserPlus, ChevronDown, ChevronUp, Share2, Download, Clock } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { Order } from '@/types'

type PaymentMethod = 'card' | 'cod' | 'esewa' | 'khalti'

interface ShippingForm {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  saveAddress: boolean
}

interface CardDetails {
  number: string
  expiry: string
  cvv: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  zip?: string
}

const STEPS = [
  { number: 1, label: 'Shipping', icon: Truck },
  { number: 2, label: 'Payment', icon: CreditCard },
  { number: 3, label: 'Review', icon: Package },
  { number: 4, label: 'Confirmed', icon: Check },
]

const INITIAL_SHIPPING: ShippingForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  saveAddress: false,
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
}

function generateOrderNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = 'NH-'
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

function getDeliveryEstimate(): string {
  const today = new Date()
  const min = new Date(today)
  min.setDate(min.getDate() + 5)
  const max = new Date(today)
  max.setDate(max.getDate() + 7)
  return min.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + ' - ' + max.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function CheckoutPage() {
  const { cart, orders, clearCart, getCartTotal, addOrder } = useStore()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [shipping, setShipping] = useState<ShippingForm>(INITIAL_SHIPPING)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [cardDetails, setCardDetails] = useState<CardDetails>({ number: '', expiry: '', cvv: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [orderNumber, setOrderNumber] = useState('')
  const [orderSummary, setOrderSummary] = useState<{ itemCount: number; subtotal: number; shipping: number; tax: number; total: number } | null>(null)
  const [guestMode, setGuestMode] = useState(false)
  const [orderNotes, setOrderNotes] = useState('')
  const [giftMessage, setGiftMessage] = useState('')
  const [showMobileSummary, setShowMobileSummary] = useState(false)

  const defaultAddress = orders.length > 0 ? orders[0].shippingAddress : null

  const subtotal = getCartTotal()
  const shippingCost = subtotal >= 5000 ? 0 : 499
  const tax = Math.round(subtotal * 0.13)
  const total = subtotal + shippingCost + tax
  const deliveryEstimate = getDeliveryEstimate()

  useEffect(() => {
    if (step === 4 && cart.length > 0 && !orderNumber) {
      const num = generateOrderNumber()
      setOrderNumber(num)

      const today = new Date()
      const est = new Date(today)
      est.setDate(est.getDate() + 7)

      const brandBreakdown = Object.values(
        cart.reduce((acc, item) => {
          if (!acc[item.brandId]) {
            acc[item.brandId] = { brandName: item.brandName, brandId: item.brandId, subtotal: 0 }
          }
          acc[item.brandId].subtotal += item.product.price * item.quantity
          return acc
        }, {} as Record<string, { brandName: string; brandId: string; subtotal: number }>)
      )

      const paymentLabel = paymentMethod === 'cod' ? 'Cash on Delivery'
        : paymentMethod === 'esewa' ? 'eSewa'
        : paymentMethod === 'khalti' ? 'Khalti'
        : 'Credit/Debit Card'

      const order: Order = {
        id: num,
        items: cart.map((item) => ({ ...item })),
        subtotal,
        shipping: shippingCost,
        discount: 0,
        total,
        status: 'confirmed',
        trackingNumber: `NP-TRK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        deliveryPartner: 'Nepal Post',
        estimatedDelivery: est.toISOString().split('T')[0],
        date: today.toISOString().split('T')[0],
        shippingAddress: {
          id: `addr-${Date.now()}`,
          fullName: shipping.fullName,
          street: shipping.address,
          city: shipping.city,
          state: shipping.state,
          zip: shipping.zip,
          phone: shipping.phone,
          isDefault: false,
        },
        paymentMethod: paymentLabel,
        timeline: [
          { status: 'confirmed', date: today.toISOString(), description: 'Order placed successfully' },
        ],
        brandBreakdown,
      }

      addOrder(order)
      setOrderSummary({ itemCount: cart.length, subtotal, shipping: shippingCost, tax, total })
      clearCart()
    }
  }, [step])

  function goToStep(next: number) {
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  function validateField(field: keyof ShippingForm, value: string): string | undefined {
    if (['fullName', 'address', 'city', 'state', 'zip'].includes(field)) {
      if (!value.trim()) return `${field === 'fullName' ? 'Full name' : field.charAt(0).toUpperCase() + field.slice(1)} is required`
    }
    if (field === 'email') {
      if (!value.trim()) return 'Email is required'
      if (!validateEmail(value)) return 'Please enter a valid email address'
    }
    if (field === 'phone') {
      if (!value.trim()) return 'Phone is required'
      if (value.replace(/\D/g, '').length < 10) return 'Phone number must be at least 10 digits'
    }
    return undefined
  }

  function handleFieldChange(field: keyof ShippingForm, value: string) {
    setShipping((prev) => ({ ...prev, [field]: value }))
    if (touched[field]) {
      const err = validateField(field, value)
      setErrors((prev) => ({ ...prev, [field]: err }))
    }
  }

  function handleFieldBlur(field: keyof ShippingForm) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const value = String(shipping[field])
    const err = validateField(field, value)
    setErrors((prev) => ({ ...prev, [field]: err }))
  }

  function validateShipping(): boolean {
    const newErrors: FormErrors = {}
    if (!shipping.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!shipping.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(shipping.email)) newErrors.email = 'Please enter a valid email address'
    if (!shipping.phone.trim()) newErrors.phone = 'Phone is required'
    else if (shipping.phone.replace(/\D/g, '').length < 10) newErrors.phone = 'Phone number must be at least 10 digits'
    if (!shipping.address.trim()) newErrors.address = 'Address is required'
    if (!shipping.city.trim()) newErrors.city = 'City is required'
    if (!shipping.state.trim()) newErrors.state = 'State is required'
    if (!shipping.zip.trim()) newErrors.zip = 'ZIP code is required'
    setErrors(newErrors)
    setTouched({ fullName: true, email: true, phone: true, address: true, city: true, state: true, zip: true })
    return Object.keys(newErrors).length === 0
  }

  function handleShippingSubmit() {
    if (validateShipping()) goToStep(2)
  }

  function fillAddressFromSaved() {
    if (defaultAddress) {
      setShipping({
        fullName: defaultAddress.fullName,
        email: shipping.email,
        phone: defaultAddress.phone,
        address: defaultAddress.street,
        city: defaultAddress.city,
        state: defaultAddress.state,
        zip: defaultAddress.zip,
        saveAddress: true,
      })
    }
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

  function handleSharePurchase() {
    const text = `I just ordered ${orderNumber} from NepaHub! 🎉 Total: NPR ${(orderSummary?.total ?? 0).toLocaleString()}`
    if (navigator.share) {
      navigator.share({ title: 'NepaHub Order', text }).catch(() => {})
    } else {
      navigator.clipboard.writeText(text).catch(() => {})
    }
  }

  const inputErrorClass = (field: keyof FormErrors) =>
    errors[field] && touched[field] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : ''

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-2">
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Cart
            </Link>
          </div>

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="heading-h2 text-foreground">Checkout</h1>
              <p className="mt-1 text-sm text-muted">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setGuestMode(true)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  guestMode ? 'bg-primary text-white shadow-sm' : 'text-muted hover:text-foreground'
                }`}
              >
                <UserPlus className="h-4 w-4" />
                Checkout as Guest
              </button>
              <button
                type="button"
                onClick={() => setGuestMode(false)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  !guestMode ? 'bg-primary text-white shadow-sm' : 'text-muted hover:text-foreground'
                }`}
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </button>
            </div>
          </div>

          <div className="mt-8">
            <nav aria-label="Checkout progress">
              <ol className="flex items-center">
                {STEPS.map((s, i) => {
                  const isCompleted = step > s.number
                  const isActive = step === s.number

                  return (
                    <li key={s.number} className="flex flex-1 items-center">
                      <div className="flex flex-col items-center gap-2">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                            isCompleted
                              ? 'border-primary bg-primary text-white'
                              : isActive
                                ? 'border-accent bg-accent text-white shadow-lg shadow-accent/20'
                                : 'border-border bg-surface text-muted-light'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-5 w-5" />
                          ) : (
                            <s.icon className="h-5 w-5" />
                          )}
                        </div>
                        <span
                          className={`text-xs font-medium max-sm:hidden ${
                            isActive
                              ? 'text-accent'
                              : isCompleted
                                ? 'text-foreground'
                                : 'text-muted-light'
                          }`}
                        >
                          {s.label}
                        </span>
                        <span
                          className={`text-[10px] font-medium sm:hidden ${
                            isActive
                              ? 'text-accent'
                              : isCompleted
                                ? 'text-foreground'
                                : 'text-muted-light'
                          }`}
                        >
                          {s.number}
                        </span>
                      </div>
                      {i < STEPS.length - 1 && (
                        <div
                          className={`mx-2 h-0.5 flex-1 transition-colors duration-300 sm:mx-4 ${
                            isCompleted ? 'bg-primary' : 'bg-border'
                          }`}
                        />
                      )}
                    </li>
                  )
                })}
              </ol>
            </nav>
          </div>

          <div className="mt-6 lg:hidden">
            <button
              type="button"
              onClick={() => setShowMobileSummary(!showMobileSummary)}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:bg-primary-light"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                Show Order Summary
              </span>
              <span className="font-bold">NPR {total.toLocaleString()}</span>
              {showMobileSummary ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            <AnimatePresence>
              {showMobileSummary && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <Card className="mt-2">
                    <CardContent className="space-y-4 pt-6">
                      {cart.map((item) => (
                        <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex items-center gap-3">
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                            <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-foreground">{item.product.name}</p>
                            <p className="text-xs text-muted">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-sm font-semibold text-foreground">NPR {(item.product.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                      <Separator />
                      <div className="space-y-1.5 text-sm">
                        <div className="flex justify-between text-muted">
                          <span>Subtotal</span>
                          <span>NPR {subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-muted">
                          <span>Shipping</span>
                          <span>{shippingCost === 0 ? <span className="font-medium text-success">Free</span> : `NPR ${shippingCost.toLocaleString()}`}</span>
                        </div>
                        <div className="flex justify-between text-muted">
                          <span>Tax (13%)</span>
                          <span>NPR {tax.toLocaleString()}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-base font-bold text-foreground">
                          <span>Total</span>
                          <span>NPR {total.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-10">
            <div className={step < 4 ? 'grid gap-8 lg:grid-cols-2' : ''}>
              <div className={'overflow-hidden' + (step < 4 ? ' order-2 lg:order-1' : '')}>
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
                {step === 1 && (
                  <div>
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light">
                            <Truck className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h2 className="heading-h4 text-foreground">Shipping Information</h2>
                            <p className="text-sm text-muted">Where should we deliver your order?</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-5">
                        {!guestMode && defaultAddress && (
                          <div className="rounded-xl border border-accent/30 bg-accent-light/30 p-4">
                            <div className="mb-2 flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-accent" />
                              <p className="text-sm font-semibold text-foreground">Saved Address</p>
                            </div>
                            <p className="text-sm text-muted">
                              {defaultAddress.fullName} &middot; {defaultAddress.street}, {defaultAddress.city}, {defaultAddress.state} {defaultAddress.zip}
                            </p>
                            <button
                              type="button"
                              onClick={fillAddressFromSaved}
                              className="mt-2 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                            >
                              Use this address
                            </button>
                          </div>
                        )}

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="relative">
                            <User className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                            <Input
                              label="Full Name"
                              placeholder="Rojina Sharma"
                              value={shipping.fullName}
                              onChange={(e) => handleFieldChange('fullName', e.target.value)}
                              onBlur={() => handleFieldBlur('fullName')}
                              className={`pl-9 ${inputErrorClass('fullName')}`}
                            />
                            {errors.fullName && touched.fullName && (
                              <p className="mt-1 text-xs text-error">{errors.fullName}</p>
                            )}
                          </div>
                          <div className="relative">
                            <Hash className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                            <Input
                              label="Email"
                              type="email"
                              placeholder="rojina@example.com"
                              value={shipping.email}
                              onChange={(e) => handleFieldChange('email', e.target.value)}
                              onBlur={() => handleFieldBlur('email')}
                              className={`pl-9 ${inputErrorClass('email')}`}
                            />
                            {errors.email && touched.email && (
                              <p className="mt-1 text-xs text-error">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="relative">
                          <Phone className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                          <Input
                            label="Phone"
                            type="tel"
                            placeholder="+977 98XXXXXXXX"
                            value={shipping.phone}
                            onChange={(e) => handleFieldChange('phone', e.target.value)}
                            onBlur={() => handleFieldBlur('phone')}
                            className={`pl-9 ${inputErrorClass('phone')}`}
                          />
                          {errors.phone && touched.phone && (
                            <p className="mt-1 text-xs text-error">{errors.phone}</p>
                          )}
                        </div>

                        <div className="relative">
                          <MapPin className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                          <Input
                            label="Address"
                            placeholder="Thamel, Kathmandu"
                            value={shipping.address}
                            onChange={(e) => handleFieldChange('address', e.target.value)}
                            onBlur={() => handleFieldBlur('address')}
                            className={`pl-9 ${inputErrorClass('address')}`}
                          />
                          {errors.address && touched.address && (
                            <p className="mt-1 text-xs text-error">{errors.address}</p>
                          )}
                        </div>

                        <div className="grid gap-5 sm:grid-cols-3">
                          <div className="relative">
                            <Building className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                            <Input
                              label="City"
                              placeholder="Kathmandu"
                              value={shipping.city}
                              onChange={(e) => handleFieldChange('city', e.target.value)}
                              onBlur={() => handleFieldBlur('city')}
                              className={`pl-9 ${inputErrorClass('city')}`}
                            />
                            {errors.city && touched.city && (
                              <p className="mt-1 text-xs text-error">{errors.city}</p>
                            )}
                          </div>
                          <div className="relative">
                            <Building className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                            <Input
                              label="State"
                              placeholder="Bagmati"
                              value={shipping.state}
                              onChange={(e) => handleFieldChange('state', e.target.value)}
                              onBlur={() => handleFieldBlur('state')}
                              className={`pl-9 ${inputErrorClass('state')}`}
                            />
                            {errors.state && touched.state && (
                              <p className="mt-1 text-xs text-error">{errors.state}</p>
                            )}
                          </div>
                          <div className="relative">
                            <Hash className="absolute left-3 top-[38px] h-4 w-4 text-muted-light" />
                            <Input
                              label="ZIP Code"
                              placeholder="44600"
                              value={shipping.zip}
                              onChange={(e) => handleFieldChange('zip', e.target.value)}
                              onBlur={() => handleFieldBlur('zip')}
                              className={`pl-9 ${inputErrorClass('zip')}`}
                            />
                            {errors.zip && touched.zip && (
                              <p className="mt-1 text-xs text-error">{errors.zip}</p>
                            )}
                          </div>
                        </div>

                        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
                          <input
                            type="checkbox"
                            checked={shipping.saveAddress}
                            onChange={(e) => setShipping({ ...shipping, saveAddress: e.target.checked })}
                            className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20"
                          />
                          Save this address for future orders
                        </label>
                      </CardContent>
                    </Card>

                    <div className="mt-6 flex justify-end">
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={handleShippingSubmit}
                        className="gap-2"
                      >
                        Continue to Payment
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light">
                            <CreditCard className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h2 className="heading-h4 text-foreground">Payment Method</h2>
                            <p className="text-sm text-muted">Choose how you'd like to pay</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-3">
                          {([
                            { value: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, and more' },
                            { value: 'esewa', label: 'eSewa', icon: CreditCard, desc: 'Pay with your eSewa wallet' },
                            { value: 'khalti', label: 'Khalti', icon: CreditCard, desc: 'Pay with your Khalti wallet' },
                            { value: 'cod', label: 'Cash on Delivery', icon: Truck, desc: 'Pay when you receive' },
                          ] as const).map((opt) => {
                            const isSelected = paymentMethod === opt.value
                            const OptIcon = opt.icon
                            return (
                              <label
                                key={opt.value}
                                className={`relative flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-all ${
                                  isSelected
                                    ? 'border-accent bg-accent-light/50 shadow-sm shadow-accent/10'
                                    : 'border-border bg-surface hover:border-muted-light hover:bg-primary-light'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="payment"
                                  value={opt.value}
                                  checked={isSelected}
                                  onChange={() => setPaymentMethod(opt.value)}
                                  className="sr-only"
                                />
                                <div
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                                    isSelected ? 'border-accent bg-accent' : 'border-muted-light bg-white'
                                  }`}
                                >
                                  {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                                </div>
                                <div
                                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all ${
                                    isSelected ? 'bg-accent text-primary' : 'bg-primary-light text-muted'
                                  }`}
                                >
                                  <OptIcon className="h-6 w-6" />
                                </div>
                                <div className="flex-1">
                                  <p className={`font-semibold transition-colors ${isSelected ? 'text-accent' : 'text-foreground'}`}>
                                    {opt.label}
                                  </p>
                                  <p className="text-xs text-muted">{opt.desc}</p>
                                </div>
                                {isSelected && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute right-3 top-3"
                                  >
                                    <Check className="h-4 w-4 text-accent" />
                                  </motion.div>
                                )}
                              </label>
                            )
                          })}
                        </div>

                        <AnimatePresence>
                          {paymentMethod === 'card' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <Separator className="my-2" />
                              <div className="space-y-4 pt-2">
                                <Input
                                  label="Card Number"
                                  placeholder="1234 5678 9012 3456"
                                  value={cardDetails.number}
                                  onChange={(e) => setCardDetails({ ...cardDetails, number: formatCardNumber(e.target.value) })}
                                />
                                <div className="grid gap-4 sm:grid-cols-2">
                                  <Input
                                    label="Expiry Date"
                                    placeholder="MM/YY"
                                    value={cardDetails.expiry}
                                    onChange={(e) => setCardDetails({ ...cardDetails, expiry: formatExpiry(e.target.value) })}
                                  />
                                  <Input
                                    label="CVV"
                                    type="password"
                                    placeholder="***"
                                    maxLength={4}
                                    value={cardDetails.cvv}
                                    onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                                  />
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>

                    <div className="mt-6 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Shipping
                      </button>
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={() => goToStep(3)}
                        className="gap-2"
                      >
                        Continue to Review
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light">
                            <Package className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h2 className="heading-h4 text-foreground">Review Your Order</h2>
                            <p className="text-sm text-muted">Please verify before placing your order</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
                            Items
                          </h3>
                          <div className="divide-y divide-border rounded-xl border border-border">
                            {cart.map((item) => (
                              <div
                                key={`${item.product.id}-${item.size}-${item.color}`}
                                className="flex items-center gap-4 px-4 py-3"
                              >
                                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                                  <img
                                    src={item.product.images[0]}
                                    alt={item.product.name}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="truncate font-medium text-foreground">
                                    {item.product.name}
                                  </p>
                                  <p className="text-xs text-muted">
                                    Size: {item.size} &middot; Color: {item.color} &middot; Qty: {item.quantity}
                                  </p>
                                </div>
                                <p className="shrink-0 font-semibold text-foreground">
                                  NPR {(item.product.price * item.quantity).toLocaleString()}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
                              Shipping Address
                            </h3>
                            <div className="rounded-xl border border-border bg-surface p-4">
                              <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-light" />
                                <div className="text-sm text-muted">
                                  <p className="font-medium text-foreground">{shipping.fullName}</p>
                                  <p>{shipping.address}</p>
                                  <p>
                                    {shipping.city}, {shipping.state} {shipping.zip}
                                  </p>
                                  <p>{shipping.phone}</p>
                                  <p className="text-xs text-muted-light">{shipping.email}</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
                              Payment Method
                            </h3>
                            <div className="rounded-xl border border-border bg-surface p-4">
                              <div className="flex items-start gap-3">
                                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-muted-light" />
                                <div className="text-sm text-muted">
                                  <p className="font-medium text-foreground">
                                    {paymentMethod === 'card'
                                      ? 'Credit / Debit Card'
                                      : paymentMethod === 'cod'
                                        ? 'Cash on Delivery'
                                        : paymentMethod === 'esewa'
                                          ? 'eSewa'
                                          : 'Khalti'}
                                  </p>
                                  {paymentMethod === 'card' && cardDetails.number && (
                                    <p className="text-xs text-muted-light">
                                      &bull;&bull;&bull;&bull; {cardDetails.number.slice(-4)}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-semibold uppercase tracking-wider text-muted">
                              Order Notes (optional)
                            </label>
                            <textarea
                              placeholder="Special instructions for delivery"
                              value={orderNotes}
                              onChange={(e) => setOrderNotes(e.target.value)}
                              rows={3}
                              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-light focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-semibold uppercase tracking-wider text-muted">
                              Gift Message (optional)
                            </label>
                            <textarea
                              placeholder="Add a gift message to your order"
                              value={giftMessage}
                              onChange={(e) => setGiftMessage(e.target.value)}
                              rows={2}
                              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-light focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                            />
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
                            Price Breakdown
                          </h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-muted">
                              <span>Subtotal</span>
                              <span>NPR {subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-muted">
                              <span>Shipping</span>
                              <span>
                                {shippingCost === 0 ? (
                                  <span className="font-medium text-success">Free</span>
                                ) : (
                                  `NPR ${shippingCost.toLocaleString()}`
                                )}
                              </span>
                            </div>
                            <div className="flex justify-between text-muted">
                              <span>Tax (13%)</span>
                              <span>NPR {tax.toLocaleString()}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-base font-bold text-foreground">
                              <span>Total</span>
                              <span>NPR {total.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="mt-6 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Payment
                      </button>
                      <Button
                        variant="accent"
                        size="lg"
                        onClick={() => goToStep(4)}
                        className="gap-2 px-10 text-base"
                      >
                        Place Order
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="py-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
                      className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-success-light"
                    >
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                      >
                        <Check className="h-12 w-12 text-success" />
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.4 }}
                    >
                      <h2 className="heading-h2 text-foreground">Thank you for your order!</h2>
                      <p className="mt-2 text-sm text-muted">
                        Your order number is{' '}
                        <span className="font-mono text-lg font-bold text-primary">{orderNumber}</span>
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        We'll send a confirmation to{' '}
                        <span className="font-medium text-foreground">{shipping.email}</span>
                      </p>

                      <div className="mx-auto mt-6 max-w-sm rounded-xl border border-success/20 bg-success-light/50 p-4">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-success" />
                          <p className="text-sm font-medium text-success">
                            Estimated delivery: {deliveryEstimate}
                          </p>
                        </div>
                      </div>

                      <div className="mx-auto mt-6 max-w-md rounded-xl border border-border bg-surface p-4 text-left">
                        <h3 className="mb-2 text-sm font-semibold text-foreground">Order Summary</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between text-muted">
                            <span>Items ({orderSummary?.itemCount ?? 0})</span>
                            <span>NPR {(orderSummary?.subtotal ?? 0).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-muted">
                            <span>Shipping</span>
                            <span>{orderSummary?.shipping === 0 ? 'Free' : `NPR ${(orderSummary?.shipping ?? 0).toLocaleString()}`}</span>
                          </div>
                          <div className="flex justify-between text-muted">
                            <span>Tax</span>
                            <span>NPR {(orderSummary?.tax ?? 0).toLocaleString()}</span>
                          </div>
                          <Separator />
                          <div className="flex justify-between font-bold text-foreground">
                            <span>Total</span>
                            <span>NPR {(orderSummary?.total ?? 0).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={() => navigate(`/orders/${orderNumber}`)}
                          className="gap-2"
                        >
                          <Package className="h-4 w-4" />
                          Track Order
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => {
                            const content = `INVOICE\nOrder: ${orderNumber}\nTotal: NPR ${(orderSummary?.total ?? 0).toLocaleString()}\nPayment: ${paymentMethod}\nItems: ${orderSummary?.itemCount ?? 0}\nThank you for shopping with NepaHub!`
                            const blob = new Blob([content], { type: 'text/plain' })
                            const link = document.createElement('a')
                            link.href = URL.createObjectURL(blob)
                            link.download = `invoice-${orderNumber}.txt`
                            link.click()
                            URL.revokeObjectURL(link.href)
                          }}
                          className="gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Download Invoice
                        </Button>
                        <Link to="/products">
                          <Button variant="outline" size="lg" className="gap-2">
                            <ShoppingBag className="h-4 w-4" />
                            Continue Shopping
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={handleSharePurchase}
                          className="gap-2"
                        >
                          <Share2 className="h-4 w-4" />
                          Share Purchase
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                )}
                  </motion.div>
                </AnimatePresence>
              </div>
              {step < 4 && (
                <div className="order-1 lg:order-2 max-lg:hidden">
                  <div className="space-y-4 lg:sticky lg:top-24">
                    <Card>
                      <CardHeader>
                        <h3 className="heading-h4 text-primary">Order Summary</h3>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {cart.map((item) => (
                          <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex items-center gap-3">
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                              <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-foreground">{item.product.name}</p>
                              <p className="text-xs text-muted">Qty: {item.quantity}</p>
                            </div>
                            <p className="text-sm font-semibold text-foreground">NPR {(item.product.price * item.quantity).toLocaleString()}</p>
                          </div>
                        ))}
                        <Separator />
                        <div className="space-y-1.5 text-sm">
                          <div className="flex justify-between text-muted">
                            <span>Subtotal</span>
                            <span>NPR {subtotal.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-muted">
                            <span>Shipping</span>
                            <span>{shippingCost === 0 ? <span className="font-medium text-success">Free</span> : `NPR ${shippingCost.toLocaleString()}`}</span>
                          </div>
                          <div className="flex justify-between text-muted">
                            <span>Tax (13%)</span>
                            <span>NPR {tax.toLocaleString()}</span>
                          </div>
                          <Separator />
                          <div className="flex justify-between text-base font-bold text-foreground">
                            <span>Total</span>
                            <span>NPR {total.toLocaleString()}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
