import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Store, TrendingUp, Percent, Shield, BarChart3, Users, Check, ArrowRight, Star, Package, CreditCard, Globe, Mail, Phone, Building, MessageSquare, ChevronDown } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const stats = [
  { value: '24+', label: 'Brands' },
  { value: '150+', label: 'Products' },
  { value: '5000+', label: 'Customers' },
  { value: 'Nationwide', label: 'Delivery' },
]

const benefits = [
  { icon: Users, title: 'Reach More Customers', desc: 'Access to thousands of Nepal shoppers actively looking for authentic products' },
  { icon: Store, title: 'Easy Management', desc: 'Simple dashboard to manage products, orders, and analytics in one place' },
  { icon: Percent, title: 'Fair Commission', desc: 'Competitive rates starting at just 5% — no hidden fees' },
  { icon: Shield, title: 'Brand Control', desc: 'You control pricing, inventory, and your brand story' },
  { icon: TrendingUp, title: 'Marketing Support', desc: 'Featured placements and promotional campaigns to boost visibility' },
  { icon: BarChart3, title: 'Analytics & Insights', desc: 'Real-time data on your performance and customer behaviour' },
]

const commissionTiers = [
  { name: 'Basic', rate: '5%', fee: 'Rs 0/month', features: ['Product listing up to 20 items', 'Basic analytics', 'Standard support', '7-day payout cycle'] },
  { name: 'Premium', rate: '8%', fee: 'Rs 1,500/month', features: ['Unlimited products', 'Advanced analytics', 'Priority support', '3-day payout', 'Featured placements'] },
  { name: 'Enterprise', rate: 'Custom', fee: 'Negotiable', features: ['Everything in Premium', 'Dedicated account manager', 'API integration', 'Custom commission rate', 'Marketing collaboration'] },
]

const howItWorks = [
  { step: 1, title: 'Apply', desc: 'Fill out the application form with your brand details' },
  { step: 2, title: 'Get Approved', desc: 'Our team reviews and approves your application within 48 hours' },
  { step: 3, title: 'List Products', desc: 'Upload product photos, descriptions, and pricing' },
  { step: 4, title: 'Start Selling', desc: 'Go live and start reaching customers across Nepal' },
]

const brandStories = [
  { name: 'Goldstar Shoes', logo: 'https://placehold.co/80x80/0F172A/F59E0B?text=GS', growth: '240%', metric: 'Sales Growth', desc: 'Increased online sales by 240% in the first 3 months on NepaHub' },
  { name: 'Sparsha', logo: 'https://placehold.co/80x80/F59E0B/FFFFFF?text=SP', growth: '15K+', metric: 'Products Sold', desc: 'Sold over 15,000 handmade products to customers nationwide' },
  { name: 'Sherpa Adventure Gear', logo: 'https://placehold.co/80x80/1E293B/F59E0B?text=SH', growth: '4.8★', metric: 'Avg Rating', desc: 'Maintains a 4.8-star rating across 500+ customer reviews' },
]

const faqs = [
  { q: 'Who can sell on NepaHub?', a: 'Any Nepali brand or business selling authentic products — fashion, footwear, outdoor gear, accessories, and sustainable goods. You must have your own inventory and be able to ship nationwide.' },
  { q: 'How much does it cost to start selling?', a: 'There is no upfront cost to join. We charge a commission only when you make a sale. Our Basic plan starts at 5% commission with zero monthly fees.' },
  { q: 'How do I get paid?', a: 'Payouts are processed automatically every 7 days (Basic), 3 days (Premium), or on a custom schedule (Enterprise). Payments are made via bank transfer directly to your account.' },
  { q: 'How long does approval take?', a: 'Most applications are reviewed within 48 hours. We\'ll notify you via email once your brand is approved or if we need more information.' },
  { q: 'Can I control my pricing and inventory?', a: 'Absolutely. You have full control over product pricing, discounts, inventory levels, and how your brand is presented on the platform.' },
]

const categoryOptions = ['Footwear', 'Clothing', 'Outdoor Gear', 'Accessories', 'Sustainable', 'Other']

const containerClass = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'

