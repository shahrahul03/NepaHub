import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shirt, Footprints, Mountain, Leaf, Watch, Check, ArrowRight, ArrowLeft, Sparkles, User, Percent, Star } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const TOTAL_STEPS = 5

const categories = [
  { id: 'footwear', name: 'Footwear', icon: Footprints, gradient: 'from-blue-600 to-blue-400', desc: 'Shoes, sneakers & boots' },
  { id: 'clothing', name: 'Clothing', icon: Shirt, gradient: 'from-purple-600 to-pink-500', desc: 'Shirts, jeans & dresses' },
  { id: 'outdoor', name: 'Outdoor', icon: Mountain, gradient: 'from-emerald-600 to-teal-500', desc: 'Gear & adventure wear' },
  { id: 'sustainable', name: 'Sustainable', icon: Leaf, gradient: 'from-green-600 to-lime-500', desc: 'Eco-friendly fashion' },
  { id: 'accessories', name: 'Accessories', icon: Watch, gradient: 'from-amber-600 to-orange-500', desc: 'Bags, belts & jewelry' },
]

const brandNames = [
  'Goldstar Shoes', 'Caliber Shoes', 'Shikhar Shoes', 'Dochaa', 'Utsav Footwear',
  'Black Horse Shoes', 'Royal Shoes', 'Sky Shoes', 'Jacket House', 'Everest Outfit',
  'Everest Athleisure', 'Sonam Gear', 'Sherpa Adventure Gear', 'KTM CTY', 'Juju Wears',
  'Fibro', 'Kashyapi Nepal', 'Sparsha', 'LOGO Ethical Clothing', 'Ekadesma',
  'Hemp Nepal', 'Mheecha', 'Anthropose', 'Okhar',
]

const brandsGrid = brandNames.map((name, i) => ({
  id: `brand-${i}`,
  name,
  logo: `https://placehold.co/60x60/0F172A/FFFFFF?text=${encodeURIComponent(name.charAt(0))}`,
}))

const genders = [
  { id: 'male', label: 'Male', icon: User, desc: 'Men\'s fashion' },
  { id: 'female', label: 'Female', icon: User, desc: 'Women\'s fashion' },
  { id: 'non-binary', label: 'Non-binary', icon: Sparkles, desc: 'Gender-neutral styles' },
]

const budgets = [
  { id: 'budget', label: 'Budget-friendly', range: 'Under Rs 2,000', icon: Percent, color: 'from-green-500 to-emerald-400' },
  { id: 'mid', label: 'Mid-range', range: 'Rs 2,000 - 5,000', icon: Percent, color: 'from-blue-500 to-indigo-400' },
  { id: 'premium', label: 'Premium', range: 'Rs 5,000 - 10,000', icon: Star, color: 'from-purple-500 to-violet-400' },
  { id: 'luxury', label: 'Luxury', range: 'Rs 10,000+', icon: Star, color: 'from-amber-500 to-orange-400' },
]

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
}

