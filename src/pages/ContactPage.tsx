import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, HelpCircle, ExternalLink, Send, Camera, Globe, Heart, ArrowRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

const contactInfo = [
  { icon: Mail, title: 'Email', value: 'hello@nepahub.com', href: 'mailto:hello@nepahub.com' },
  { icon: Phone, title: 'Phone', value: '+977-1-4XXXXXX', href: 'tel:+977-1-4XXXXXX' },
  { icon: MapPin, title: 'Address', value: 'Kathmandu, Nepal', href: '#' },
]

const socialLinks = [
  { icon: MessageCircle, label: 'Facebook', href: '#' },
  { icon: Globe, label: 'Twitter', href: '#' },
  { icon: Camera, label: 'Instagram', href: '#' },
  { icon: ExternalLink, label: 'YouTube', href: '#' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <div className="bg-background">
        <section className="bg-primary py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.h1 variants={fadeUp} className="heading-h2 text-white lg:heading-display">
                Get in Touch
              </motion.h1>
              <motion.p variants={fadeUp} className="mx-auto mt-3 max-w-2xl text-base text-gray-400 md:text-lg">
                Have a question, feedback, or just want to say hi? We'd love to hear from you.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="relative -mt-10">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="grid gap-4 sm:grid-cols-3">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <motion.div key={item.title} variants={fadeUp}>
                    <Card className="h-full">
                      <CardContent className="flex flex-col items-center p-6 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="mt-4 font-heading font-semibold text-foreground">{item.title}</h3>
                        <p className="mt-1 text-sm text-muted">{item.value}</p>
                        {item.href !== '#' && (
                          <a href={item.href} className="mt-3 text-sm font-medium text-accent hover:text-accent-hover transition-colors">
                            Contact Now
                          </a>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-5">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="lg:col-span-3"
              >
                <motion.h2 variants={fadeUp} className="font-heading text-2xl font-bold text-foreground md:text-3xl">
                  Send Us a Message
                </motion.h2>
                <motion.p variants={fadeUp} className="mt-2 text-muted">
                  Fill out the form and we'll get back to you within 24 hours.
                </motion.p>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 rounded-xl border border-success bg-success-light p-6 text-center"
                  >
                    <Send className="mx-auto h-10 w-10 text-success" />
                    <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">Message Sent!</h3>
                    <p className="mt-1 text-sm text-muted">Thank you for reaching out. We'll respond shortly.</p>
                  </motion.div>
                ) : (
                  <motion.form variants={fadeUp} onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input label="Name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                      <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                    </div>
                    <Input label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" required />
                    <div className="grid gap-1.5">
                      <label className="text-sm font-medium text-foreground">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        required
                        className="flex w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </motion.form>
                )}
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="space-y-6 lg:col-span-2"
              >
                <motion.div variants={fadeUp}>
                  <Card className="bg-primary border-0">
                    <CardContent className="p-6">
                      <MessageCircle className="h-8 w-8 text-accent" />
                      <h3 className="mt-3 font-heading text-lg font-semibold text-white">Need Quick Help?</h3>
                      <p className="mt-1 text-sm text-gray-400">
                        Visit our Help Center for instant answers to common questions.
                      </p>
                      <a href="/help">
                        <Button variant="outline" className="mt-4 border-white/20 text-white hover:bg-white/10 hover:text-white">
                          <HelpCircle className="mr-2 h-4 w-4" />
                          Visit Help Center
                          <ExternalLink className="ml-2 h-3 w-3" />
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-heading text-lg font-semibold text-foreground">Follow Us</h3>
                      <p className="mt-1 text-sm text-muted">Stay connected on social media</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {socialLinks.map((link) => {
                          const Icon = link.icon
                          return (
                            <a
                              key={link.label}
                              href={link.href}
                              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-accent hover:text-accent transition-colors"
                              aria-label={link.label}
                            >
                              <Icon className="h-5 w-5" />
                            </a>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
