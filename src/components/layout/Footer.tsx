import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, Globe, MessageCircle, ExternalLink, Camera, Mail, ChevronDown,
  ChevronRight, Shield, FileText, Truck, RotateCcw
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const shopLinks = [
  { label: 'All Products', path: '/products' },
  { label: 'My Orders', path: '/my-orders' },
  { label: 'Rewards', path: '/rewards' },
  { label: 'Coupons', path: '/coupons' },
  { label: 'Footwear', path: '/brands?category=footwear' },
  { label: 'Outdoor', path: '/brands?category=outdoor' },
  { label: 'Clothing', path: '/brands?category=clothing' },
  { label: 'Sustainable', path: '/brands?category=sustainable' },
  { label: 'Accessories', path: '/brands?category=accessories' },
]

const companyLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Sell on NepaHub', path: '/sell' },
  { label: 'Help Center', path: '/help' },
  { label: 'Contact', path: '/contact' },
  { label: 'Report Issue', path: '/support/tickets' },
]

const communityLinks = [
  { label: 'Brand Following', path: '/following' },
  { label: 'Fashion Journal', path: '/journal' },
  { label: 'Style Quiz', path: '/style-quiz' },
  { label: 'Outfit Builder', path: '/outfit-builder' },
  { label: 'Refer & Earn', path: '/refer' },
  { label: 'Notifications', path: '/notifications' },
]

const socialLinks = [
  { icon: Camera, label: 'Instagram', href: 'https://instagram.com' },
  { icon: MessageCircle, label: 'Facebook', href: 'https://facebook.com' },
  { icon: Globe, label: 'Twitter', href: 'https://twitter.com' },
  { icon: ExternalLink, label: 'YouTube', href: 'https://youtube.com' },
]

const legalLinks = [
  { label: 'Privacy Policy', path: '/privacy', icon: Shield },
  { label: 'Terms & Conditions', path: '/terms', icon: FileText },
  { label: 'Shipping Policy', path: '/shipping-policy', icon: Truck },
  { label: 'Returns Policy', path: '/returns-policy', icon: RotateCcw },
]

const accordionSections = [
  { key: 'shop', label: 'Shop', links: shopLinks },
  { key: 'company', label: 'Company', links: companyLinks },
  { key: 'community', label: 'Community', links: communityLinks },
  { key: 'connect', label: 'Connect', links: null },
]

function AccordionSection({
  section,
  isOpen,
  onToggle,
}: {
  section: typeof accordionSections[number]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-4 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
        aria-expanded={isOpen}
      >
        {section.label}
        <ChevronDown
          className={cn(
            'w-4 h-4 text-gray-500 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 space-y-2.5">
              {section.links ? (
                section.links.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-sm text-gray-400 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                ))
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Stay in the loop with new arrivals, exclusive drops, and stories from Nepal&rsquo;s best makers.
                  </p>
                  <NewsletterForm variant="accordion" />
                  <div className="flex items-center gap-2 text-sm text-gray-400 pt-1">
                    <Mail className="w-4 h-4 shrink-0" />
                    <a href="mailto:hello@nepahub.com" className="hover:text-accent transition-colors">
                      hello@nepahub.com
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function NewsletterForm({ variant = 'default' }: { variant?: 'default' | 'accordion' }) {
  return (
    <div className={cn(
      'flex gap-2',
      variant === 'default'
        ? 'flex-row'
        : 'flex-col sm:flex-row'
    )}>
      <input
        type="email"
        placeholder="Your email address"
        className={cn(
          'px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder:text-gray-500 outline-none focus:border-accent transition-colors',
          variant === 'default' ? 'flex-1 min-w-0' : 'w-full sm:flex-1'
        )}
      />
      <Button
        variant="accent-soft"
        size="sm"
        className={cn(
          'shrink-0 font-medium whitespace-nowrap',
          variant === 'default' ? '' : 'w-full sm:w-auto'
        )}
      >
        Subscribe
      </Button>
    </div>
  )
}

export function Footer() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  const toggleAccordion = (key: string) => {
    setOpenAccordion(prev => prev === key ? null : key)
  }

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-6">

        {/* Desktop / Tablet grid — hidden on mobile */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span className="text-white">Nepa</span>
              <span className="text-accent">Hub</span>
            </Link>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed max-w-xs">
              The Home of Made-in-Nepal Brands. Discover authentic craftsmanship from across Nepal.
            </p>
            <div className="flex items-center gap-2 mt-6">
              {socialLinks.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent active:scale-95 transition-all duration-200"
                    aria-label={s.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Community
            </h3>
            <ul className="space-y-2.5">
              {communityLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Connect
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Stay in the loop with new arrivals, exclusive drops, and stories from Nepal&rsquo;s best makers.
            </p>
            <NewsletterForm variant="default" />
            <div className="flex items-center gap-2 mt-4 text-sm text-gray-400">
              <Mail className="w-4 h-4 shrink-0" />
              <a href="mailto:hello@nepahub.com" className="hover:text-accent transition-colors">
                hello@nepahub.com
              </a>
            </div>
          </div>
        </div>

        {/* Mobile accordion — visible only on small screens */}
        <div className="sm:hidden">
          <div className="mb-6">
            <Link to="/" className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span className="text-white">Nepa</span>
              <span className="text-accent">Hub</span>
            </Link>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">
              The Home of Made-in-Nepal Brands.
            </p>
            <div className="flex items-center gap-2 mt-4">
              {socialLinks.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent active:scale-95 transition-all duration-200"
                    aria-label={s.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {accordionSections.map((section) => (
            <AccordionSection
              key={section.key}
              section={section}
              isOpen={openAccordion === section.key}
              onToggle={() => toggleAccordion(section.key)}
            />
          ))}
        </div>

        {/* Bottom section */}
        <div className="mt-10 lg:mt-14 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} NepaHub. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-8 h-5 bg-white/10 rounded" />
              <span className="w-8 h-5 bg-white/10 rounded" />
              <span className="w-8 h-5 bg-white/10 rounded" />
              <span className="w-8 h-5 bg-white/10 rounded" />
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Globe className="w-3.5 h-3.5" />
              <span>Nepal</span>
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>

          {/* Legal links: desktop horizontal, mobile 2x2 grid */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs text-gray-500 hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:hidden">
            {legalLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-accent transition-colors py-1"
                >
                  <Icon className="w-3 h-3 shrink-0" />
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