export default function OnboardingPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [gender, setGender] = useState('')
  const [budget, setBudget] = useState('')
  const [finishing, setFinishing] = useState(false)

  const goNext = () => { setDirection(1); setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1)) }
  const goBack = () => { setDirection(-1); setStep((s) => Math.max(s - 1, 0)) }

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : prev.length < 3 ? [...prev, id] : prev
    )
  }

  const toggleBrand = (id: string) => {
    setSelectedBrands((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    )
  }

  const handleFinish = async () => {
    setFinishing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    navigate('/')
  }

  const canProceed = (): boolean => {
    switch (step) {
      case 0: return selectedCategories.length > 0
      case 1: return selectedBrands.length > 0
      case 2: return gender !== ''
      case 3: return budget !== ''
      case 4: return true
      default: return false
    }
  }

  const getStepDesc = () => {
    const descs = [
      'Tell us what you love',
      'Pick your favorite Nepali brands',
      'Select your preference',
      "What's your typical budget?",
      "You're all set!",
    ]
    return descs[step]
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 text-center">Choose up to 3 categories</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon
                const selected = selectedCategories.includes(cat.id)
                return (
                  <motion.button
                    key={cat.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggleCategory(cat.id)}
                    className={`relative overflow-hidden rounded-xl p-4 text-left transition-all ${
                      selected
                        ? 'ring-2 ring-[#F59E0B] ring-offset-2 shadow-lg'
                        : 'border border-gray-200 hover:border-gray-300 shadow-sm'
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-10`} />
                    <div className="relative">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center bg-gradient-to-br ${cat.gradient} mb-3`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-sm font-semibold text-[#0F172A]">{cat.name}</h3>
                      <p className="text-[11px] text-gray-500 mt-0.5">{cat.desc}</p>
                    </div>
                    {selected && (
                      <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-[#F59E0B] flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 text-center">Select your favorite brands</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-80 overflow-y-auto pr-1">
              {brandsGrid.map((brand) => {
                const selected = selectedBrands.includes(brand.id)
                return (
                  <motion.button
                    key={brand.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleBrand(brand.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl p-3 transition-all ${
                      selected
                        ? 'bg-[#0F172A] text-white shadow-md ring-2 ring-[#F59E0B]'
                        : 'bg-gray-50 border border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <img src={brand.logo} alt={brand.name} className="h-10 w-10 rounded-lg object-cover" />
                    <span className="text-[10px] font-medium text-center leading-tight">{brand.name}</span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 text-center">Select your preference</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {genders.map((g) => {
                const Icon = g.icon
                const selected = gender === g.id
                return (
                  <motion.button
                    key={g.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setGender(g.id)}
                    className={`flex flex-col items-center gap-3 rounded-xl p-6 transition-all ${
                      selected
                        ? 'bg-[#0F172A] text-white shadow-lg ring-2 ring-[#F59E0B]'
                        : 'bg-gray-50 border border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <div className={`h-14 w-14 rounded-full flex items-center justify-center ${
                      selected ? 'bg-[#F59E0B]/20' : 'bg-gray-100'
                    }`}>
                      <Icon className={`h-7 w-7 ${selected ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    </div>
                    <div className="text-center">
                      <h3 className="text-base font-semibold">{g.label}</h3>
                      <p className={`text-xs mt-0.5 ${selected ? 'text-gray-300' : 'text-gray-500'}`}>{g.desc}</p>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 text-center">Select your typical budget range</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {budgets.map((b) => {
                const Icon = b.icon
                const selected = budget === b.id
                return (
                  <motion.button
                    key={b.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setBudget(b.id)}
                    className={`relative overflow-hidden rounded-xl p-5 text-left transition-all ${
                      selected
                        ? 'ring-2 ring-[#F59E0B] ring-offset-2 shadow-lg'
                        : 'border border-gray-200 hover:border-gray-300 shadow-sm'
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${b.color} opacity-10`} />
                    <div className="relative flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${b.color}`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#0F172A]">{b.label}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{b.range}</p>
                      </div>
                    </div>
                    {selected && (
                      <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-[#F59E0B] flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-br from-[#F59E0B] to-amber-400 mx-auto"
            >
              <Sparkles className="h-12 w-12 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-[#0F172A] font-heading">You're all set!</h2>
              <p className="text-gray-500 mt-2 text-sm max-w-xs mx-auto">
                We've personalized your experience based on your selections.
                {selectedCategories.length > 0 && (
                  <span> You'll see great picks in {selectedCategories.map((id) => categories.find((c) => c.id === id)?.name).join(', ')}.</span>
                )}
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {selectedCategories.map((id) => {
                const cat = categories.find((c) => c.id === id)
                return cat ? (
                  <Badge key={id} variant="accent" className="px-3 py-1.5">
                    {cat.name}
                  </Badge>
                ) : null
              })}
              {gender && (
                <Badge variant="primary" className="px-3 py-1.5">
                  {genders.find((g) => g.id === gender)?.label}
                </Badge>
              )}
              {budget && (
                <Badge variant="outline" className="px-3 py-1.5">
                  {budgets.find((b) => b.id === budget)?.label}
                </Badge>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                variant="accent"
                size="lg"
                className="w-full h-12 text-base font-semibold"
                onClick={handleFinish}
                disabled={finishing}
              >
                {finishing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Setting up...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Start Exploring
                  </span>
                )}
              </Button>
            </motion.div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <PageTransition>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
            {step < 4 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  {Array.from({ length: TOTAL_STEPS - 1 }).map((_, idx) => (
                    <div key={idx} className="flex-1 flex items-center">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          idx <= step
                            ? 'bg-[#0F172A] text-white shadow-md'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {idx < step ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                      </div>
                      {idx < TOTAL_STEPS - 2 && (
                        <div
                          className={`flex-1 h-0.5 mx-1 transition-colors ${
                            idx < step ? 'bg-[#0F172A]' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-center text-xs text-gray-400 mt-2">
                  Step {step + 1} of {TOTAL_STEPS - 1}
                </p>
              </div>
            )}

            <div className="mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-heading text-center">
                {getStepDesc()}
              </h1>
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>

            {step < 4 && (
              <div className="flex items-center justify-between mt-8">
                <Button
                  variant="ghost"
                  onClick={goBack}
                  disabled={step === 0}
                  className="text-gray-500"
                >
                  <ArrowLeft className="h-4 w-4 mr-1.5" />
                  Back
                </Button>
                <Button
                  variant="primary"
                  onClick={goNext}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Button>
              </div>
            )}
          </div>
        </PageTransition>
      </div>
    </div>
  )
}
