import { motion } from 'framer-motion'
import { FileText, Scale, Shield, ShoppingBag, CreditCard, Gavel } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'

const sections = [
  {
    icon: ShoppingBag,
    title: 'Account Registration',
    content:
      'You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your credentials and for all activities under your account. Notify us immediately of any unauthorised use.',
  },
  {
    icon: CreditCard,
    title: 'Orders & Payments',
    content:
      'All orders are subject to availability and acceptance. Prices are listed in Nepalese Rupees (Rs) inclusive of applicable taxes. We accept major payment methods including Khalti, eSewa, and bank transfers. Payment must be completed before order processing begins.',
  },
  {
    icon: Scale,
    title: 'Returns & Refunds',
    content:
      'Our Returns Policy governs all returns and exchanges. Items must be returned within 7 days of delivery in original condition. Refunds are processed within 5-7 business days after the returned item is received and inspected.',
  },
  {
    icon: Shield,
    title: 'Intellectual Property',
    content:
      'All content on NepaHub — including logos, product images, descriptions, and trademarks — is the property of NepaHub or its sellers. You may not reproduce, distribute, or create derivative works without prior written consent.',
  },
  {
    icon: Gavel,
    title: 'Limitation of Liability',
    content:
      'NepaHub acts as a marketplace platform and is not liable for any indirect, incidental, or consequential damages arising from your use of the platform. Our total liability is limited to the amount paid for the product in question.',
  },
  {
    icon: FileText,
    title: 'Governing Law',
    content:
      'These terms are governed by the laws of Nepal. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Kathmandu, Nepal. We may update these terms and will notify you of material changes.',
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

export default function TermsConditionsPage() {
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
            <FileText className="h-7 w-7 text-accent" />
          </div>
          <h1 className="heading-h2 text-foreground lg:heading-h1">Terms & Conditions</h1>
          <p className="mt-2 text-muted">Last updated: June 15, 2026</p>
          <p className="mt-4 max-w-2xl mx-auto text-muted leading-relaxed">
            Please read these terms carefully before using NepaHub. By accessing our platform, you agree to be
            bound by these conditions.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid gap-5 sm:grid-cols-2"
        >
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <motion.div
                key={section.title}
                variants={fadeUp}
                className="rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 mb-4">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h2 className="text-lg font-semibold text-foreground mb-2">{section.title}</h2>
                <p className="text-muted leading-relaxed text-sm">{section.content}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-12 rounded-xl border border-border bg-surface p-6 text-center"
        >
          <p className="text-muted text-sm">
            Questions about these terms? Email us at{' '}
            <a href="mailto:hello@nepahub.com" className="text-accent hover:underline">
              hello@nepahub.com
            </a>
          </p>
          <p className="text-muted text-sm mt-1">NepaHub — Kathmandu, Nepal</p>
        </motion.div>
      </div>
    </PageTransition>
  )
}
