import { motion } from 'framer-motion'
import { RotateCcw, CheckCircle, XCircle, Clock, Mail, HelpCircle } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'

const sections = [
  {
    icon: Clock,
    title: '7-Day Return Window',
    content:
      'You may initiate a return within 7 calendar days of delivery. Requests must be submitted through your NepaHub account under My Orders. Returns beyond this window will not be accepted unless the item is defective or we made an error.',
  },
  {
    icon: CheckCircle,
    title: 'Conditions for Returns',
    content:
      'Items must be unworn, unwashed, and in their original packaging with all tags attached. Footwear must be returned in the original box without signs of wear. We reserve the right to reject returns that do not meet these conditions.',
  },
  {
    icon: RotateCcw,
    title: 'Exchange Process',
    content:
      'To exchange an item, submit a return request and place a new order for the desired item. Exchanges for size or colour variants are subject to availability. We recommend contacting support to confirm stock before placing a replacement order.',
  },
  {
    icon: Clock,
    title: 'Refund Timeline',
    content:
      'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount is credited to your original payment method. Bank transfers may take an additional 1-3 business days depending on your bank.',
  },
  {
    icon: XCircle,
    title: 'Non-Returnable Items',
    content:
      'Certain items cannot be returned due to hygiene and safety reasons. These include innerwear, swimwear, socks, custom-made products, and items marked as final sale. Please review the product page carefully before purchasing.',
  },
  {
    icon: HelpCircle,
    title: 'Contact Support',
    content:
      'If you have any questions about our returns policy or need help with a return, our support team is here to help. Reach out to us at hello@nepahub.com or submit a ticket through the Help Center. We aim to respond within 24 hours.',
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

export default function ReturnsPolicyPage() {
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
            <RotateCcw className="h-7 w-7 text-accent" />
          </div>
          <h1 className="heading-h2 text-foreground lg:heading-h1">Returns & Exchange Policy</h1>
          <p className="mt-2 text-muted">Last updated: June 15, 2026</p>
          <p className="mt-4 max-w-2xl mx-auto text-muted leading-relaxed">
            We want you to love every purchase from NepaHub. If something is not right, we are here to make it
            right.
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
          <Mail className="mx-auto h-6 w-6 text-accent mb-2" />
          <h3 className="font-semibold text-foreground mb-1">Still Have Questions?</h3>
          <p className="text-muted text-sm">
            Email us at{' '}
            <a href="mailto:hello@nepahub.com" className="text-accent hover:underline">
              hello@nepahub.com
            </a>{' '}
            or visit our Help Center.
          </p>
          <p className="text-muted text-sm mt-1">NepaHub — Kathmandu, Nepal</p>
        </motion.div>
      </div>
    </PageTransition>
  )
}
