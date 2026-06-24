import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Globe, MessageCircle, Camera, Quote, Package, Star, ArrowRight, Award, Leaf, Shield, Check, TrendingUp, Clock, Heart, Users } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import ProductCard from '@/components/product/ProductCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { getEnrichedBrandBySlug } from '@/data/brands'
import { TRUST_BADGE_LABELS, type TrustBadgeType } from '@/types'
import { getProductsByBrand } from '@/data/products'
import { getReviewsByProduct } from '@/data/reviews'
import { cn } from '@/lib/utils'
import type { Brand, Product, Review } from '@/types'

const categoryConfig: Record<string, { label: string; gradient: string; accent: string }> = {
  footwear: { label: 'Footwear', gradient: 'from-amber-900/70 to-amber-700/20', accent: 'bg-amber-100 text-amber-800' },
  outdoor: { label: 'Outdoor', gradient: 'from-emerald-900/70 to-emerald-700/20', accent: 'bg-emerald-100 text-emerald-800' },
  clothing: { label: 'Clothing', gradient: 'from-indigo-900/70 to-indigo-700/20', accent: 'bg-indigo-100 text-indigo-800' },
  sustainable: { label: 'Sustainable', gradient: 'from-teal-900/70 to-teal-700/20', accent: 'bg-teal-100 text-teal-800' },
  accessories: { label: 'Accessories', gradient: 'from-rose-900/70 to-rose-700/20', accent: 'bg-rose-100 text-rose-800' },
}

