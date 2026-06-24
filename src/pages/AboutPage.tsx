import { motion } from 'framer-motion'
import { Store, Award, Leaf, Heart, Shield, Truck, Users, TrendingUp, Target, Eye, Star, ArrowRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const values = [
  { icon: Leaf, title: 'Sustainability', desc: 'We champion eco-friendly practices across every product and partnership.' },
  { icon: Heart, title: 'Community First', desc: 'Every purchase strengthens local artisans and their families.' },
  { icon: Shield, title: 'Authenticity', desc: 'Every product is verified Made-in-Nepal with traceable origins.' },
  { icon: Award, title: 'Craftsmanship', desc: 'Centuries-old techniques meet modern design in every item.' },
]

const stats = [
  { icon: Store, value: '24+', label: 'Nepali Brands' },
  { icon: TrendingUp, value: '150+', label: 'Products' },
  { icon: Users, value: '5000+', label: 'Happy Customers' },
  { icon: Truck, value: 'Nationwide', label: 'Delivery Coverage' },
]

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-hover py-24 md:py-32">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="container-narrow relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="mx-auto max-w-3xl text-center">
            <motion.div variants={fadeUp}>
              <Badge className="mb-6 border-accent/30 bg-accent/10 px-4 py-1.5 text-accent text-xs tracking-widest uppercase">About NepaHub</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="heading-h1 text-white">
              The Home of{' '}
              <span className="bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">Made-in-Nepal</span>{' '}
              Brands
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-muted-light max-w-2xl mx-auto">
              We connect the world with Nepal's finest craftsmanship — from fashion and footwear to outdoor gear and accessories.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-10">
        <div className="container-narrow">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-border bg-surface p-6 shadow-lg md:p-8">
            {stats.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div key={s.label} variants={scaleIn} custom={i} className="flex flex-col items-center text-center">
                  <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className="heading-h3 text-foreground">{s.value}</span>
                  <span className="text-sm text-muted mt-0.5">{s.label}</span>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-surface">
        <div className="container-narrow">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid md:grid-cols-2 gap-8 md:gap-12">
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-5 w-5 text-accent" />
                <span className="text-accent text-sm font-semibold tracking-widest uppercase">Our Mission</span>
              </div>
              <h2 className="heading-h2 text-foreground mb-4">Empowering Nepali Artisans</h2>
              <p className="text-muted leading-relaxed">
                Nepal is home to some of the world's most skilled artisans, yet many struggle to reach customers beyond their local markets. NepaHub bridges that gap — providing a modern marketplace where authentic Made-in-Nepal brands can thrive, grow, and share their heritage with the world.
              </p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="h-5 w-5 text-accent" />
                <span className="text-accent text-sm font-semibold tracking-widest uppercase">Our Vision</span>
              </div>
              <h2 className="heading-h2 text-foreground mb-4">A Global Stage for Nepal</h2>
              <p className="text-muted leading-relaxed">
                We envision a future where every Nepali brand has the tools and audience to succeed globally. A world where "Made in Nepal" is recognized as a mark of exceptional quality, ethical production, and timeless design — from the Himalayas to every corner of the earth.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="relative overflow-hidden bg-primary section-padding">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="container-narrow relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeUp}>
              <Star className="h-6 w-6 text-accent mx-auto mb-4" />
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">Our Story</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="heading-h2 text-white mt-3">
              A Legacy of Nepali Craftsmanship
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-muted-light text-lg leading-relaxed">
              For centuries, Nepali hands have woven, stitched, hammered, and carved some of the world's most treasured goods. From the intricate dhaka weaves of eastern Nepal to the precision leatherwork of Kathmandu's workshops — our heritage runs deep. NepaHub was born from a simple belief: that the world deserves access to this extraordinary craftsmanship. What started as a small collection of brands has grown into a movement — celebrating Nepal's makers, preserving traditional techniques, and building a sustainable future for an entire generation of artisans.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="text-center mb-14">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
              <div className="h-0.5 w-8 bg-accent" />
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">What We Stand For</span>
              <div className="h-0.5 w-8 bg-accent" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="heading-h2 text-foreground">Our Core Values</motion.h2>
            <motion.p variants={fadeUp} className="mt-3 text-muted max-w-lg mx-auto">The principles that guide everything we do</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div key={v.title} variants={fadeUp} custom={i}>
                  <Card className="h-full text-center transition-shadow hover:shadow-md">
                    <CardContent className="p-8">
                      <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-5">
                        <Icon className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-surface">
        <div className="container-narrow">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-hover px-6 py-16 md:py-20 md:px-16 text-center">
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
            <div className="relative z-10 max-w-2xl mx-auto">
              <motion.div variants={fadeUp}>
                <Users className="h-8 w-8 text-accent mx-auto mb-4" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="heading-h2 text-white">Join the Movement</motion.h2>
              <motion.p variants={fadeUp} className="mt-3 text-muted-light text-lg max-w-lg mx-auto">
                Whether you're a brand looking to grow or a customer seeking authentic quality — there's a place for you at NepaHub.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/sell">
                  <Button size="lg" variant="accent-soft" className="font-semibold px-8 py-5 text-base rounded-xl shadow-lg shadow-accent/25">
                    Sell on NepaHub <TrendingUp className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button size="lg" variant="outline-dark" className="px-8 py-5 text-base rounded-xl">
                    Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
