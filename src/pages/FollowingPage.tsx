import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ArrowRight, X, ShoppingBag, UserMinus } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import ProductCard from '@/components/product/ProductCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/context/StoreContext'
import { brands } from '@/data/brands'
import { getProductsByBrand } from '@/data/products'

export default function FollowingPage() {
  const { followedBrands, toggleFollowBrand } = useStore()
  const [confirmUnfollow, setConfirmUnfollow] = useState<string | null>(null)

  const followedBrandData = brands.filter((b) => followedBrands.includes(b.slug))

  const handleUnfollow = (brandSlug: string) => {
    if (confirmUnfollow === brandSlug) {
      toggleFollowBrand(brandSlug)
      setConfirmUnfollow(null)
    } else {
      setConfirmUnfollow(brandSlug)
      setTimeout(() => setConfirmUnfollow(null), 3000)
    }
  }

  if (followedBrandData.length === 0) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-rose-50 mb-6">
              <Heart className="h-10 w-10 text-rose-400" />
            </div>
            <h1 className="heading-h2 text-primary">Brands You Follow</h1>
            <p className="mt-2 text-gray-500 max-w-md">
              Follow brands to see their latest products here. Discover Nepali brands and stay updated with their newest collections.
            </p>
            <Link to="/brands">
              <Button variant="accent-soft" className="mt-6">
                Discover Brands
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="heading-h1 text-primary">Brands You Follow</h1>
            <p className="text-gray-500 mt-1">{followedBrandData.length} brand{followedBrandData.length !== 1 ? 's' : ''} followed</p>
          </div>
          <Link to="/brands">
            <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-1.5">
              <ShoppingBag className="h-4 w-4" />
              Discover More
            </Button>
          </Link>
        </div>

        <div className="space-y-10">
          {followedBrandData.map((brand, idx) => {
            const products = getProductsByBrand(brand.slug)
            return (
              <motion.section
                key={brand.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                      <img src={brand.logo} alt={brand.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <Link
                        to={`/brands/${brand.slug}`}
                        className="heading-h3 text-primary hover:text-accent transition-colors"
                      >
                        {brand.name}
                      </Link>
                      <p className="text-xs text-gray-400">{products.length} product{products.length !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/brands/${brand.slug}`}>
                      <Button variant="ghost" size="sm" className="text-xs text-accent hover:text-accent-hover hover:bg-amber-50">
                        View Brand
                        <ArrowRight className="ml-1 h-3.5 w-3.5" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUnfollow(brand.slug)}
                      className={`text-xs transition-all ${
                        confirmUnfollow === brand.slug
                          ? 'border-red-300 bg-red-50 text-red-600 hover:bg-red-100'
                          : 'border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-200'
                      }`}
                    >
                      {confirmUnfollow === brand.slug ? (
                        <span className="flex items-center gap-1">
                          <X className="h-3.5 w-3.5" />
                          Confirm?
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <UserMinus className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">Unfollow</span>
                        </span>
                      )}
                    </Button>
                  </div>
                </div>

                {products.length === 0 ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <ShoppingBag className="mx-auto h-10 w-10 text-gray-300 mb-2" />
                      <p className="text-sm text-gray-500">No products available from this brand yet</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="relative">
                    <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory">
                      {products.slice(0, 6).map((product, pIdx) => (
                        <div key={product.id} className="min-w-[220px] max-w-[220px] snap-start">
                          <ProductCard product={product} layout="grid" index={pIdx} />
                        </div>
                      ))}
                    </div>
                    <div className="absolute right-0 top-0 bottom-2 w-12 bg-gradient-to-l from-[#F8FAFC] to-transparent pointer-events-none" />
                  </div>
                )}
              </motion.section>
            )
          })}
        </div>
      </div>
    </PageTransition>
  )
}
