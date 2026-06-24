import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shirt, ShoppingBag, Sparkles, ArrowRight, Check, RefreshCw, Footprints, Glasses } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import ProductCard from '@/components/product/ProductCard'
import { useStore } from '@/context/StoreContext'
import { products } from '@/data/products'
import type { Product, ProductColor, OutfitItem } from '@/types'

type Gender = 'male' | 'female' | 'non-binary' | 'prefer-not-to-say' | null
type StylePref = 'classic' | 'modern' | 'sporty' | 'bohemian' | 'minimalist' | null
type Budget = 'budget' | 'mid' | 'premium' | 'luxury' | null

interface QuizState {
  step: number
  gender: Gender
  stylePreference: StylePref
  budget: Budget
  favoriteColors: string[]
}

const genders = [
  { id: 'male' as const, label: 'Male', emoji: '👔' },
  { id: 'female' as const, label: 'Female', emoji: '👗' },
  { id: 'non-binary' as const, label: 'Non-binary', emoji: '✨' },
  { id: 'prefer-not-to-say' as const, label: 'Prefer not to say', emoji: '🤫' },
]

const stylePreferences = [
  { id: 'classic' as const, label: 'Classic & Timeless', desc: 'Clean lines, neutral tones, enduring elegance', color: 'from-indigo-500/20 to-indigo-500/5' },
  { id: 'modern' as const, label: 'Modern & Trendy', desc: 'Bold cuts, current trends, statement pieces', color: 'from-fuchsia-500/20 to-fuchsia-500/5' },
  { id: 'sporty' as const, label: 'Sporty & Active', desc: 'Athletic silhouettes, performance fabrics, energy', color: 'from-emerald-500/20 to-emerald-500/5' },
  { id: 'bohemian' as const, label: 'Bohemian & Free', desc: 'Flowing fabrics, earthy tones, artistic flair', color: 'from-amber-500/20 to-amber-500/5' },
  { id: 'minimalist' as const, label: 'Minimalist & Clean', desc: 'Less is more, monochrome, refined simplicity', color: 'from-slate-500/20 to-slate-500/5' },
]

const budgets = [
  { id: 'budget' as const, label: 'Budget-friendly', desc: 'Under NPR 3,000', emoji: '💰' },
  { id: 'mid' as const, label: 'Mid-range', desc: 'NPR 3,000 - 7,000', emoji: '💎' },
  { id: 'premium' as const, label: 'Premium', desc: 'NPR 7,000 - 15,000', emoji: '👑' },
  { id: 'luxury' as const, label: 'Luxury', desc: 'NPR 15,000+', emoji: '✨' },
]

