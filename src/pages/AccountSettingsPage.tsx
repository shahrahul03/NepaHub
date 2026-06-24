import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Phone, Lock, Eye, EyeOff, Shield, Bell, Globe, Trash2, Check, Save, AlertTriangle, ChevronRight, Smartphone, Monitor } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface ToastState {
  show: boolean
  message: string
}

export default function AccountSettingsPage() {
  const [personalInfo, setPersonalInfo] = useState({ name: 'Rojina Sharma', email: 'rojina@nepahub.com', phone: '+977 984-1234567' })
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' })
  const [showPassword, setShowPassword] = useState({ current: false, newPass: false, confirm: false })
  const [privacy, setPrivacy] = useState({ profileSearch: true, shareActivity: false, personalized: true })
  const [notifications, setNotifications] = useState({ orders: true, promotions: true, arrivals: false, priceDrops: false, rewards: true })
  const [connectedAccounts, setConnectedAccounts] = useState({ google: true, facebook: false, apple: false })
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [toast, setToast] = useState<ToastState>({ show: false, message: '' })

  const showToast = (message: string) => {
    setToast({ show: true, message })
    setTimeout(() => setToast({ show: false, message: '' }), 2500)
  }

  const sectionVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
    }),
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-50">
                <User className="h-5 w-5 text-neutral-600" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Account Settings
                </h1>
                <p className="mt-0.5 text-sm text-neutral-500">Manage your account preferences and security</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
          <motion.div custom={0} variants={sectionVariants} initial="hidden" animate="visible">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                    <User className="h-4 w-4 text-blue-600" />
                  </div>
                  <h2 className="text-base font-semibold text-neutral-900">Personal Information</h2>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Full Name" value={personalInfo.name} onChange={(e) => setPersonalInfo((p) => ({ ...p, name: e.target.value }))} />
                  <Input label="Email" type="email" value={personalInfo.email} onChange={(e) => setPersonalInfo((p) => ({ ...p, email: e.target.value }))} />
                  <Input label="Phone" value={personalInfo.phone} onChange={(e) => setPersonalInfo((p) => ({ ...p, phone: e.target.value }))} className="sm:col-span-2" />
                </div>
                <Button variant="accent" size="sm" className="mt-4 gap-1.5" onClick={() => showToast('Personal info updated')}>
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={1} variants={sectionVariants} initial="hidden" animate="visible">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
                    <Lock className="h-4 w-4 text-red-600" />
                  </div>
                  <h2 className="text-base font-semibold text-neutral-900">Password Management</h2>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                {(['current', 'newPass', 'confirm'] as const).map((field) => {
                  const label = field === 'current' ? 'Current Password' : field === 'newPass' ? 'New Password' : 'Confirm New Password'
                  return (
                    <div key={field} className="relative">
                      <Input
                        label={label}
                        type={showPassword[field] ? 'text' : 'password'}
                        value={passwordForm[field]}
                        onChange={(e) => setPasswordForm((p) => ({ ...p, [field]: e.target.value }))}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => ({ ...p, [field]: !p[field] }))}
                        className="absolute right-3 top-[38px] text-neutral-400 hover:text-neutral-600"
                      >
                        {showPassword[field] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  )
                })}
                <Button variant="accent" size="sm" className="gap-1.5" onClick={() => showToast('Password updated successfully')}>
                  <Lock className="h-4 w-4" />
                  Update Password
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={2} variants={sectionVariants} initial="hidden" animate="visible">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50">
                    <Shield className="h-4 w-4 text-purple-600" />
                  </div>
                  <h2 className="text-base font-semibold text-neutral-900">Privacy Settings</h2>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                {([
                  { key: 'profileSearch' as const, label: 'Show profile in search' },
                  { key: 'shareActivity' as const, label: 'Share shopping activity' },
                  { key: 'personalized' as const, label: 'Personalized recommendations' },
                ]).map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-700">{item.label}</span>
                    <button
                      onClick={() => setPrivacy((p) => ({ ...p, [item.key]: !p[item.key] }))}
                      className={`relative h-6 w-11 rounded-full transition-colors ${
                        privacy[item.key] ? 'bg-[#F59E0B]' : 'bg-neutral-300'
                      }`}
                    >
                      <motion.div
                        animate={{ x: privacy[item.key] ? 22 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute top-[2px] h-5 w-5 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={3} variants={sectionVariants} initial="hidden" animate="visible">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50">
                    <Bell className="h-4 w-4 text-amber-600" />
                  </div>
                  <h2 className="text-base font-semibold text-neutral-900">Notification Preferences</h2>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                {([
                  { key: 'orders' as const, label: 'Order updates' },
                  { key: 'promotions' as const, label: 'Promotions & offers' },
                  { key: 'arrivals' as const, label: 'New arrivals' },
                  { key: 'priceDrops' as const, label: 'Price drops' },
                  { key: 'rewards' as const, label: 'Rewards & points' },
                ]).map((item) => (
                  <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications[item.key]}
                      onChange={() => setNotifications((p) => ({ ...p, [item.key]: !p[item.key] }))}
                      className="h-4 w-4 rounded border-neutral-300 text-[#F59E0B] focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-neutral-700">{item.label}</span>
                  </label>
                ))}
                <Button variant="accent" size="sm" className="mt-2 gap-1.5" onClick={() => showToast('Notification preferences saved')}>
                  <Save className="h-4 w-4" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={4} variants={sectionVariants} initial="hidden" animate="visible">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50">
                    <Globe className="h-4 w-4 text-sky-600" />
                  </div>
                  <h2 className="text-base font-semibold text-neutral-900">Connected Accounts</h2>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                {([
                  { key: 'google' as const, label: 'Google', connected: true, icon: <Globe className="h-4 w-4" /> },
                  { key: 'facebook' as const, label: 'Facebook', connected: false, icon: <Monitor className="h-4 w-4" /> },
                  { key: 'apple' as const, label: 'Apple', connected: false, icon: <Smartphone className="h-4 w-4" /> },
                ]).map((account) => (
                  <div key={account.key} className="flex items-center justify-between rounded-xl bg-neutral-50 p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                        {account.icon}
                      </div>
                      <span className="text-sm font-medium text-neutral-900">{account.label}</span>
                    </div>
                    {account.connected ? (
                      <Badge variant="success" className="gap-1 text-[11px]">
                        <Check className="h-3 w-3" />
                        Connected
                      </Badge>
                    ) : (
                      <Button variant="outline" size="sm" className="text-xs" onClick={() => {
                        setConnectedAccounts((p) => ({ ...p, [account.key]: true }))
                        showToast(`${account.label} connected`)
                      }}>
                        Connect
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={5} variants={sectionVariants} initial="hidden" animate="visible">
            <Card className="border-red-200 bg-red-50/50">
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-100">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </div>
                  <h2 className="text-base font-semibold text-red-800">Delete Account</h2>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-red-700 mb-4">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
                <Button
                  variant="default"
                  size="sm"
                  className="bg-red-500 hover:bg-red-600 text-white gap-1.5"
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete My Account
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <AnimatePresence>
          {showDeleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
              onClick={() => setShowDeleteConfirm(false)}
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
                      <AlertTriangle className="h-6 w-6 text-red-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">Delete Account?</h3>
                    <p className="text-sm text-neutral-500 mb-6">
                      This will permanently delete your account, orders, and all saved data.
                    </p>
                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1" onClick={() => setShowDeleteConfirm(false)}>
                        Cancel
                      </Button>
                      <Button
                        variant="default"
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white gap-1.5"
                        onClick={() => { setShowDeleteConfirm(false); showToast('Account deletion requested') }}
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

        <AnimatePresence>
          {toast.show && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
            >
              <div className="flex items-center gap-2 rounded-xl bg-[#0F172A] text-white px-5 py-3 shadow-lg text-sm font-medium">
                <Check className="h-4 w-4 text-emerald-400" />
                {toast.message}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