export default function BrandProfilePage() {
  const { slug } = useParams<{ slug: string }>()
  const [brand, setBrand] = useState<Brand | undefined>(() => getEnrichedBrandBySlug(slug || ''))
  const [products, setProducts] = useState<Product[]>(() => brand ? getProductsByBrand(brand.id) : [])
  const [selectedImage, setSelectedImage] = useState(0)
  const [brandReviews, setBrandReviews] = useState<Review[]>(() => {
    if (!brand) return []
    const brandProds = getProductsByBrand(brand.id)
    return brandProds.flatMap((p) => getReviewsByProduct(p.slug))
  })

  if (!brand) {
    return (
      <PageTransition>
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
          <div className="mb-6 text-8xl font-bold text-neutral-200">404</div>
          <h1 className="mb-2 heading-h1 text-neutral-900">Brand Not Found</h1>
          <p className="mb-8 text-neutral-500">The brand you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link to="/brands">Browse Brands</Link>
          </Button>
        </div>
      </PageTransition>
    )
  }

  const config = categoryConfig[brand.category] || categoryConfig.accessories
  const discount = 0

  return (
    <PageTransition>
      <div>
        <div className="relative h-48 overflow-hidden md:h-72 lg:h-96">
          <img
            src={brand.coverImage}
            alt={`${brand.name} cover`}
            className="h-full w-full object-cover"
          />
          <div className={cn('absolute inset-0 bg-gradient-to-t', config.gradient)} />
        </div>

        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative -mt-16 flex flex-col items-center text-center md:-mt-20 md:flex-row md:items-end md:gap-6 md:text-left"
          >
            <div className="h-24 w-24 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl md:h-32 md:w-32">
              <img src={brand.logo} alt={`${brand.name} logo`} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 flex-1 md:mt-0 md:pb-2">
              <div className="flex flex-col items-center gap-2 md:flex-row md:items-center md:gap-3">
                <h1 className="heading-h1 text-white drop-shadow-sm">
                  {brand.name}
                </h1>
                <Badge className={cn('text-xs capitalize', config.accent)}>
                  {config.label}
                </Badge>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm text-white/80 md:justify-start">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  Founded {brand.foundedYear}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {brand.origin}
                </span>
                <span className="flex items-center gap-1.5">
                  <Package className="h-4 w-4" />
                  {brand.productCount} Products
                </span>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="mb-4 heading-h2 text-neutral-900">Our Story</h2>
                <p className="leading-relaxed text-neutral-600">{brand.story}</p>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="rounded-xl border border-neutral-100 bg-gradient-to-br from-neutral-50 to-white p-6">
                  <div className="flex items-start gap-3">
                    <Quote className="mt-1 h-6 w-6 shrink-0 text-neutral-300" />
                    <div>
                      <h3 className="text-sm font-bold text-neutral-900">Our Mission</h3>
                      <p className="mt-2 italic leading-relaxed text-neutral-600">{brand.mission}</p>
                    </div>
                  </div>
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-xl border border-neutral-100 bg-white p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-100">
                    <span className="text-lg font-bold text-neutral-500">
                      {brand.founderName.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-neutral-900">{brand.founderName}, Founder</p>
                    <p className="mt-2 italic leading-relaxed text-neutral-600">
                      "{brand.founderMessage}"
                    </p>
                  </div>
                </div>
              </motion.section>

              {products.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="heading-h2 text-neutral-900">
                      Products ({products.length})
                    </h2>
                    <Button asChild variant="outline" size="sm" className="gap-1.5">
                      <Link to={`/products?brand=${brand.slug}`}>
                        View All <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {products.slice(0, 6).map((product, i) => (
                      <ProductCard key={product.id} product={product} index={i} />
                    ))}
                  </div>
                  {products.length > 6 && (
                    <div className="mt-6 text-center">
                      <Button asChild variant="outline" className="gap-2">
                        <Link to={`/products?brand=${brand.slug}`}>
                          See All {products.length} Products <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </motion.section>
              )}

              {brand.images.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <h2 className="mb-4 heading-h2 text-neutral-900">Gallery</h2>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {brand.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100"
                      >
                        <img
                          src={img}
                          alt={`${brand.name} ${i + 1}`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </motion.section>
              )}

              {brandReviews.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <h2 className="mb-4 heading-h2 text-neutral-900">
                    Customer Reviews ({brandReviews.length})
                  </h2>
                  <div className="space-y-3">
                    {brandReviews.slice(0, 4).map((review) => {
                      const reviewProduct = products.find((p) => p.slug === review.productId)
                      return (
                        <div
                          key={review.id}
                          className="rounded-xl border border-neutral-100 bg-white p-4 transition-shadow hover:shadow-sm"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <img
                                src={review.userAvatar}
                                alt={review.userName}
                                className="h-9 w-9 rounded-full object-cover ring-2 ring-neutral-100"
                              />
                              <div>
                                <p className="text-sm font-semibold text-neutral-900">{review.userName}</p>
                                <div className="mt-0.5 flex items-center gap-0.5">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      className={cn(
                                        'h-3 w-3',
                                        i < review.rating
                                          ? 'fill-amber-400 text-amber-400'
                                          : 'fill-neutral-200 text-neutral-200'
                                      )}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                            {reviewProduct && (
                              <Link
                                to={`/products/${reviewProduct.slug}`}
                                className="text-xs text-neutral-400 hover:text-neutral-900 transition-colors truncate max-w-[140px] text-right"
                              >
                                on {reviewProduct.name}
                              </Link>
                            )}
                          </div>
                          {review.title && (
                            <h4 className="mt-2 text-sm font-semibold text-neutral-900">{review.title}</h4>
                          )}
                          <p className="mt-1 text-sm leading-relaxed text-neutral-600 line-clamp-2">
                            {review.comment}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </motion.section>
              )}
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-xl border border-neutral-100 bg-white p-6"
              >
                <h3 className="heading-h4 text-neutral-900 uppercase tracking-wider">Brand Info</h3>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Category</span>
                    <span className="font-medium capitalize text-neutral-900">{config.label}</span>
                  </li>
                  <li className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Founded</span>
                    <span className="font-medium text-neutral-900">{brand.foundedYear}</span>
                  </li>
                  <li className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Origin</span>
                    <span className="font-medium text-neutral-900">{brand.origin}</span>
                  </li>
                  <li className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Products</span>
                    <span className="font-medium text-neutral-900">{brand.productCount}</span>
                  </li>
                  <li className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Sustainability</span>
                    <Badge
                      variant={brand.sustainability ? 'success' : 'outline'}
                      className="text-[11px]"
                    >
                      {brand.sustainability ? 'Yes' : 'Standard'}
                    </Badge>
                  </li>
                </ul>
              </motion.div>

              {Object.values(brand.socialLinks).some(Boolean) && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="rounded-xl border border-neutral-100 bg-white p-6"
                >
                  <h3 className="heading-h4 text-neutral-900 uppercase tracking-wider">Follow Us</h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {brand.socialLinks.instagram && (
                      <a
                        href={brand.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-pink-50 hover:border-pink-200 hover:text-pink-600"
                      >
                        <Camera className="h-4 w-4" />
                        Instagram
                      </a>
                    )}
                    {brand.socialLinks.facebook && (
                      <a
                        href={brand.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Facebook
                      </a>
                    )}
                    {brand.socialLinks.website && (
                      <a
                        href={brand.socialLinks.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:border-neutral-400"
                      >
                        <Globe className="h-4 w-4" />
                        Website
                      </a>
                    )}
                  </div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="rounded-xl border border-neutral-100 bg-gradient-to-br from-neutral-50 to-white p-6"
              >
                <h3 className="heading-h4 text-neutral-900 uppercase tracking-wider">Description</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{brand.description}</p>
              </motion.div>
            </div>
          </div>

          <div className="mt-16 space-y-16">
            {brand.trustBadges && brand.trustBadges.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-6 heading-h2 text-neutral-900">Trust & Recognition</h2>
                <div className="flex flex-wrap gap-3">
                  {brand.trustBadges.map((badge) => {
                    const badgeStyles: Record<string, { bg: string; icon: any; text: string }> = {
                      'verified-nepali': { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700', icon: Shield },
                      'handcrafted': { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700', icon: Heart },
                      'sustainable': { bg: 'bg-green-50 border-green-200', text: 'text-green-700', icon: Leaf },
                      'export-quality': { bg: 'bg-purple-50 border-purple-200', text: 'text-purple-700', icon: Award },
                      'authentic': { bg: 'bg-orange-50 border-orange-200', text: 'text-orange-700', icon: Check },
                    }
                    const style = badgeStyles[badge] || badgeStyles['authentic']
                    const Icon = style.icon
                    return (
                      <div
                        key={badge}
                        className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 ${style.bg}`}
                      >
                        <Icon className={`h-4 w-4 ${style.text}`} />
                        <span className={`text-sm font-medium ${style.text}`}>
                          {TRUST_BADGE_LABELS[badge as TrustBadgeType] || badge}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </motion.section>
            )}

            {brand.timeline && brand.timeline.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-6 heading-h2 text-neutral-900">Brand Timeline</h2>
                <div className="relative pl-8 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-neutral-200">
                  {brand.timeline.map((milestone, i) => (
                    <div key={i} className="relative pb-8 last:pb-0">
                      <div className="absolute -left-8 mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-amber-200 bg-white">
                        <div className="h-2 w-2 rounded-full bg-amber-500" />
                      </div>
                      <span className="inline-block rounded-full bg-amber-50 px-3 py-0.5 text-xs font-bold text-amber-700">
                        {milestone.year}
                      </span>
                      <h4 className="mt-2 text-sm font-semibold text-neutral-900">{milestone.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{milestone.description}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {brand.manufacturing && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-4 heading-h2 text-neutral-900">Manufacturing Process</h2>
                <div className="rounded-xl border border-neutral-100 bg-white p-6">
                  <div className="flex items-start gap-3">
                    <Package className="mt-0.5 h-5 w-5 shrink-0 text-neutral-400" />
                    <p className="text-sm leading-relaxed text-neutral-600">{brand.manufacturing}</p>
                  </div>
                </div>
              </motion.section>
            )}

            {brand.sustainabilityPractices && brand.sustainabilityPractices.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-6 heading-h2 text-neutral-900">Sustainability Practices</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {brand.sustainabilityPractices.map((practice, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-green-100 bg-green-50/40 p-5"
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-green-100">
                        <Leaf className="h-5 w-5 text-green-600" />
                      </div>
                      <p className="text-sm leading-relaxed text-neutral-700">{practice}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {brand.awards && brand.awards.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-6 heading-h2 text-neutral-900">Awards & Recognition</h2>
                <div className="space-y-3">
                  {brand.awards.map((award, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 rounded-xl border border-neutral-100 bg-white p-4 transition-shadow hover:shadow-sm"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50">
                        <Award className="h-5 w-5 text-amber-500" />
                      </div>
                      <p className="text-sm font-medium text-neutral-700">{award}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {brand.socialImpact && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-4 heading-h2 text-neutral-900">Social Impact</h2>
                <div className="rounded-xl border border-neutral-100 bg-gradient-to-br from-neutral-50 to-white p-6">
                  <div className="flex items-start gap-3">
                    <Heart className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <p className="text-sm leading-relaxed text-neutral-600">{brand.socialImpact}</p>
                  </div>
                </div>
              </motion.section>
            )}
          </div>

          <Separator className="my-12" />

          <div className="pb-12 text-center">
            <Button asChild size="lg" className="gap-2">
              <Link to={`/products?brand=${brand.slug}`}>
                Browse All {brand.name} Products <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
