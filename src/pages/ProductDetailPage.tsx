import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Heart, ShoppingBag, Minus, Plus, ChevronLeft, ChevronRight, Truck, Shield, Leaf, RotateCcw, Check, X } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import ReviewCard from '@/components/product/ReviewCard'
import ProductCard from '@/components/product/ProductCard'
import ShareButton from '@/components/product/ShareButton'
import RecentlyViewed from '@/components/product/RecentlyViewed'
import { useStore } from '@/context/StoreContext'
import { getProductBySlug, getRelatedProducts } from '@/data/products'
import { getReviewsByProduct } from '@/data/reviews'
import { getBrandBySlug } from '@/data/brands'
import { cn } from '@/lib/utils'
import type { Product, Review, Brand } from '@/types'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useState<Review[]>([])
  const [related, setRelated] = useState<Product[]>([])
  const [brand, setBrand] = useState<Brand | null>(null)
  const [addedToCart, setAddedToCart] = useState(false)
  const [imageZoom, setImageZoom] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 })
  const [showSizeGuide, setShowSizeGuide] = useState(false)

  const { addToCart, toggleWishlist, isInWishlist, addRecentlyViewed, recentlyViewed } = useStore()
  const inWishlist = product ? isInWishlist(product.id) : false

  useEffect(() => {
    setLoading(true)
    setSelectedImage(0)
    setQuantity(1)
    setAddedToCart(false)
    setSelectedColor('')
    setSelectedSize('')
    const found = getProductBySlug(slug || '')
    setProduct(found || null)
    if (found) {
      setSelectedColor(found.colors[0]?.name || '')
      setSelectedSize(found.sizes[0] || '')
      setReviews(getReviewsByProduct(found.slug))
      setRelated(getRelatedProducts(found.id, 8))
      setBrand(getBrandBySlug(found.brandId) || null)
      addRecentlyViewed(found)
    }
    setLoading(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  const discount = product?.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  const handleAddToCart = () => {
    if (!product) return
    addToCart(product, quantity, selectedSize, selectedColor)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  if (loading) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="aspect-[4/5] animate-pulse rounded-2xl bg-neutral-200" />
            <div className="space-y-4">
              <div className="h-4 w-24 animate-pulse rounded bg-neutral-200" />
              <div className="h-8 w-3/4 animate-pulse rounded bg-neutral-200" />
              <div className="h-4 w-32 animate-pulse rounded bg-neutral-200" />
              <div className="h-6 w-40 animate-pulse rounded bg-neutral-200" />
              <div className="h-20 w-full animate-pulse rounded bg-neutral-200" />
            </div>
          </div>
        </div>
      </PageTransition>
    )
  }

  if (!product) {
    return (
      <PageTransition>
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
          <div className="mb-6 text-8xl font-bold text-neutral-200">404</div>
          <h1 className="mb-2 text-2xl font-bold font-heading text-neutral-900">Product Not Found</h1>
          <p className="mb-8 text-neutral-500">The product you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link to="/products">Browse Products</Link>
          </Button>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-6">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-neutral-400">
          <Link to="/" className="transition-colors hover:text-neutral-900">Home</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="transition-colors hover:text-neutral-900 capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate text-neutral-600 max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {/* Mobile swipeable gallery */}
            <div className="relative overflow-hidden rounded-2xl md:hidden">
              <div
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
                onScroll={(e) => {
                  const scrollLeft = e.currentTarget.scrollLeft
                  const width = e.currentTarget.clientWidth
                  const idx = Math.round(scrollLeft / width)
                  if (idx >= 0 && idx < product.images.length) setSelectedImage(idx)
                }}
              >
                {product.images.map((img, i) => (
                  <div key={i} className="min-w-full snap-center">
                    <div className="relative aspect-[4/5] bg-neutral-100">
                      <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                    </div>
                  </div>
                ))}
              </div>
              {discount > 0 && (
                <Badge variant="warning" className="absolute top-4 left-4 text-xs z-10">
                  -{discount}%
                </Badge>
              )}
              {product.isNew && (
                <Badge variant="accent" className="absolute top-4 left-4 text-xs z-10">
                  New
                </Badge>
              )}
              <Badge
                variant={product.inStock ? 'success' : 'default'}
                className="absolute top-4 right-4 text-[11px] z-10"
              >
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </Badge>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300',
                      selectedImage === i ? 'w-6 bg-neutral-900' : 'w-1.5 bg-neutral-400/60'
                    )}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop main image with zoom */}
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100 cursor-crosshair hidden md:block"
              onMouseEnter={() => setImageZoom(true)}
              onMouseLeave={() => setImageZoom(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className={cn(
                  'h-full w-full object-cover transition-transform duration-300',
                  imageZoom && 'scale-105'
                )}
                style={imageZoom ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : undefined}
              />
              {discount > 0 && (
                <Badge variant="warning" className="absolute top-4 left-4 text-xs">
                  -{discount}%
                </Badge>
              )}
              {product.isNew && (
                <Badge variant="accent" className="absolute top-4 left-4 text-xs">
                  New
                </Badge>
              )}
              <Badge
                variant={product.inStock ? 'success' : 'default'}
                className="absolute top-4 right-4 text-[11px]"
              >
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </Badge>
            </div>

            {/* Thumbnails */}
            <div className="flex flex-wrap items-center gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    'relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200',
                    selectedImage === i
                      ? 'border-neutral-900 ring-2 ring-neutral-900/20'
                      : 'border-neutral-200 hover:border-neutral-400'
                  )}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              {brand && (
                <Link
                  to={`/brands/${brand.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  <img src={brand.logo} alt={brand.name} className="h-5 w-5 rounded-full object-cover" />
                  {brand.name}
                </Link>
              )}
              <h1 className="mt-2 text-2xl font-bold font-heading text-neutral-900 lg:text-3xl">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < Math.floor(product.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-neutral-200 text-neutral-200'
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-neutral-700">{product.rating.toFixed(1)}</span>
                <span className="text-sm text-neutral-400">({product.reviewCount} reviews)</span>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="heading-h2 text-neutral-900">
                  NPR {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-neutral-400 line-through">
                    NPR {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <Separator />

            {product.colors.length > 0 && (
              <div>
                <p className="mb-3 text-sm font-medium text-neutral-700">
                  Color: <span className="text-neutral-900">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        'relative h-9 w-9 rounded-full border-2 transition-all duration-200',
                        selectedColor === color.name
                          ? 'border-neutral-900 ring-2 ring-neutral-900/20 ring-offset-2'
                          : 'border-neutral-300 hover:border-neutral-500'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                      aria-label={color.name}
                    >
                      {selectedColor === color.name && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <Check className="h-4 w-4 text-white drop-shadow-sm" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes.length > 0 && (
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <p className="text-sm font-medium text-neutral-700">
                    Size: <span className="text-neutral-900">{selectedSize}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(true)}
                    className="text-xs font-medium text-primary underline underline-offset-2 transition-colors hover:text-primary-hover"
                  >
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'flex h-10 min-w-[3rem] items-center justify-center rounded-lg border-2 px-4 text-sm font-medium transition-all duration-200',
                        selectedSize === size
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {showSizeGuide && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4"
                >
                  <div
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => setShowSizeGuide(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-xl"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-lg font-bold font-heading text-neutral-900">Size Guide</h3>
                      <button
                        onClick={() => setShowSizeGuide(false)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="pb-2 pr-4 font-semibold text-neutral-900">Size</th>
                            <th className="pb-2 pr-4 font-semibold text-neutral-900">Chest (in)</th>
                            <th className="pb-2 pr-4 font-semibold text-neutral-900">Waist (in)</th>
                            <th className="pb-2 font-semibold text-neutral-900">Hip (in)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { size: 'XS', chest: '32-34', waist: '26-28', hip: '34-36' },
                            { size: 'S', chest: '34-36', waist: '28-30', hip: '36-38' },
                            { size: 'M', chest: '36-38', waist: '30-32', hip: '38-40' },
                            { size: 'L', chest: '38-40', waist: '32-34', hip: '40-42' },
                            { size: 'XL', chest: '40-42', waist: '34-36', hip: '42-44' },
                            { size: 'XXL', chest: '42-44', waist: '36-38', hip: '44-46' },
                          ].map((row) => (
                            <tr
                              key={row.size}
                              className={cn(
                                'border-b border-border/50 transition-colors',
                                row.size === selectedSize ? 'bg-primary-light/50 font-medium' : ''
                              )}
                            >
                              <td className="py-2 pr-4 text-neutral-900">{row.size}</td>
                              <td className="py-2 pr-4 text-neutral-600">{row.chest}</td>
                              <td className="py-2 pr-4 text-neutral-600">{row.waist}</td>
                              <td className="py-2 text-neutral-600">{row.hip}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-4 text-xs text-neutral-500">
                      Measurements are approximate. For precise sizing, refer to the brand's specific size chart.
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <p className="mb-3 text-sm font-medium text-neutral-700">Quantity</p>
              <div className="flex h-11 w-fit items-center overflow-hidden rounded-lg border border-neutral-200">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="flex h-full w-10 items-center justify-center text-neutral-600 transition-colors hover:bg-neutral-100 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="flex h-full w-12 items-center justify-center text-sm font-semibold text-neutral-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-full w-10 items-center justify-center text-neutral-600 transition-colors hover:bg-neutral-100"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                size="lg"
                className={cn(
                  'flex-1 gap-2 text-base transition-all',
                  addedToCart && 'bg-emerald-600 hover:bg-emerald-600'
                )}
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingBag className="h-5 w-5" />
                {addedToCart ? 'Added to Cart!' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex-1 gap-2"
                onClick={() => toggleWishlist(product)}
              >
                <Heart
                  className={cn(
                    'h-5 w-5 transition-colors',
                    inWishlist ? 'fill-red-500 text-red-500' : ''
                  )}
                />
                {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-neutral-100 bg-neutral-50/50 p-4">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 shrink-0 text-neutral-500" />
                <span className="text-xs text-neutral-600">Free shipping on orders over Rs 5,000</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 shrink-0 text-neutral-500" />
                <span className="text-xs text-neutral-600">7-day easy returns</span>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-4">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-neutral-500" />
                <div>
                  <p className="text-sm font-medium text-neutral-900">Free Delivery</p>
                  <p className="text-xs text-neutral-500">Free delivery on orders over Rs 5,000</p>
                  <p className="mt-0.5 text-xs text-neutral-500">Estimated delivery: 3-5 business days</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs text-neutral-500">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" />
                Premium Quality
              </div>
              <div className="flex items-center gap-1.5">
                <Leaf className="h-4 w-4" />
                {product.sustainability ? 'Sustainable Materials' : 'Standard Materials'}
              </div>
              <ShareButton title={product.name} />
            </div>

            <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">Material</p>
              <p className="mt-1 text-sm text-neutral-900">{product.material}</p>
              {product.sustainability && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-700">
                  <Leaf className="h-3.5 w-3.5" />
                  Made with sustainable practices
                </div>
              )}
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xl font-bold font-heading text-neutral-900">Description</h2>
            <p className="leading-relaxed text-neutral-600">{product.description}</p>

            {product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {brand && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-xl border border-neutral-100 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <img src={brand.logo} alt={brand.name} className="h-12 w-12 rounded-xl object-cover" />
                <div>
                  <h3 className="text-sm font-bold text-neutral-900">{brand.name}</h3>
                  <p className="text-xs text-neutral-500 capitalize">{brand.category}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 line-clamp-3">{brand.story}</p>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <Link to={`/brands/${brand.slug}`}>Visit Brand Store</Link>
              </Button>
            </motion.div>
          )}
        </div>

        {reviews.length > 0 && (
          <>
            <Separator className="my-12" />
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold font-heading text-neutral-900">
                  Customer Reviews ({reviews.length})
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {reviews.slice(0, 4).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </>
        )}

        {related.length > 0 && (
          <>
            <Separator className="my-12" />
            <div>
              <h2 className="mb-6 text-xl font-bold font-heading text-neutral-900">Related Products</h2>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
                {related.map((p, i) => (
                  <div key={p.id} className="min-w-[220px] max-w-[220px] shrink-0">
                    <ProductCard product={p} index={i} />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {recentlyViewed.length > 0 && (
          <>
            <Separator className="my-12" />
            <RecentlyViewed />
          </>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface p-3 flex gap-3 md:hidden">
        <Button
          variant="accent"
          size="lg"
          className="flex-1 gap-2"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingBag className="h-5 w-5" />
          {addedToCart ? 'Added!' : 'Add to Cart'}
        </Button>
        <Button
          variant="primary"
          size="lg"
          className="flex-1 gap-2"
          disabled={!product.inStock}
          onClick={() => {
            if (!product) return
            addToCart(product, quantity, selectedSize, selectedColor)
          }}
        >
          Buy Now
        </Button>
      </div>
    </PageTransition>
  )
}
