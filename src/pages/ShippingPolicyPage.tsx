import { motion } from 'framer-motion'
import { Truck, MapPin, Clock, Package, Globe, CreditCard } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'

const sections = [
  {
    icon: MapPin,
    title: 'Delivery Areas',
    content:
      'NepaHub delivers to all 7 provinces of Nepal — from Koshi to Sudurpashchim. We cover major cities including Kathmandu, Pokhara, Bharatpur, Biratnagar, Nepalgunj, and also serve remote districts through our trusted logistics partners.',
  },
  {
    icon: Clock,
    title: 'Delivery Timeline',
    content:
      'Most orders are delivered within 3-7 business days. Kathmandu Valley typically receives orders in 1-3 business days, while hill and mountain regions may take 7-10 business days. Timelines are calculated from the moment your order is dispatched.',
  },
  {
    icon: CreditCard,
    title: 'Shipping Costs',
    content:
      'We offer free shipping on all orders above Rs 5,000. For orders below Rs 5,000, a flat shipping fee of Rs 299 applies. Certain oversized or heavy items may have additional charges, which will be clearly communicated at checkout.',
  },
  {
    icon: Package,
    title: 'Order Tracking',
    content:
      'Once your order is dispatched, you will receive a tracking link via email and SMS. You can also track your order in real-time from the My Orders section of your NepaHub account. Our logistics partners provide live updates at every milestone.',
  },
  {
    icon: Globe,
    title: 'International Shipping',
    content:
      'Currently, NepaHub ships exclusively within Nepal. We are actively working on international shipping options for Nepali diaspora customers. Sign up for our newsletter to be notified when cross-border shipping becomes available.',
  },
]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
}

export default function ShippingPolicyPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
            <Truck className="h-7 w-7 text-accent" />
          </div>
          <h1 className="heading-h2 text-foreground lg:heading-h1">Shipping Policy</h1>
          <p className="mt-2 text-muted">Last updated: June 15, 2026</p>
          <p className="mt-4 max-w-2xl mx-auto text-muted leading-relaxed">
            We strive to deliver your favourite Nepali products quickly and reliably, no matter where you are in
            the country.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid gap-5"
        >
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <motion.div
                key={section.title}
                variants={fadeUp}
                className="rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-semibold text-foreground mb-2">{section.title}</h2>
                    <p className="text-muted leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-12 rounded-xl border border-border bg-surface p-6 text-center"
        >
          <Truck className="mx-auto h-6 w-6 text-accent mb-2" />
          <h3 className="font-semibold text-foreground mb-1">Need Help With Shipping?</h3>
          <p className="text-muted text-sm">
            Contact us at{' '}
            <a href="mailto:hello@nepahub.com" className="text-accent hover:underline">
              hello@nepahub.com
            </a>{' '}
            or visit our Help Center for more information.
          </p>
          <p className="text-muted text-sm mt-1">NepaHub — Kathmandu, Nepal</p>
        </motion.div>
      </div>
    </PageTransition>
  )
}
