import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Home, Briefcase, Building, Plus, Edit2, Trash2, Star, Check, X, ChevronRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import type { Address } from '@/types'

type AddressLabel = 'Home' | 'Office' | 'Other'

interface AddressFormData {
  label: AddressLabel
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  zip: string
}

const MOCK_ADDRESSES: Address[] = [
  { id: 'a1', fullName: 'Rojina Sharma', street: '123 Durbar Marg, Thamel', city: 'Kathmandu', state: 'Bagmati', zip: '44600', phone: '+977 984-1234567', isDefault: true },
  { id: 'a2', fullName: 'Rojina Sharma', street: '45 Lakeside Rd, Ward 6', city: 'Pokhara', state: 'Gandaki', zip: '33700', phone: '+977 984-1234567', isDefault: false },
  { id: 'a3', fullName: 'Rojina Sharma', street: '78 New Road, Bharatpur', city: 'Chitwan', state: 'Bagmati', zip: '44200', phone: '+977 984-1234567', isDefault: false },
]

const LABEL_MAP: Record<string, AddressLabel> = { a1: 'Home', a2: 'Office', a3: 'Other' }

const LABEL_ICONS: Record<AddressLabel, React.ReactNode> = {
  Home: <Home className="h-3.5 w-3.5" />,
  Office: <Briefcase className="h-3.5 w-3.5" />,
  Other: <Building className="h-3.5 w-3.5" />,
}

const LABEL_COLORS: Record<AddressLabel, string> = {
  Home: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Office: 'bg-blue-50 text-blue-700 border-blue-200',
  Other: 'bg-purple-50 text-purple-700 border-purple-200',
}

const INITIAL_FORM: AddressFormData = {
  label: 'Home',
  fullName: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  zip: '',
}

export default function AddressPage() {
  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [form, setForm] = useState<AddressFormData>(INITIAL_FORM)

  const openAddForm = () => {
    setForm(INITIAL_FORM)
    setEditingId(null)
    setShowForm(true)
  }

  const openEditForm = (addr: Address) => {
    setForm({
      label: LABEL_MAP[addr.id] || 'Other',
      fullName: addr.fullName,
      phone: addr.phone,
      street: addr.street,
      city: addr.city,
      state: addr.state,
      zip: addr.zip,
    })
    setEditingId(addr.id)
    setShowForm(true)
  }

  const handleSave = () => {
    if (editingId) {
      setAddresses((prev) =>
        prev.map((a) =>
          a.id === editingId
            ? { ...a, fullName: form.fullName, phone: form.phone, street: form.street, city: form.city, state: form.state, zip: form.zip }
            : a
        )
      )
    } else {
      const newAddr: Address = {
        id: `a${Date.now()}`,
        fullName: form.fullName,
        street: form.street,
        city: form.city,
        state: form.state,
        zip: form.zip,
        phone: form.phone,
        isDefault: addresses.length === 0,
      }
      setAddresses((prev) => [...prev, newAddr])
    }
    setShowForm(false)
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id))
    setDeleteId(null)
  }

  const setDefault = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h1 className="font-heading text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                    Saved Addresses
                  </h1>
                  <p className="mt-0.5 text-sm text-neutral-500">
                    <span className="font-semibold text-neutral-900">{addresses.length}</span> saved {addresses.length === 1 ? 'address' : 'addresses'}
                  </p>
                </div>
              </div>
              <Button onClick={openAddForm} variant="accent" size="sm" className="gap-1.5">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add New Address</span>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {addresses.map((addr, idx) => {
                const label = LABEL_MAP[addr.id] || 'Other'
                return (
                  <motion.div
                    key={addr.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                  >
                    <Card className="h-full">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={`gap-1 text-[11px] font-medium ${LABEL_COLORS[label]}`}>
                              {LABEL_ICONS[label]}
                              {label}
                            </Badge>
                            {addr.isDefault && (
                              <Badge variant="accent" className="text-[10px] gap-1">
                                <Star className="h-3 w-3" />
                                Default
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openEditForm(addr)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-all"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setDeleteId(addr.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-all"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <h3 className="text-base font-semibold text-neutral-900">{addr.fullName}</h3>
                        <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                          {addr.street}<br />
                          {addr.city}, {addr.state} {addr.zip}
                        </p>
                        <p className="text-sm text-neutral-500 mt-2">{addr.phone}</p>

                        {!addr.isDefault && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDefault(addr.id)}
                            className="mt-3 gap-1.5 text-xs text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                          >
                            <Star className="h-3.5 w-3.5" />
                            Set as Default
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </AnimatePresence>

            {addresses.length === 0 && (
              <div className="lg:col-span-2">
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                      <MapPin className="h-7 w-7 text-blue-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">No saved addresses</h3>
                    <p className="text-sm text-neutral-500 mb-4">Add an address for faster checkout.</p>
                    <Button onClick={openAddForm} variant="accent" className="gap-1.5">
                      <Plus className="h-4 w-4" />
                      Add New Address
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </section>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
              onClick={() => setShowForm(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full max-w-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-lg font-semibold text-neutral-900">
                        {editingId ? 'Edit Address' : 'Add New Address'}
                      </h3>
                      <button
                        onClick={() => setShowForm(false)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-neutral-900 mb-2">Label</p>
                        <div className="flex gap-2">
                          {(['Home', 'Office', 'Other'] as AddressLabel[]).map((lbl) => (
                            <button
                              key={lbl}
                              onClick={() => setForm((prev) => ({ ...prev, label: lbl }))}
                              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                                form.label === lbl
                                  ? 'border-[#F59E0B] bg-amber-50 text-amber-600'
                                  : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                              }`}
                            >
                              {LABEL_ICONS[lbl]}
                              {lbl}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          label="Full Name"
                          value={form.fullName}
                          onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        />
                        <Input
                          label="Phone"
                          value={form.phone}
                          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        />
                      </div>

                      <Input
                        label="Street Address"
                        value={form.street}
                        onChange={(e) => setForm((prev) => ({ ...prev, street: e.target.value }))}
                      />

                      <div className="grid sm:grid-cols-3 gap-4">
                        <Input
                          label="City"
                          value={form.city}
                          onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                        />
                        <Input
                          label="State"
                          value={form.state}
                          onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value }))}
                        />
                        <Input
                          label="ZIP Code"
                          value={form.zip}
                          onChange={(e) => setForm((prev) => ({ ...prev, zip: e.target.value }))}
                        />
                      </div>

                      <div className="flex gap-3 pt-2">
                        <Button variant="outline" className="flex-1" onClick={() => setShowForm(false)}>
                          Cancel
                        </Button>
                        <Button
                          variant="accent"
                          className="flex-1 gap-1.5"
                          onClick={handleSave}
                          disabled={!form.fullName || !form.street || !form.city}
                        >
                          <Check className="h-4 w-4" />
                          Save Address
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {deleteId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
              onClick={() => setDeleteId(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="w-full max-w-sm"
                onClick={(e) => e.stopPropagation()}
              >
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                      <Trash2 className="h-6 w-6 text-red-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">Delete Address?</h3>
                    <p className="text-sm text-neutral-500 mb-6">This action cannot be undone.</p>
                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1" onClick={() => setDeleteId(null)}>
                        Cancel
                      </Button>
                      <Button
                        variant="default"
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white gap-1.5"
                        onClick={() => handleDelete(deleteId)}
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