const colorSwatches = [
  { name: 'Black', hex: '#0F172A' },
  { name: 'White', hex: '#F8FAFC' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Red', hex: '#DC2626' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Brown', hex: '#6B4423' },
  { name: 'Gold', hex: '#F59E0B' },
  { name: 'Green', hex: '#059669' },
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Pink', hex: '#FF69B4' },
  { name: 'Purple', hex: '#7C3AED' },
  { name: 'Grey', hex: '#6B7280' },
]

const stepVariants = {
  enter: { opacity: 0, x: 60 },
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
  exit: { opacity: 0, x: -60, transition: { duration: 0.3 } },
}

function getRecommendations(quiz: QuizState) {
  let filtered = [...products]

  if (quiz.gender && quiz.gender !== 'prefer-not-to-say' && quiz.gender !== 'non-binary') {
    filtered = filtered.filter((p) => p.gender === quiz.gender || p.gender === 'unisex')
  }

  if (quiz.stylePreference === 'classic') {
    filtered = filtered.filter((p: Product) => p.tags.some((t: string) => ['classic', 'formal', 'leather', 'traditional'].includes(t)))
  } else if (quiz.stylePreference === 'modern') {
    filtered = filtered.filter((p: Product) => p.tags.some((t: string) => ['trendy', 'streetwear', 'urban', 'stylish'].includes(t)))
  } else if (quiz.stylePreference === 'sporty') {
    filtered = filtered.filter((p: Product) => p.tags.some((t: string) => ['sports', 'running', 'active', 'training'].includes(t)))
  } else if (quiz.stylePreference === 'bohemian') {
    filtered = filtered.filter((p: Product) => p.tags.some((t: string) => ['traditional', 'handcrafted', 'natural', 'bohemian'].includes(t)))
  } else if (quiz.stylePreference === 'minimalist') {
    filtered = filtered.filter((p: Product) => p.tags.some((t: string) => ['minimalist', 'basics', 'comfort', 'casual'].includes(t)))
  }

  if (quiz.budget === 'budget') {
    filtered = filtered.filter((p: Product) => p.price <= 3000)
  } else if (quiz.budget === 'mid') {
    filtered = filtered.filter((p: Product) => p.price > 3000 && p.price <= 7000)
  } else if (quiz.budget === 'premium') {
    filtered = filtered.filter((p: Product) => p.price > 7000 && p.price <= 15000)
  } else if (quiz.budget === 'luxury') {
    filtered = filtered.filter((p: Product) => p.price > 15000)
  }

  if (quiz.favoriteColors.length > 0) {
    filtered = filtered.filter((p: Product) =>
      p.colors.some((c: ProductColor) =>
        quiz.favoriteColors.some((fc: string) => c.name.toLowerCase().includes(fc.toLowerCase()))
      )
    )
  }

  return filtered.sort(() => Math.random() - 0.5).slice(0, 8)
}

export default function StyleQuizPage() {
  const { outfitBuilder, setOutfitItem, clearOutfit } = useStore()

  const [quiz, setQuiz] = useState<QuizState>({
    step: 0,
    gender: null,
    stylePreference: null,
    budget: null,
    favoriteColors: [],
  })
  const [completed, setCompleted] = useState(false)
  const [recommendations, setRecommendations] = useState<typeof products>([])
  const [builderSlot, setBuilderSlot] = useState<'shoes' | 'tops' | 'bottoms' | 'accessories' | null>(null)

  const totalSteps = 4

  const updateQuiz = (key: keyof QuizState, value: unknown) => {
    setQuiz((prev) => ({ ...prev, [key]: value }))
  }

  const nextStep = () => {
    if (quiz.step < totalSteps - 1) {
      setQuiz((prev) => ({ ...prev, step: prev.step + 1 }))
    } else {
      setRecommendations(getRecommendations(quiz))
      setCompleted(true)
    }
  }

  const prevStep = () => {
    if (quiz.step > 0) {
      setQuiz((prev) => ({ ...prev, step: prev.step - 1 }))
    }
  }

  const resetQuiz = () => {
    setQuiz({ step: 0, gender: null, stylePreference: null, budget: null, favoriteColors: [] })
    setCompleted(false)
    setRecommendations([])
  }

  const toggleColor = (name: string) => {
    setQuiz((prev) => ({
      ...prev,
      favoriteColors: prev.favoriteColors.includes(name)
        ? prev.favoriteColors.filter((c) => c !== name)
        : [...prev.favoriteColors, name],
    }))
  }

  const canProceed = () => {
    switch (quiz.step) {
      case 0: return quiz.gender !== null
      case 1: return quiz.stylePreference !== null
      case 2: return quiz.budget !== null
      case 3: return quiz.favoriteColors.length > 0
      default: return false
    }
  }

  const renderStep = () => {
    switch (quiz.step) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-[#0F172A]">What describes you best?</h3>
              <p className="text-sm text-gray-500 mt-1">This helps us find the perfect fit</p>
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
              {genders.map((g) => (
                <button
                  key={g.id}
                  onClick={() => updateQuiz('gender', g.id)}
                  className={`relative flex flex-col items-center gap-2 rounded-2xl border-2 p-6 transition-all ${
                    quiz.gender === g.id
                      ? 'border-amber-500 bg-amber-50 shadow-md'
                      : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <span className="text-3xl">{g.emoji}</span>
                  <span className="text-sm font-semibold text-[#0F172A]">{g.label}</span>
                  {quiz.gender === g.id && (
                    <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-amber-500 flex items-center justify-center">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-[#0F172A]">What's your style?</h3>
              <p className="text-sm text-gray-500 mt-1">Choose the vibe that speaks to you</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {stylePreferences.map((s) => (
                <button
                  key={s.id}
                  onClick={() => updateQuiz('stylePreference', s.id)}
                  className={`relative rounded-2xl border-2 p-5 text-left transition-all ${
                    quiz.stylePreference === s.id
                      ? 'border-amber-500 bg-amber-50 shadow-md'
                      : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <div className={`h-2 w-full rounded-full bg-gradient-to-r ${s.color} mb-3`} />
                  <p className="text-sm font-bold text-[#0F172A]">{s.label}</p>
                  <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
                  {quiz.stylePreference === s.id && (
                    <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-amber-500 flex items-center justify-center">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-[#0F172A]">What's your budget?</h3>
              <p className="text-sm text-gray-500 mt-1">We'll find options in your range</p>
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
              {budgets.map((b) => (
                <button
                  key={b.id}
                  onClick={() => updateQuiz('budget', b.id)}
                  className={`relative flex flex-col items-center gap-2 rounded-2xl border-2 p-6 transition-all ${
                    quiz.budget === b.id
                      ? 'border-amber-500 bg-amber-50 shadow-md'
                      : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <span className="text-3xl">{b.emoji}</span>
                  <span className="text-sm font-semibold text-[#0F172A]">{b.label}</span>
                  <span className="text-xs text-gray-400">{b.desc}</span>
                  {quiz.budget === b.id && (
                    <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-amber-500 flex items-center justify-center">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-[#0F172A]">Pick your favorite colors</h3>
              <p className="text-sm text-gray-500 mt-1">Select as many as you like</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-md mx-auto">
              {colorSwatches.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => toggleColor(c.name)}
                  className={`relative h-12 w-12 rounded-full transition-all ${
                    quiz.favoriteColors.includes(c.name)
                      ? 'ring-2 ring-amber-500 ring-offset-2 scale-110'
                      : 'ring-1 ring-gray-200 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                >
                  {quiz.favoriteColors.includes(c.name) && (
                    <Check className="absolute inset-0 m-auto h-5 w-5 text-white drop-shadow-md" />
                  )}
                </button>
              ))}
            </div>
            {quiz.favoriteColors.length > 0 && (
              <p className="text-center text-xs text-gray-500">{quiz.favoriteColors.length} selected</p>
            )}
          </div>
        )
    }
  }

  const outfitSlots = [
    { type: 'shoes' as const, label: 'Shoes', icon: Footprints },
    { type: 'tops' as const, label: 'Tops', icon: Shirt },
    { type: 'bottoms' as const, label: 'Bottoms', icon: ShoppingBag },
    { type: 'accessories' as const, label: 'Accessories', icon: Glasses },
  ]

  const selectedProduct = builderSlot ? outfitBuilder.find((o: OutfitItem) => o.type === builderSlot)?.product : null

  const slotFilteredProducts = builderSlot
    ? products.filter((p: Product) => {
        if (builderSlot === 'shoes') return p.category === 'footwear'
        if (builderSlot === 'tops') return p.category === 'clothing' && ['T-Shirts', 'Shirts', 'Hoodies', 'Jackets', 'Polo Shirts'].includes(p.subcategory)
        if (builderSlot === 'bottoms') return p.category === 'clothing' && ['Pants', 'Shorts', 'Jeans'].includes(p.subcategory)
        if (builderSlot === 'accessories') return p.category === 'accessories'
        return false
      })
    : []

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <section>
          <div className="text-center mb-10">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Style Discovery</span>
            </motion.div>
            <h1 className="heading-h2 text-[#0F172A] lg:heading-h1">Find Your Style</h1>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">Answer a few questions and get personalized recommendations from Nepali brands</p>
          </div>

          {!completed ? (
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-8">
                  {Array.from({ length: totalSteps }).map((_, idx) => (
                    <div key={idx} className="flex items-center">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          idx <= quiz.step ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      {idx < totalSteps - 1 && (
                        <div className={`h-0.5 w-12 sm:w-20 transition-colors ${idx < quiz.step ? 'bg-amber-500' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  ))}
                </div>

                <div className="min-h-[280px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={quiz.step}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                    >
                      {renderStep()}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={quiz.step === 0}
                    className="text-sm"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={nextStep}
                    disabled={!canProceed()}
                    variant="accent-soft"
                  >
                    {quiz.step === totalSteps - 1 ? (
                      <>
                        Get Recommendations
                        <Sparkles className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <Card className="max-w-2xl mx-auto mb-8 bg-gradient-to-br from-amber-500/5 to-amber-500/10 border-amber-200/50">
                <CardContent className="p-6 md:p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="h-16 w-16 rounded-full bg-amber-500 flex items-center justify-center mx-auto mb-4"
                  >
                    <Sparkles className="h-8 w-8 text-white" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-[#0F172A]">Your Style Profile is Ready!</h2>
                  <p className="text-gray-500 mt-2">Based on your choices, here are our top picks for you</p>
                  <Button onClick={resetQuiz} variant="outline" size="sm" className="mt-4">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retake Quiz
                  </Button>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {recommendations.map((product: Product, idx: number) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.07 }}
                  >
                    <ProductCard product={product} index={idx} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </section>

        <Separator />

        <section>
          <div className="text-center mb-10">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">AI Stylist</span>
            </motion.div>
            <h1 className="heading-h2 text-[#0F172A] lg:heading-h1">AI Outfit Builder</h1>
            <p className="text-gray-500 mt-2">Mix and match from Nepali brands to create your perfect outfit</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {outfitSlots.map((slot: { type: 'shoes' | 'tops' | 'bottoms' | 'accessories'; label: string; icon: React.ElementType }) => {
                  const Icon = slot.icon
                  const item = outfitBuilder.find((o: OutfitItem) => o.type === slot.type)
              const selected = item?.product
              return (
                <button
                  key={slot.type}
                  onClick={() => setBuilderSlot(slot.type)}
                  className={`relative rounded-2xl border-2 p-5 text-center transition-all ${
                    selected ? 'border-amber-500 bg-amber-50/50' : 'border-dashed border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  {selected ? (
                    <div className="space-y-2">
                      <div className="aspect-square rounded-xl overflow-hidden bg-gray-50">
                        <img src={selected.images[0]} alt={selected.name} className="h-full w-full object-cover" />
                      </div>
                      <p className="text-xs font-semibold text-[#0F172A] truncate">{selected.name}</p>
                      <p className="text-[11px] text-amber-600 font-medium">NPR {selected.price.toLocaleString()}</p>
                    </div>
                  ) : (
                    <div className="py-6 space-y-2">
                      <div className="h-12 w-12 rounded-xl bg-gray-100 flex items-center justify-center mx-auto">
                        <Icon className="h-6 w-6 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-500">{slot.label}</p>
                      <Badge variant="outline" className="text-[10px] text-gray-400">Select</Badge>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <AnimatePresence>
            {builderSlot && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-8"
              >
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        Select {outfitSlots.find((s: { type: string }) => s.type === builderSlot)?.label}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setBuilderSlot(null)} className="text-xs">
                        Close
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
                      {slotFilteredProducts.map((product: Product) => {
                        const isSelected = selectedProduct?.id === product.id
                        return (
                          <button
                            key={product.id}
                            onClick={() => {
                              setOutfitItem(builderSlot, product)
                              setBuilderSlot(null)
                            }}
                            className={`relative rounded-xl border-2 overflow-hidden text-left transition-all ${
                              isSelected ? 'border-amber-500' : 'border-gray-100 hover:border-gray-200'
                            }`}
                          >
                            <div className="aspect-square bg-gray-50">
                              <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                            </div>
                            <div className="p-2">
                              <p className="text-[11px] font-semibold text-[#0F172A] truncate">{product.name}</p>
                              <p className="text-[11px] text-amber-600 font-medium">NPR {product.price.toLocaleString()}</p>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

              {outfitBuilder.some((o: OutfitItem) => o.product) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <Card className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] overflow-hidden">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Your Outfit Preview</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {outfitSlots.map((slot: { type: string; label: string }) => {
                      const item = outfitBuilder.find((o: OutfitItem) => o.type === slot.type)
                      const product = item?.product
                      return (
                        <div key={slot.type} className="text-center">
                          <div className="aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10 mb-2">
                            {product ? (
                              <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                            ) : (
                              <div className="h-full flex items-center justify-center">
                                <span className="text-[10px] text-gray-500">Empty</span>
                              </div>
                            )}
                          </div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">{slot.label}</p>
                          {product && (
                            <p className="text-[10px] text-amber-400 font-medium mt-0.5">NPR {product.price.toLocaleString()}</p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <p className="text-sm text-gray-400">
                      Total:{' '}
                      <span className="text-white font-bold">
                        NPR {outfitBuilder.reduce((sum: number, o: OutfitItem) => sum + (o.product?.price ?? 0), 0).toLocaleString()}
                      </span>
                    </p>
                    <Button onClick={clearOutfit} variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10 text-xs">
                      <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                      Clear Outfit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </section>
      </div>
    </PageTransition>
  )
}
