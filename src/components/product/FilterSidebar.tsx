import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react'
import * as Checkbox from '@radix-ui/react-checkbox'
import * as Slider from '@radix-ui/react-slider'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export interface FilterState {
  categories: string[]
  brands: string[]
  genders: string[]
  sizes: string[]
  colors: string[]
  materials: string[]
  sustainability: boolean
  sortBy: string
}

interface FilterSidebarProps {
  categories: string[]
  brands: { id: string; name: string }[]
  selectedFilters: FilterState
  onFilterChange: (filters: FilterState) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  className?: string
}

const AVAILABLE_GENDERS = ['male', 'female', 'unisex'] as const
const AVAILABLE_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const
const AVAILABLE_COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Gray', hex: '#6B7280' },
  { name: 'Red', hex: '#EF4444' },
  { name: 'Blue', hex: '#3B82F6' },
  { name: 'Green', hex: '#10B981' },
  { name: 'Yellow', hex: '#F59E0B' },
  { name: 'Purple', hex: '#8B5CF6' },
  { name: 'Pink', hex: '#EC4899' },
  { name: 'Brown', hex: '#92400E' },
] as const
const AVAILABLE_MATERIALS = [
  'Cotton',
  'Wool',
  'Pashmina',
  'Silk',
  'Hemp',
  'Bamboo',
  'Leather',
  'Recycled Polyester',
] as const
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
] as const

interface SectionProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