export default function SellOnNepaHubPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    brandName: '',
    contactPerson: '',
    email: '',
    phone: '',
    category: '',
    website: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <div>
        <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-hover py-24 md:py-32">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
          <div className={cn('relative z-10', containerClass)}>
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="mx-auto max-w-3xl text-center">
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs tracking-widest text-amber-300 uppercase">Partner Program</span>
              </motion.div>
              <motion.h1 variants={fadeUp} className="mt-6 heading-h1 text-white lg:heading-display">
                Sell on <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">NepaHub</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-400 md:text-xl max-w-2xl mx-auto">
                Join Nepal's fastest growing marketplace for authentic Nepali brands. Reach thousands of customers nationwide.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="accent-soft" className="px-8 py-6 text-base rounded-xl shadow-lg shadow-amber-500/25" onClick={() => navigate('/seller-onboarding')}>
                  Apply Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline-dark" className="px-8 py-6 text-base rounded-xl">
                  Learn More <ChevronDown className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="relative -mt-10">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-lg md:p-8">
              {stats.map((stat, i) => (
                <motion.div key={stat.label} variants={scaleIn} custom={i} className="flex flex-col items-center text-center">
                  <span className="font-heading text-2xl font-bold text-foreground md:text-3xl">{stat.value}</span>
                  <span className="mt-1 text-sm text-gray-500">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-24">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="text-center mb-14">
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
                <div className="h-0.5 w-8 bg-amber-500" />
                <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Why Sell With Us</span>
                <div className="h-0.5 w-8 bg-amber-500" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="heading-h2 text-foreground lg:heading-h1">Benefits for Your Brand</motion.h2>
              <motion.p variants={fadeUp} className="mt-3 text-gray-500 max-w-lg mx-auto">Everything you need to grow your business online</motion.p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, i) => {
                const Icon = benefit.icon
                return (
                  <motion.div key={benefit.title} variants={fadeUp} custom={i}>
                    <Card className="h-full transition-shadow hover:shadow-md">
                      <CardContent className="p-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 mb-4">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold font-heading text-foreground mb-2">{benefit.title}</h3>
                        <p className="text-sm leading-relaxed text-gray-500">{benefit.desc}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="text-center mb-14">
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
                <div className="h-0.5 w-8 bg-amber-500" />
                <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Pricing</span>
                <div className="h-0.5 w-8 bg-amber-500" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="heading-h2 text-foreground lg:heading-h1">Commission Model</motion.h2>
              <motion.p variants={fadeUp} className="mt-3 text-gray-500 max-w-lg mx-auto">Transparent pricing with no hidden fees</motion.p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
              {commissionTiers.map((tier, i) => (
                <motion.div key={tier.name} variants={scaleIn} custom={i}>
                  <Card className={cn('h-full relative overflow-hidden', i === 1 && 'border-amber-500 ring-1 ring-amber-500')}>
                    {i === 1 && (
                      <div className="absolute top-0 left-0 right-0 bg-amber-500 py-1.5 text-center text-xs font-bold text-black uppercase tracking-wider">Most Popular</div>
                    )}
                    <CardContent className={cn('p-6', i === 1 && 'pt-10')}>
                      <h3 className="text-lg font-bold font-heading text-foreground">{tier.name}</h3>
                      <div className="mt-3 flex items-baseline gap-1">
                        <span className="heading-h1 text-foreground">{tier.rate}</span>
                        <span className="text-sm text-gray-500">commission</span>
                      </div>
                      <p className="mt-1 text-sm text-gray-400">{tier.fee}</p>
                      <Separator className="my-4" />
                      <ul className="space-y-2.5">
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={cn('mt-6 w-full', i === 1 ? 'bg-amber-500 hover:bg-amber-400 text-black' : '')}
                        variant={i === 1 ? 'default' : 'outline'}
                      >
                        Get Started
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-24">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="text-center mb-14">
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
                <div className="h-0.5 w-8 bg-amber-500" />
                <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Process</span>
                <div className="h-0.5 w-8 bg-amber-500" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="heading-h2 text-foreground lg:heading-h1">How It Works</motion.h2>
              <motion.p variants={fadeUp} className="mt-3 text-gray-500 max-w-lg mx-auto">Get started in 4 simple steps</motion.p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="relative grid gap-8 md:grid-cols-4 max-w-5xl mx-auto">
              <div className="absolute top-12 left-[10%] right-[10%] hidden h-0.5 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 md:block" />
              {howItWorks.map((step, i) => (
                <motion.div key={step.step} variants={fadeUp} custom={i} className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-500 text-2xl font-bold font-heading text-white shadow-lg shadow-amber-500/30">
                    {step.step}
                  </div>
                  <h3 className="mt-4 text-lg font-bold font-heading text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-gray-500 max-w-[200px]">{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="text-center mb-14">
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
                <div className="h-0.5 w-8 bg-amber-500" />
                <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Success Stories</span>
                <div className="h-0.5 w-8 bg-amber-500" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="heading-h2 text-foreground lg:heading-h1">Brand Success Stories</motion.h2>
              <motion.p variants={fadeUp} className="mt-3 text-gray-500 max-w-lg mx-auto">See how brands are growing on NepaHub</motion.p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
              {brandStories.map((brand, i) => (
                <motion.div key={brand.name} variants={fadeUp} custom={i}>
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardContent className="p-6 text-center">
                      <img src={brand.logo} alt={brand.name} className="mx-auto h-16 w-16 rounded-xl object-cover" />
                      <h3 className="mt-4 text-lg font-bold font-heading text-foreground">{brand.name}</h3>
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
                        <TrendingUp className="h-4 w-4" />
                        {brand.growth}
                      </div>
                      <p className="mt-1 text-xs font-medium text-emerald-600 uppercase tracking-wider">{brand.metric}</p>
                      <p className="mt-3 text-sm text-gray-500 leading-relaxed">{brand.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-primary to-primary-hover">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="mx-auto max-w-3xl">
              <motion.div variants={fadeUp} className="text-center mb-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs tracking-widest text-amber-300 uppercase">Apply Now</span>
                <h2 className="mt-4 heading-h2 text-white lg:heading-h1">Ready to Join NepaHub?</h2>
                <p className="mt-3 text-gray-400">Fill out the form below and our team will get back to you within 48 hours</p>
              </motion.div>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center">
                  <Check className="mx-auto h-12 w-12 text-emerald-400" />
                  <h3 className="mt-4 text-xl font-bold font-heading text-white">Application Submitted!</h3>
                  <p className="mt-2 text-gray-400">Thank you for your interest. We'll review your application and get back to you within 48 hours.</p>
                </motion.div>
              ) : (
                <motion.form variants={fadeUp} onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-sm">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-300">Brand Name *</label>
                      <input name="brandName" value={formData.brandName} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" placeholder="Your brand name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-300">Contact Person *</label>
                      <input name="contactPerson" value={formData.contactPerson} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" placeholder="Full name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-300">Email *</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-300">Phone *</label>
                      <input name="phone" type="tel" value={formData.phone} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" placeholder="+977-98XXXXXXXX" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-300">Brand Category *</label>
                      <select name="category" value={formData.category} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all">
                        <option value="" disabled className="text-gray-500">Select category</option>
                        {categoryOptions.map((c) => <option key={c} value={c} className="text-gray-900">{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-300">Website</label>
                      <input name="website" value={formData.website} onChange={handleChange} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" placeholder="https://example.com" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="mb-1.5 block text-sm font-medium text-gray-300">Message</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all resize-none" placeholder="Tell us about your brand..." />
                  </div>
                  <Button type="submit" size="lg" variant="accent-soft" className="mt-6 w-full rounded-xl">
                    Submit Application <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.form>
              )}
            </motion.div>
          </div>
        </section>

        <section className="py-24">
          <div className={cn(containerClass, 'max-w-3xl')}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="text-center mb-12">
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
                <div className="h-0.5 w-8 bg-amber-500" />
                <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">FAQ</span>
                <div className="h-0.5 w-8 bg-amber-500" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="heading-h2 text-foreground lg:heading-h1">Frequently Asked Questions</motion.h2>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div key={i} variants={fadeUp} custom={i}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between rounded-xl border border-gray-100 bg-white p-4 text-left transition-shadow hover:shadow-sm md:p-5">
                    <span className="text-sm font-semibold text-foreground md:text-base">{faq.q}</span>
                    <ChevronDown className={cn('h-5 w-5 shrink-0 text-gray-400 transition-transform', openFaq === i && 'rotate-180')} />
                  </button>
                  <motion.div initial={false} animate={{ height: openFaq === i ? 'auto' : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="border-x border-b border-gray-100 rounded-b-xl bg-gray-50 px-4 py-4 md:px-5">
                      <p className="text-sm leading-relaxed text-gray-600">{faq.a}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="border-t border-gray-100 py-16">
          <div className={cn(containerClass)}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-col items-center text-center">
              <motion.h2 variants={fadeUp} className="font-heading text-2xl font-bold text-foreground md:text-3xl">Ready to Grow Your Brand?</motion.h2>
              <motion.p variants={fadeUp} className="mt-3 text-gray-500 max-w-md">Join Nepal's leading marketplace and start reaching thousands of customers today.</motion.p>
              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-4">
                <Button size="lg" variant="accent-soft" className="px-8 py-6 text-base rounded-xl shadow-lg shadow-amber-500/25" onClick={() => navigate('/seller-onboarding')}>
                  Apply Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="px-8 py-6 text-base rounded-xl">
                  Contact Sales <Mail className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
