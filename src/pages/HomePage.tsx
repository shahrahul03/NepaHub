import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  ArrowRight,
  Star,
  ShoppingBag,
  Leaf,
  Mountain,
  Truck,
  Shield,
  Award,
  ChevronRight,
  Check,
  Mail,
  Store,
  Package,
  MapPin,
  Users,
  TrendingUp,
  BarChart3,
  Grid3X3,
  Pen,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import ProductCard from '@/components/product/ProductCard'
import { PageTransition } from '@/components/layout/Layout'
import { staggerContainer } from '@/lib/animations'
import { brands, getFeaturedBrands } from '@/data/brands'
import { products, getNewArrivals, getBestSellers } from '@/data/products'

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

const heroImages = [
  '/images/hero/fashion-shoes-sneakers.jpg',
  '/images/hero/woman-shoes.jpg',
  '/images/hero/dark-blue-show-rock.jpg',
  '/images/hero/close-up-futuristic-sneakers.jpg',
]

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] md:min-h-screen flex flex-col bg-primary overflow-hidden">
      {heroImages.map((src, idx) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: idx === currentImage ? 1 : 0 }}
        >
          <img
            src={src}
            alt=""
            className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
              idx === currentImage ? 'scale-110' : 'scale-100'
            }`}
            loading={idx === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 sm:from-primary/40 via-primary/10 sm:via-transparent to-primary/60 sm:to-primary/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 sm:from-primary/60 via-primary/20 sm:via-primary/5 to-primary/40 sm:to-primary/15 pointer-events-none" />

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28">
        <div className="w-full max-w-5xl mx-auto text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center gap-3 sm:gap-4"
          >
            <motion.div variants={fadeUp}>
              <Badge className="border-accent/30 bg-accent/10 backdrop-blur-sm px-4 py-1.5 text-accent text-xs tracking-widest uppercase">
                Premium Nepali Marketplace
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-heading text-4xl min-[375px]:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] max-w-4xl"
            >
              Discover Authentic{' '}
              <span className="bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                Nepali Brands
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg text-muted-light max-w-2xl mx-auto leading-relaxed"
            >
              Fashion, Footwear, Outdoor Gear and Accessories — All Made in Nepal
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-2 sm:mt-4 flex flex-col md:flex-row w-full md:w-auto items-center gap-3"
            >
              <Link to="/products" className="w-full md:w-auto">
                <Button
                  size="lg"
                  variant="accent-soft"
                  className="w-full md:w-auto font-semibold px-8 py-6 text-base rounded-xl shadow-lg shadow-accent/25 transition-all hover:shadow-accent/40 hover:scale-105"
                >
                  Shop Now
                  <ShoppingBag className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/brands" className="w-full md:w-auto">
                <Button
                  size="lg"
                  variant="outline-dark"
                  className="w-full md:w-auto px-8 py-6 text-base rounded-xl"
                >
                  Explore Brands
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="relative z-10 flex justify-center pb-6 sm:pb-8"
      >
        <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 text-white/40 animate-bounce" />
      </motion.div>

      <div className="absolute bottom-16 left-0 right-0 z-10 flex justify-center gap-2 sm:bottom-20">
        {heroImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImage(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === currentImage ? 'w-8 bg-accent' : 'w-1.5 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

const FeaturedBrandsCarousel = () => {
  const featuredBrands = getFeaturedBrands()

  return (
    <section className="relative z-10 border-t border-white/5 bg-primary/95 py-10 sm:py-14">
      <div className="container-narrow">
        <p className="text-center text-xs text-white/40 uppercase tracking-widest mb-5 sm:mb-6">
          Featured Nepali Brands
        </p>
        <div className="flex items-center gap-8 sm:gap-10 overflow-hidden mask-edges">
          <motion.div
            className="flex items-center gap-8 sm:gap-10"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
          >
            {[...featuredBrands, ...featuredBrands].map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="flex-shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-xl bg-white/5 border border-white/10 p-2 sm:p-3 flex items-center justify-center backdrop-blur-sm"
              >
                <img
                  src={brand.logo || `https://placehold.co/80x80/1E293B/6366F1?text=${encodeURIComponent(brand.name.charAt(0))}`}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const StatCard = ({ icon: Icon, value, label, animate }: { icon: React.ElementType; value: string; label: string; animate: boolean }) => {
  const [count, setCount] = useState(0)

  const numericValue = parseInt(value.replace(/[^0-9]/g, ''))
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!animate) return
    setCount(0)
    let current = 0
    const duration = 2000
    const steps = 60
    const increment = numericValue / steps

    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [animate, numericValue])

  return (
    <motion.div
      variants={fadeUp}
      className="flex flex-col items-center text-center text-white"
    >
      <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center mb-3">
        <Icon className="h-6 w-6 text-accent" />
      </div>
      <span className="heading-h2 lg:heading-h1">{count}{suffix}</span>
      <span className="text-sm text-muted-light mt-1">{label}</span>
    </motion.div>
  )
}