function FilterSection({ title, defaultOpen = true, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:text-neutral-600"
      >
        {title}
        {open ? (
          <ChevronUp className="h-4 w-4 text-neutral-400" />
        ) : (
          <ChevronDown className="h-4 w-4 text-neutral-400" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-3 pt-0.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <Separator />
    </div>
  )
}

interface CheckboxGroupProps {
  options: { value: string; label: string }[]
  selected: string[]
  onChange: (value: string) => void
}

function CheckboxGroup({ options, selected, onChange }: CheckboxGroupProps) {
  return (
    <div className="space-y-2">
      {options.map((opt) => {
        const checked = selected.includes(opt.value)
        return (
          <label
            key={opt.value}
            className="flex cursor-pointer items-center gap-2.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <Checkbox.Root
              checked={checked}
              onCheckedChange={() => onChange(opt.value)}
              className={cn(
                'flex h-4 w-4 items-center justify-center rounded border transition-colors',
                checked
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-neutral-300 bg-white hover:border-neutral-400'
              )}
            >
              <Checkbox.Indicator>
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="2 6 5 9 10 3" />
                </svg>
              </Checkbox.Indicator>
            </Checkbox.Root>
            {opt.label}
          </label>
        )
      })}
    </div>
  )
}

export default function FilterSidebar({
  categories,
  brands,
  selectedFilters,
  onFilterChange,
  priceRange,
  onPriceChange,
  className,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    onFilterChange({ ...selectedFilters, [key]: value })
  }

  const toggleArrayFilter = (key: 'categories' | 'brands' | 'genders' | 'sizes' | 'colors' | 'materials', value: string) => {
    const current = selectedFilters[key]
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    updateFilter(key, updated)
  }

  const clearAll = () => {
    onFilterChange({
      categories: [],
      brands: [],
      genders: [],
      sizes: [],
      colors: [],
      materials: [],
      sustainability: false,
      sortBy: 'newest',
    })
    onPriceChange([0, 100000])
  }

  const hasActiveFilters =
    selectedFilters.categories.length > 0 ||
    selectedFilters.brands.length > 0 ||
    selectedFilters.genders.length > 0 ||
    selectedFilters.sizes.length > 0 ||
    selectedFilters.colors.length > 0 ||
    selectedFilters.materials.length > 0 ||
    selectedFilters.sustainability ||
    selectedFilters.sortBy !== 'newest' ||
    priceRange[0] > 0 ||
    priceRange[1] < 100000

  const content = (
    <div className="space-y-0">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-neutral-700" />
          <span className="text-sm font-semibold text-neutral-900">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-medium text-amber-600 transition-colors hover:text-amber-700"
          >
            Clear all
          </button>
        )}
      </div>
      <Separator />

      <FilterSection title="Category">
        <CheckboxGroup
          options={categories.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) }))}
          selected={selectedFilters.categories}
          onChange={(v) => toggleArrayFilter('categories', v)}
        />
      </FilterSection>

      <FilterSection title="Brand">
        <CheckboxGroup
          options={brands.map((b) => ({ value: b.id, label: b.name }))}
          selected={selectedFilters.brands}
          onChange={(v) => toggleArrayFilter('brands', v)}
        />
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="px-1">
          <Slider.Root
            value={priceRange}
            onValueChange={(val) => onPriceChange(val as [number, number])}
            max={100000}
            step={500}
            minStepsBetweenThumbs={1}
            className="relative flex h-6 w-full touch-none items-center"
          >
            <Slider.Track className="relative h-1.5 flex-1 rounded-full bg-neutral-200">
              <Slider.Range className="absolute h-full rounded-full bg-[#0F172A]" />
            </Slider.Track>
            <Slider.Thumb
              className="block h-4 w-4 cursor-pointer rounded-full border-2 border-[#0F172A] bg-white shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]/20"
            />
            <Slider.Thumb
              className="block h-4 w-4 cursor-pointer rounded-full border-2 border-[#0F172A] bg-white shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]/20"
            />
          </Slider.Root>
          <div className="mt-2 flex items-center justify-between text-xs text-neutral-500">
            <span>NPR {priceRange[0].toLocaleString()}</span>
            <span>NPR {priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Gender">
        <div className="space-y-2">
          {AVAILABLE_GENDERS.map((g) => (
            <label
              key={g}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
            >
              <input
                type="radio"
                name="gender"
                value={g}
                checked={selectedFilters.genders.includes(g)}
                onChange={() => updateFilter('genders', [g])}
                className="h-4 w-4 border-neutral-300 text-[#0F172A] focus:ring-[#0F172A]/20"
              />
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size" defaultOpen={false}>
        <CheckboxGroup
          options={AVAILABLE_SIZES.map((s) => ({ value: s, label: s }))}
          selected={selectedFilters.sizes}
          onChange={(v) => toggleArrayFilter('sizes', v)}
        />
      </FilterSection>

      <FilterSection title="Color" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_COLORS.map((c) => {
            const selected = selectedFilters.colors.includes(c.name)
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleArrayFilter('colors', c.name)}
                className={cn(
                  'h-7 w-7 rounded-full border-2 transition-all',
                  selected
                    ? 'border-[#0F172A] ring-2 ring-[#0F172A]/20 scale-110'
                    : 'border-neutral-200 hover:border-neutral-400'
                )}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            )
          })}
        </div>
      </FilterSection>

      <FilterSection title="Material" defaultOpen={false}>
        <CheckboxGroup
          options={AVAILABLE_MATERIALS.map((m) => ({ value: m.toLowerCase(), label: m }))}
          selected={selectedFilters.materials}
          onChange={(v) => toggleArrayFilter('materials', v)}
        />
      </FilterSection>

      <FilterSection title="Sustainability">
        <label className="flex cursor-pointer items-center gap-3 text-sm text-neutral-600 transition-colors hover:text-neutral-900">
          <button
            type="button"
            role="switch"
            aria-checked={selectedFilters.sustainability}
            onClick={() => updateFilter('sustainability', !selectedFilters.sustainability)}
            className={cn(
              'relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-[#0F172A]/20',
              selectedFilters.sustainability ? 'bg-emerald-600' : 'bg-neutral-200'
            )}
          >
            <span
              className={cn(
                'pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
                selectedFilters.sustainability ? 'translate-x-4' : 'translate-x-0'
              )}
            />
          </button>
          <span>Eco-Friendly / Sustainable</span>
        </label>
      </FilterSection>

      <FilterSection title="Sort By">
        <div className="space-y-2">
          {SORT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
            >
              <input
                type="radio"
                name="sortBy"
                value={opt.value}
                checked={selectedFilters.sortBy === opt.value}
                onChange={() => updateFilter('sortBy', opt.value)}
                className="h-4 w-4 border-neutral-300 text-[#0F172A] focus:ring-[#0F172A]/20"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  )

  return (
    <>
      <div className={cn('hidden lg:block', className)}>
        {content}
      </div>

      <div className="lg:hidden">
        <Button
          variant="outline"
          onClick={() => setMobileOpen(true)}
          className="flex w-full items-center justify-center gap-2"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F59E0B] text-[10px] font-bold text-white">
              !
            </span>
          )}
        </Button>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-white px-5 py-6 shadow-xl"
              >
                <div className="flex items-center justify-between pb-4">
                  <h2 className="text-lg font-bold text-neutral-900">Filters</h2>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
                {content}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
