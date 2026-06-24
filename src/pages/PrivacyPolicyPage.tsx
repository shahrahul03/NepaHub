import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Cookie, Mail, ChevronRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'

const sections = [
  {
    icon: Shield,
    title: 'Information We Collect',
    content:
      'We collect personal information you provide when creating an account, placing an order, or contacting us. This includes your name, email address, phone number, shipping address, and payment details. We also collect browsing data such as pages visited and products viewed to improve your experience.',
  },
  {
    icon: Lock,
    title: 'How We Use Your Information',
    content:
      'Your information is used to process orders, deliver products, communicate order updates, personalise your shopping experience, and improve our platform. We may also send promotional offers with your consent. We never sell your personal data to third parties.',
  },
  {
    icon: Eye,
    title: 'Data Sharing',
    content:
      'We share your data only with trusted third parties necessary to fulfil your order — such as payment processors, logistics partners, and customer support tools. All partners are contractually bound to protect your data and use it solely for the agreed services.',
  },
  {
    icon: Cookie,
    title: 'Cookies',
    content:
      'NepaHub uses cookies to enhance your browsing experience, remember your preferences, and analyse site traffic. You can control cookie settings through your browser. Disabling certain cookies may affect functionality of some features on our platform.',
  },
  {
    icon: Mail,
    title: 'Your Rights',
    content:
      'You have the right to access, update, or delete your personal data at any time. You may opt out of marketing communications, request a copy of your data, or ask us to restrict processing. Contact us at hello@nepahub.com to exercise your rights.',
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

export default function PrivacyPolicyPage() {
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
            <Shield className="h-7 w-7 text-accent" />
          </div>
          <h1 className="heading-h2 text-foreground lg:heading-h1">Privacy Policy</h1>
          <p className="mt-2 text-muted">Last updated: June 15, 2026</p>
          <p className="mt-4 max-w-2xl mx-auto text-muted leading-relaxed">
            At NepaHub, your privacy matters to us. This policy explains how we collect, use, and protect your
            personal information when you use our marketplace.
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
                    <div className="flex items-center gap-2 mb-2">
                      <ChevronRight className="h-4 w-4 text-accent shrink-0" />
                      <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
                    </div>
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
          <Mail className="mx-auto h-6 w-6 text-accent mb-2" />
          <h3 className="font-semibold text-foreground mb-1">Contact Us</h3>
          <p className="text-muted text-sm">
            If you have any questions about this Privacy Policy, reach out to{' '}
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