const PlatformStats = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="section-padding bg-primary">
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <StatCard icon={Store} value="24+" label="Nepali Brands" animate={isInView} />
          <StatCard icon={Package} value="150+" label="Products" animate={isInView} />
          <StatCard icon={MapPin} value="100%" label="Made in Nepal" animate={isInView} />
          <StatCard icon={Users} value="5000+" label="Happy Customers" animate={isInView} />
        </motion.div>
      </div>
    </section>
  )
}

const FeaturedBrandsSection = () => {
  const featuredBrands = getFeaturedBrands()

  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-3">
              <div className="h-0.5 w-8 bg-accent" />
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                Curated Selection
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="heading-h2 text-foreground"
            >
              Featured Brands
            </motion.h2>
          </div>
          <motion.div variants={fadeUp}>
            <Link
              to="/brands"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent transition-colors group"
            >
              View All
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="relative"
        >
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent -mx-4 px-4 snap-x snap-mandatory">
            {featuredBrands.map((brand, idx) => (
              <motion.div key={brand.id} variants={scaleIn} custom={idx}>
                <Link
                  to={`/brands/${brand.slug}`}
                  className="group flex-shrink-0 w-44 sm:w-48 snap-start"
                >
                  <div className="relative rounded-xl border border-border bg-surface p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="h-16 flex items-center justify-center mb-4">
                      <img
                        src={brand.logo || `https://placehold.co/120x60/FAFAFA/1F2937?text=${encodeURIComponent(brand.name)}`}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-center text-foreground group-hover:text-accent transition-colors truncate">
                      {brand.name}
                    </h3>
                    {brand.category && (
                      <div className="mt-2 flex justify-center">
                        <Badge variant="default" className="text-[10px] uppercase tracking-wider">
                          {brand.category}
                        </Badge>
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="absolute right-0 top-0 bottom-4 w-16 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mt-6 text-center sm:hidden"
        >
          <Link
            to="/brands"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent transition-colors"
          >
            View All Brands
            <ChevronRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

const GrowthChartSection = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const brandData = [12, 16, 20, 22, 26, 28]
  const productData = [35, 60, 90, 120, 150, 175]
  const orderData = [25, 45, 75, 115, 155, 200]
  const maxValue = Math.max(...brandData, ...productData, ...orderData)

  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
            <BarChart3 className="h-5 w-5 text-accent" />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Our Numbers
            </span>
            <BarChart3 className="h-5 w-5 text-accent" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-h2 text-foreground"
          >
            Platform Growth
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 text-muted max-w-md mx-auto"
          >
            Month-over-month growth across our marketplace
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="bg-background rounded-xl border border-border p-6 md:p-8"
        >
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-accent" />
              <span className="text-xs text-muted font-medium">Brands</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-info" />
              <span className="text-xs text-muted font-medium">Products</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-success" />
              <span className="text-xs text-muted font-medium">Orders</span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 md:gap-4 h-52">
            {months.map((month, i) => {
              const brandHeight = (brandData[i] / maxValue) * 100
              const productHeight = (productData[i] / maxValue) * 100
              const orderHeight = (orderData[i] / maxValue) * 100
              return (
                <div key={month} className="flex-1 flex flex-col items-center">
                  <div className="flex items-end gap-1 w-full justify-center h-52">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${brandHeight}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                      className="w-2.5 md:w-3.5 bg-accent rounded-t-md"
                    />
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${productHeight}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 + 0.1, ease: 'easeOut' }}
                      className="w-2.5 md:w-3.5 bg-info rounded-t-md"
                    />
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${orderHeight}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 + 0.2, ease: 'easeOut' }}
                      className="w-2.5 md:w-3.5 bg-success rounded-t-md"
                    />
                  </div>
                  <span className="text-xs text-muted mt-3">{month}</span>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const BestSellersSection = () => {
  const bestSellers = getBestSellers()

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
            <div className="h-0.5 w-8 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Trending Now
            </span>
            <div className="h-0.5 w-8 bg-accent" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-h2 text-foreground"
          >
            Best Sellers
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 text-muted max-w-md mx-auto"
          >
            The most loved products from Nepal, chosen by our community
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        >
          {bestSellers.slice(0, 8).map((product, idx) => (
            <motion.div key={product.id} variants={fadeUp} custom={idx}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mt-12 text-center"
        >
          <Link to="/products?sort=best-selling">
            <Button
              variant="outline"
              className="px-8 py-5 rounded-xl"
            >
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

const TrendingBrandsSection = () => {
  const trendingBrands = brands.slice(0, 6)

  return (
    <section className="section-padding bg-gradient-to-br from-accent-light/40 to-surface">
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
            <div className="h-0.5 w-8 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Popular Now
            </span>
            <div className="h-0.5 w-8 bg-accent" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-h2 text-foreground"
          >
            Trending Brands
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 text-muted max-w-md mx-auto"
          >
            The most sought-after Nepali brands this season
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {trendingBrands.map((brand, idx) => (
            <motion.div key={brand.id} variants={fadeUp} custom={idx}>
              <Link
                to={`/brands/${brand.slug}`}
                className="group relative block rounded-xl border border-border bg-surface p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute -top-2.5 -right-2.5">
                  <Badge className="bg-gradient-to-r from-accent to-accent-hover text-white text-[10px] px-2.5 py-0.5 border-0">
                    TRENDING
                  </Badge>
                </div>
                <div className="h-16 flex items-center justify-center mb-4">
                  <img
                    src={brand.logo || `https://placehold.co/120x60/FAFAFA/1F2937?text=${encodeURIComponent(brand.name)}`}
                    alt={brand.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <h3 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {brand.name}
                </h3>
                <p className="text-xs text-muted mt-1 capitalize">{brand.category}</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const MadeInNepalSection = () => (
  <section className="relative overflow-hidden bg-primary section-padding">
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 25px 25px, white 1px, transparent 0)',
        backgroundSize: '50px 50px',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent" />

    <div className="relative z-10 container-narrow">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
            <Mountain className="h-5 w-5 text-accent" />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Heritage Collection
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-h1 text-white"
          >
            Proudly{' '}
            <span className="bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
              Made in Nepal
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg text-muted-light leading-relaxed max-w-lg"
          >
            Every product supports local artisans and craftspeople. From the
            streets of Kathmandu to the peaks of the Himalayas — authentic
            quality, rooted in tradition.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Check className="h-5 w-5 text-accent" />
              </div>
              <span className="text-muted-light text-sm">Handcrafted Quality</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Check className="h-5 w-5 text-accent" />
              </div>
              <span className="text-muted-light text-sm">Fair Trade Practices</span>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8">
            <Link to="/products?sustainable=true">
              <Button variant="accent-soft" className="font-semibold px-8 py-5 text-base rounded-xl shadow-lg shadow-accent/20">
                Explore Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="relative hidden md:block"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent-hover/5 border border-white/10">
            <img
              src="https://placehold.co/800x600/0F172A/F59E0B?text=Proudly+Made+in+Nepal&font=source-sans-pro"
              alt="Made in Nepal"
              className="w-full h-full object-cover mix-blend-luminosity opacity-80"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </div>
  </section>
)

const categories = [
  {
    name: 'Footwear',
    slug: 'footwear',
    icon: ShoppingBag,
    count: '120+ Products',
    gradient: 'from-blue-600/20 to-blue-600/5',
    border: 'border-blue-600/10',
    iconBg: 'bg-blue-600/10 text-blue-500',
  },
  {
    name: 'Outdoor',
    slug: 'outdoor',
    icon: Mountain,
    count: '85+ Products',
    gradient: 'from-emerald-600/20 to-emerald-600/5',
    border: 'border-emerald-600/10',
    iconBg: 'bg-emerald-600/10 text-emerald-500',
  },
  {
    name: 'Clothing',
    slug: 'clothing',
    icon: ShoppingBag,
    count: '200+ Products',
    gradient: 'from-purple-600/20 to-purple-600/5',
    border: 'border-purple-600/10',
    iconBg: 'bg-purple-600/10 text-purple-500',
  },
  {
    name: 'Sustainable',
    slug: 'sustainable',
    icon: Leaf,
    count: '60+ Products',
    gradient: 'from-amber-600/20 to-amber-600/5',
    border: 'border-amber-600/10',
    iconBg: 'bg-amber-600/10 text-amber-500',
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    icon: Award,
    count: '95+ Products',
    gradient: 'from-rose-600/20 to-rose-600/5',
    border: 'border-rose-600/10',
    iconBg: 'bg-rose-600/10 text-rose-500',
  },
]

const CategoryShowcase = () => (
  <section className="section-padding bg-surface">
    <div className="container-narrow">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="text-center mb-14"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
          <div className="h-0.5 w-8 bg-accent" />
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Browse By
          </span>
          <div className="h-0.5 w-8 bg-accent" />
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="heading-h2 text-foreground"
        >
          Shop by Category
        </motion.h2>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5"
      >
        {categories.map((cat, idx) => {
          const Icon = cat.icon
          return (
            <motion.div key={cat.slug} variants={scaleIn} custom={idx}>
              <Link
                to={`/products?category=${cat.slug}`}
                className={`group relative flex flex-col items-center justify-center rounded-2xl border ${cat.border} bg-gradient-to-br ${cat.gradient} p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg`}
              >
                <div
                  className={`h-14 w-14 rounded-xl ${cat.iconBg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs text-muted">{cat.count}</p>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-medium text-accent flex items-center gap-1">
                    Shop Now <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  </section>
)

const SustainableSection = () => {
  const sustainableProducts = products.filter((p) => p.sustainability)

  return (
    <section className="section-padding bg-gradient-to-br from-success-light/80 to-surface">
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
            <Leaf className="h-5 w-5 text-success" />
            <span className="text-success text-sm font-semibold tracking-widest uppercase">
              Eco-Conscious
            </span>
            <Leaf className="h-5 w-5 text-success" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-h2 text-foreground"
          >
            Sustainable Fashion
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 text-muted max-w-lg mx-auto"
          >
            Ethically sourced, handmade with love for both people and the planet
          </motion.p>
        </motion.div>

        {sustainableProducts.length > 0 ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            {sustainableProducts.slice(0, 4).map((product, idx) => (
              <motion.div key={product.id} variants={fadeUp} custom={idx}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-16">
            <div className="h-16 w-16 rounded-full bg-success-light flex items-center justify-center mx-auto mb-4">
              <Leaf className="h-8 w-8 text-success" />
            </div>
            <p className="text-muted">Sustainable products coming soon.</p>
          </div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mt-12 text-center"
        >
          <Link to="/products?sustainable=true">
            <Button variant="success" className="px-8 py-5 rounded-xl shadow-lg shadow-success/20">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

const exploreLinks = [
  {
    title: 'Shop Products',
    desc: 'Browse our curated collection of authentic Nepali products.',
    icon: ShoppingBag,
    link: '/products',
    gradient: 'from-amber-500/10 to-amber-500/5',
    border: 'border-amber-500/20',
    iconBg: 'bg-amber-500/10 text-amber-600',
    hover: 'hover:border-amber-500/40 hover:shadow-amber-500/10',
  },
  {
    title: 'Discover Brands',
    desc: 'Explore the stories behind Nepal finest brands.',
    icon: Store,
    link: '/brands',
    gradient: 'from-blue-500/10 to-blue-500/5',
    border: 'border-blue-500/20',
    iconBg: 'bg-blue-500/10 text-blue-600',
    hover: 'hover:border-blue-500/40 hover:shadow-blue-500/10',
  },
  {
    title: 'Sell on NepaHub',
    desc: 'Join our marketplace and reach customers worldwide.',
    icon: TrendingUp,
    link: '/sell',
    gradient: 'from-emerald-500/10 to-emerald-500/5',
    border: 'border-emerald-500/20',
    iconBg: 'bg-emerald-500/10 text-emerald-600',
    hover: 'hover:border-emerald-500/40 hover:shadow-emerald-500/10',
  },
  {
    title: 'Fashion Journal',
    desc: 'Read stories about Nepali fashion and craftsmanship.',
    icon: Pen,
    link: '/journal',
    gradient: 'from-purple-500/10 to-purple-500/5',
    border: 'border-purple-500/20',
    iconBg: 'bg-purple-500/10 text-purple-600',
    hover: 'hover:border-purple-500/40 hover:shadow-purple-500/10',
  },
]

const ExploreMarketplace = () => (
  <section className="section-padding bg-surface">
    <div className="container-narrow">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="text-center mb-14"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
          <div className="h-0.5 w-8 bg-accent" />
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Navigate
          </span>
          <div className="h-0.5 w-8 bg-accent" />
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="heading-h2 text-foreground"
        >
          Explore Marketplace
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-3 text-muted max-w-md mx-auto"
        >
          Everything you need in one place
        </motion.p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {exploreLinks.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div key={item.title} variants={fadeUp} custom={idx}>
              <Link
                to={item.link}
                className={`group block rounded-2xl border ${item.border} bg-gradient-to-br ${item.gradient} p-8 text-center transition-all duration-300 ${item.hover} hover:-translate-y-1 hover:shadow-lg`}
              >
                <div
                  className={`h-14 w-14 rounded-xl ${item.iconBg} flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="heading-h4 text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-5 flex items-center justify-center gap-1 text-sm font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore Now <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  </section>
)

const BrandLogosBar = () => (
  <section className="section-padding bg-surface border-y border-border overflow-hidden">
    <div className="container-narrow">
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center text-xs text-muted uppercase tracking-widest mb-8"
      >
        Trusted by Nepals Best Brands
      </motion.p>
    </div>
    <div className="relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex items-center gap-16"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 40, ease: [0.25, 0.25, 0.75, 0.75] as const }}
      >
        {[...brands, ...brands, ...brands].map((brand, idx) => (
          <div
            key={`${brand.id}-${idx}`}
            className="flex-shrink-0 h-12 flex items-center opacity-40 hover:opacity-70 transition-opacity"
          >
            <img
              src={
                brand.logo || `https://placehold.co/120x48/FAFAFA/1F2937?text=${encodeURIComponent(brand.name.substring(0, 8))}`
              }
              alt={brand.name}
              className="h-full w-auto object-contain grayscale"
            />
          </div>
        ))}
      </motion.div>
    </div>
  </section>
)

const testimonials = [
  {
    quote:
      'The quality of the pashmina shawl I ordered is incredible. You can feel the craftsmanship in every thread. Shipping was fast too.',
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    avatar: 'https://placehold.co/60x60/6366F1/FFFFFF?text=PS',
  },
  {
    quote:
      'I love that I can support Nepali artisans directly. The hiking boots are comfortable and durable perfect for the trails.',
    name: 'Alex Chen',
    location: 'Portland, USA',
    rating: 5,
    avatar: 'https://placehold.co/60x60/F59E0B/FFFFFF?text=AC',
  },
  {
    quote:
      'NepaHub makes discovering authentic Nepali fashion so easy. My dhaka top gets compliments everywhere I go!',
    name: 'Sophia Thapa',
    location: 'Kathmandu, Nepal',
    rating: 5,
    avatar: 'https://placehold.co/60x60/10B981/FFFFFF?text=ST',
  },
  {
    quote:
      'A beautiful platform showcasing the best of Nepal. The sustainable collection aligns perfectly with my values.',
    name: 'Emma Williams',
    location: 'London, UK',
    rating: 5,
    avatar: 'https://placehold.co/60x60/8B5CF6/FFFFFF?text=EW',
  },
]

const TestimonialsSection = () => (
  <section className="section-padding bg-background">
    <div className="container-narrow">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="text-center mb-14"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-3">
          <div className="h-0.5 w-8 bg-accent" />
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <div className="h-0.5 w-8 bg-accent" />
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="heading-h2 text-foreground"
        >
          What Our Customers Say
        </motion.h2>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            variants={fadeUp}
            custom={idx}
            className="relative bg-surface rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-accent text-accent"
                />
              ))}
            </div>
            <p className="text-muted text-sm leading-relaxed mb-6">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-auto">
              <img
                src={t.avatar}
                alt={t.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-light">{t.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

const NewsletterSection = () => (
  <section className="section-padding bg-surface">
    <div className="container-narrow">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-hover px-6 py-16 md:py-20 md:px-16"
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25px 25px, white 1px, transparent 0)',
            backgroundSize: '50px 50px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <motion.div variants={fadeUp}>
            <Mail className="h-8 w-8 text-accent mx-auto mb-4" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-h2 text-white"
          >
            Stay in Style
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-muted-light text-lg max-w-md mx-auto"
          >
            Get updates on new arrivals, exclusive offers, and Nepali fashion
            stories
          </motion.p>

          <motion.form
            variants={fadeUp}
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
          >
            <div className="relative flex-1 w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-muted-light focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all outline-none"
              />
            </div>
            <Button
              type="submit"
              variant="accent-soft"
              className="w-full sm:w-auto font-semibold px-6 py-3.5 rounded-xl"
            >
              Subscribe
            </Button>
          </motion.form>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-xs text-muted-light"
          >
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </motion.p>
        </div>
      </motion.div>
    </div>
  </section>
)

const trustItems = [
  { icon: Truck, label: 'Free Shipping', desc: 'On orders over $50' },
  { icon: Shield, label: 'Secure Payment', desc: '256-bit encryption' },
  { icon: Award, label: 'Authentic Products', desc: '100% genuine goods' },
  { icon: Check, label: 'Easy Returns', desc: '30-day return policy' },
]

const TrustBadges = () => (
  <section className="section-padding bg-background border-t border-border">
    <div className="container-narrow">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        {trustItems.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.label}
              variants={fadeUp}
              custom={idx}
              className="flex flex-col items-center text-center"
            >
              <div className="h-14 w-14 rounded-xl bg-surface border border-border shadow-sm flex items-center justify-center mb-4">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">
                {item.label}
              </h4>
              <p className="mt-1 text-xs text-muted-light">{item.desc}</p>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  </section>
)

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <FeaturedBrandsCarousel />
      <PlatformStats />
      <FeaturedBrandsSection />
      <GrowthChartSection />
      <CategoryShowcase />
      <BestSellersSection />
      <TrendingBrandsSection />
      <MadeInNepalSection />
      <SustainableSection />
      <ExploreMarketplace />
      <TestimonialsSection />
      <BrandLogosBar />
      <NewsletterSection />
      <TrustBadges />
    </PageTransition>
  )
}
