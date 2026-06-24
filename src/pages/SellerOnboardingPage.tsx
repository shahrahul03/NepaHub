import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building, Store, FileText, Shield, Clock, Check, ArrowRight, ArrowLeft, Upload,
  CheckCircle, Globe, Camera, MessageCircle, Loader, AlertCircle, Image, File, X,
  Mail, Package, User, Phone, Target, Calendar, Heart, Users, Edit3, ExternalLink,
  HelpCircle, Ban, RefreshCw, ChevronRight
} from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const steps = [
  { id: 1, label: 'Business', icon: Building },
  { id: 2, label: 'Brand', icon: Store },
  { id: 3, label: 'Documents', icon: FileText },
  { id: 4, label: 'Review', icon: Shield },
  { id: 5, label: 'Submitted', icon: Check },
  { id: 6, label: 'Status', icon: Clock },
  { id: 7, label: 'Dashboard', icon: Store },
]

const brandCategories = ['Footwear', 'Outdoor', 'Clothing', 'Sustainable', 'Accessories', 'Jewelry', 'Home Decor']
const targetAudiences = ['Men', 'Women', 'Unisex', 'Children', 'All Ages']
const foundedYears = Array.from({ length: 40 }, (_, i) => String(2026 - i))

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }

const fadeSlide = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } },
  exit: { opacity: 0, x: -60, transition: { duration: 0.3 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

interface FormData {
  brandName: string
  ownerName: string
  email: string
  phone: string
  website: string
  instagram: string
  facebook: string
  category: string
  brandStory: string
  mission: string
  foundedYear: string
  targetAudience: string
}

interface UploadedDoc {
  id: string
  name: string
  size: string
  type: 'pdf' | 'image'
  progress: number
  uploaded: boolean
}

type AppStatus = 'pending' | 'approved' | 'rejected' | 'needs-info'

export default function SellerOnboardingPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [appStatus, setAppStatus] = useState<AppStatus>('pending')
  const [statusChecked, setStatusChecked] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    brandName: '',
    ownerName: '',
    email: '',
    phone: '',
    website: '',
    instagram: '',
    facebook: '',
    category: '',
    brandStory: '',
    mission: '',
    foundedYear: '',
    targetAudience: '',
  })

  const [documents, setDocuments] = useState<UploadedDoc[]>([
    { id: 'logo', name: 'Brand Logo', size: '2-5 MB', type: 'image', progress: 0, uploaded: false },
    { id: 'cert', name: 'Registration Certificate', size: '1-3 MB', type: 'pdf', progress: 0, uploaded: false },
    { id: 'pan', name: 'PAN/VAT Certificate', size: '1-2 MB', type: 'pdf', progress: 0, uploaded: false },
  ])

  const applicationId = `NEP-SELLER-2026-${String(Math.floor(1000 + Math.random() * 9000))}`

  const updateForm = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const mockUpload = (id: string) => {
    setDocuments(prev => prev.map(doc => {
      if (doc.id !== id) return doc
      const interval = setInterval(() => {
        setDocuments(prev2 => prev2.map(d2 => {
          if (d2.id !== id) return d2
          const next = Math.min(d2.progress + Math.floor(Math.random() * 25) + 10, 100)
          if (next >= 100) clearInterval(interval)
          return { ...d2, progress: next, uploaded: next >= 100 }
        }))
      }, 300)
      return { ...doc, progress: 1 }
    }))
  }

  const removeDoc = (id: string) => {
    setDocuments(prev => prev.map(doc => doc.id === id ? { ...doc, progress: 0, uploaded: false } : doc))
  }

  const handleEdit = (step: number) => {
    setCurrentStep(step)
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1: return formData.brandName && formData.ownerName && formData.email && formData.phone
      case 2: return formData.category && formData.brandStory && formData.foundedYear
      case 3: return documents.every(d => d.uploaded)
      default: return true
    }
  }

  const handleNext = () => {
    if (currentStep === 4) {
      setSubmitting(true)
      setTimeout(() => {
        setSubmitting(false)
        setCurrentStep(5)
      }, 2500)
      return
    }
    if (currentStep === 5) {
      setCurrentStep(6)
      return
    }
    if (currentStep === 6 && statusChecked) {
      setCurrentStep(7)
      return
    }
    if (currentStep < 7 && canProceed()) setCurrentStep(prev => prev + 1)
  }

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1)
  }

  const stepsToShow = currentStep <= 5 ? steps.slice(0, 5) : currentStep === 6 ? steps.slice(0, 6) : steps

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between max-w-3xl mx-auto px-2 overflow-x-auto">
        {stepsToShow.map((step, idx) => {
          const Icon = step.icon
          const isComplete = currentStep > step.id
          const isCurrent = currentStep === step.id
          return (
            <div key={step.id} className="flex flex-col items-center relative shrink-0">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border-2 z-10',
                  isComplete && 'bg-accent border-accent text-primary shadow-lg shadow-accent/30',
                  isCurrent && 'bg-surface border-accent text-accent shadow-lg shadow-accent/20',
                  !isComplete && !isCurrent && 'bg-surface border-border text-muted',
                )}
              >
                {isComplete ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <span
                className={cn(
                  'text-xs mt-2 font-medium whitespace-nowrap transition-colors',
                  isComplete && 'text-accent',
                  isCurrent && 'text-foreground font-semibold',
                  !isComplete && !isCurrent && 'text-muted-light',
                )}
              >
                {step.label}
              </span>
              {idx < stepsToShow.length - 1 && (
                <div
                  className={cn(
                    'absolute top-5 left-[calc(50%+20px)] w-[calc(100%-40px)] h-[2px] -translate-y-1/2 transition-colors duration-500',
                    isComplete ? 'bg-accent' : 'bg-border',
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-5 text-center">
        <span className="text-sm text-muted">
          Step {currentStep} of 7 — {steps.find(s => s.id === currentStep)?.label}
        </span>
      </div>
    </div>
  )

  const renderStep1 = () => (
    <motion.div key="step1" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
          <Building className="w-8 h-8 text-accent" />
        </div>
        <h2 className="heading-h2">Business Information</h2>
        <p className="text-muted mt-1">Tell us about your business and contact details</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
        <div className="md:col-span-2">
          <Input label="Brand Name *" placeholder="e.g. Goldstar Shoes" value={formData.brandName} onChange={e => updateForm('brandName', e.target.value)} />
        </div>
        <Input label="Owner Name *" placeholder="Full name of owner/director" value={formData.ownerName} onChange={e => updateForm('ownerName', e.target.value)} />
        <Input label="Email *" type="email" placeholder="you@example.com" value={formData.email} onChange={e => updateForm('email', e.target.value)} />
        <Input label="Phone *" type="tel" placeholder="+977-98XXXXXXXX" value={formData.phone} onChange={e => updateForm('phone', e.target.value)} />
        <Input label="Website" placeholder="https://example.com" value={formData.website} onChange={e => updateForm('website', e.target.value)} />
        <Input label="Instagram" placeholder="https://instagram.com/yourbrand" value={formData.instagram} onChange={e => updateForm('instagram', e.target.value)} />
        <Input label="Facebook" placeholder="https://facebook.com/yourbrand" value={formData.facebook} onChange={e => updateForm('facebook', e.target.value)} />
      </div>
    </motion.div>
  )

  const renderStep2 = () => (
    <motion.div key="step2" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
          <Store className="w-8 h-8 text-accent" />
        </div>
        <h2 className="heading-h2">Brand Information</h2>
        <p className="text-muted mt-1">How do you want customers to see you?</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
        <div className="md:col-span-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-foreground">Brand Category *</label>
            <select value={formData.category} onChange={e => updateForm('category', e.target.value)} className="flex h-10 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary">
              <option value="">Select a category</option>
              {brandCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-foreground">Brand Story *</label>
            <textarea value={formData.brandStory} onChange={e => updateForm('brandStory', e.target.value)} placeholder="Tell your brand story in 500 characters..." maxLength={500} rows={4} className="flex w-full rounded-lg border border-border bg-white px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary resize-none" />
            <span className="text-xs text-muted text-right">{formData.brandStory.length}/500</span>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-foreground">Mission</label>
            <textarea value={formData.mission} onChange={e => updateForm('mission', e.target.value)} placeholder="What is your brand's mission?" maxLength={300} rows={3} className="flex w-full rounded-lg border border-border bg-white px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary resize-none" />
          </div>
        </div>
        <div className="grid gap-1.5">
          <label className="text-sm font-medium text-foreground">Founded Year *</label>
          <select value={formData.foundedYear} onChange={e => updateForm('foundedYear', e.target.value)} className="flex h-10 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary">
            <option value="">Select year</option>
            {foundedYears.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div className="grid gap-1.5">
          <label className="text-sm font-medium text-foreground">Target Audience</label>
          <select value={formData.targetAudience} onChange={e => updateForm('targetAudience', e.target.value)} className="flex h-10 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary">
            <option value="">Select audience</option>
            {targetAudiences.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
      </div>
    </motion.div>
  )

  const renderStep3 = () => (
    <motion.div key="step3" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-accent" />
        </div>
        <h2 className="heading-h2">Upload Required Documents</h2>
        <p className="text-muted mt-1">Click each card to upload (mock upload)</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {documents.map(doc => (
          <motion.div
            key={doc.id}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className={cn(
              'relative rounded-xl border-2 border-dashed p-5 transition-all cursor-pointer hover:border-accent/50 hover:bg-accent/5',
              doc.uploaded ? 'border-success bg-success/5' : doc.progress > 0 && !doc.uploaded ? 'border-accent' : 'border-border',
            )}
            onClick={() => !doc.uploaded && doc.progress === 0 && mockUpload(doc.id)}
          >
            {doc.uploaded && (
              <div className="absolute top-3 right-3">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
            )}
            <div className="flex flex-col items-center text-center gap-3">
              <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center', doc.type === 'pdf' ? 'bg-error/10' : 'bg-info/10')}>
                {doc.type === 'pdf' ? <File className="w-6 h-6 text-error" /> : <Image className="w-6 h-6 text-info" />}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{doc.name}</p>
                <p className="text-xs text-muted mt-0.5">{doc.size}</p>
              </div>
              {doc.progress > 0 && !doc.uploaded && (
                <div className="w-full mt-2">
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-accent rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${doc.progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-xs text-accent mt-1">{doc.progress}%</p>
                </div>
              )}
              {doc.uploaded && (
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="success" className="text-[10px] px-2 py-0.5">Uploaded</Badge>
                  <button onClick={e => { e.stopPropagation(); removeDoc(doc.id) }} className="p-1 hover:bg-error-light rounded transition-colors" aria-label="Remove document">
                    <X className="w-3.5 h-3.5 text-muted hover:text-error" />
                  </button>
                </div>
              )}
              {doc.progress === 0 && !doc.uploaded && (
                <div className="flex items-center gap-1.5">
                  <Upload className="w-4 h-4 text-muted-light" />
                  <span className="text-xs text-muted">Click to upload</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )

  const renderStep4 = () => (
    <motion.div key="step4" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-accent" />
        </div>
        <h2 className="heading-h2">Review Your Application</h2>
        <p className="text-muted mt-1">Please verify all information before submitting</p>
      </div>
      <div className="max-w-2xl mx-auto space-y-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Building className="w-4 h-4 text-accent" />
                Business Information
              </h3>
              <button onClick={() => handleEdit(1)} className="text-xs text-accent hover:text-accent-hover font-medium flex items-center gap-1 transition-colors">
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {formData.brandName && <><span className="text-muted">Brand Name</span><span className="text-foreground font-medium">{formData.brandName}</span></>}
              {formData.ownerName && <><span className="text-muted">Owner Name</span><span className="text-foreground font-medium">{formData.ownerName}</span></>}
              {formData.email && <><span className="text-muted">Email</span><span className="text-foreground font-medium">{formData.email}</span></>}
              {formData.phone && <><span className="text-muted">Phone</span><span className="text-foreground font-medium">{formData.phone}</span></>}
              {formData.website && <><span className="text-muted">Website</span><span className="text-foreground font-medium">{formData.website}</span></>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Store className="w-4 h-4 text-accent" />
                Brand Information
              </h3>
              <button onClick={() => handleEdit(2)} className="text-xs text-accent hover:text-accent-hover font-medium flex items-center gap-1 transition-colors">
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {formData.category && <><span className="text-muted">Category</span><span className="text-foreground font-medium">{formData.category}</span></>}
              {formData.brandStory && <><span className="text-muted">Brand Story</span><span className="text-foreground font-medium line-clamp-2">{formData.brandStory}</span></>}
              {formData.mission && <><span className="text-muted">Mission</span><span className="text-foreground font-medium line-clamp-2">{formData.mission}</span></>}
              {formData.foundedYear && <><span className="text-muted">Founded</span><span className="text-foreground font-medium">{formData.foundedYear}</span></>}
              {formData.targetAudience && <><span className="text-muted">Target Audience</span><span className="text-foreground font-medium">{formData.targetAudience}</span></>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <FileText className="w-4 h-4 text-accent" />
                Documents
              </h3>
              <button onClick={() => handleEdit(3)} className="text-xs text-accent hover:text-accent-hover font-medium flex items-center gap-1 transition-colors">
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="space-y-2 text-sm">
              {documents.map(doc => (
                <div key={doc.id} className="flex items-center gap-2">
                  {doc.uploaded ? <CheckCircle className="w-4 h-4 text-success" /> : <X className="w-4 h-4 text-error" />}
                  <span className="text-foreground">{doc.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )

  const renderStep5 = () => (
    <motion.div key="step5" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <CheckCircle className="w-10 h-10 text-accent" />
        </motion.div>
      </motion.div>
      <div>
        <h2 className="heading-h2">Application Submitted!</h2>
        <p className="text-muted mt-2">We've received your application</p>
      </div>
      <div className="max-w-md mx-auto bg-surface rounded-xl border border-border p-6 space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Application ID</span>
          <span className="text-foreground font-mono font-bold">{applicationId}</span>
        </div>
        <Separator />
        <div className="flex items-center gap-3 text-sm">
          <Clock className="w-4 h-4 text-accent shrink-0" />
          <span className="text-muted">Estimated review time: <strong className="text-foreground">2-3 business days</strong></span>
        </div>
        <Separator />
        <div className="flex items-center gap-3 text-sm">
          <Mail className="w-4 h-4 text-muted shrink-0" />
          <span className="text-muted">We'll notify you at <strong className="text-foreground">{formData.email || 'your email'}</strong></span>
        </div>
        <Separator />
        <div className="flex items-center gap-3 text-sm">
          <HelpCircle className="w-4 h-4 text-muted shrink-0" />
          <span className="text-muted">Need help? <a href="mailto:seller@nepahub.com" className="text-accent hover:text-accent-hover font-medium transition-colors">seller@nepahub.com</a></span>
        </div>
      </div>
    </motion.div>
  )

  const renderStep6 = () => {
    const statusConfigs: Record<AppStatus, { icon: any; title: string; desc: string; color: string; bg: string }> = {
      'pending': {
        icon: Clock, title: 'Application Under Review', desc: 'Our team is reviewing your application. This typically takes 2-3 business days.',
        color: 'text-accent', bg: 'bg-accent/10',
      },
      'approved': {
        icon: CheckCircle, title: 'Application Approved!', desc: 'Congratulations! Your brand has been approved. Set up your store to start selling.',
        color: 'text-success', bg: 'bg-success/10',
      },
      'rejected': {
        icon: Ban, title: 'Application Not Approved', desc: 'Unfortunately, we cannot approve your application at this time. You may reapply after 30 days.',
        color: 'text-error', bg: 'bg-error/10',
      },
      'needs-info': {
        icon: AlertCircle, title: 'Additional Information Needed', desc: 'We need more details to process your application. Please check your email and update your application.',
        color: 'text-accent', bg: 'bg-accent/10',
      },
    }

    const config = statusConfigs[appStatus]
    const Icon = config.icon

    return (
      <motion.div key="step6" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6">
        <div className="text-center mb-8">
          <div className={cn('w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4', config.bg)}>
            <Icon className={cn('w-10 h-10', config.color)} />
          </div>
          <h2 className="heading-h2">{config.title}</h2>
          <p className="text-muted mt-2 max-w-md mx-auto">{config.desc}</p>
        </div>

        <div className="max-w-md mx-auto bg-surface rounded-xl border border-border p-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Application ID</span>
            <span className="text-foreground font-mono font-bold">{applicationId}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Submitted</span>
            <span className="text-foreground font-medium">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Status</span>
            <Badge variant={appStatus === 'approved' ? 'success' : appStatus === 'rejected' ? 'error' : 'warning'}>
              {appStatus === 'pending' ? 'Pending Review' : appStatus === 'approved' ? 'Approved' : appStatus === 'rejected' ? 'Rejected' : 'Needs Info'}
            </Badge>
          </div>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          {appStatus === 'pending' && (
            <Button variant="outline" onClick={() => setStatusChecked(true)}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Check for Updates
            </Button>
          )}
          {appStatus === 'approved' && statusChecked && (
            <Button variant="accent-soft" onClick={() => { setCurrentStep(7) }}>
              Set Up Your Store <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          {(appStatus === 'rejected' || appStatus === 'needs-info') && (
            <Button variant="outline" onClick={() => navigate('/help')}>
              <HelpCircle className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          )}
        </div>

        {!statusChecked && (
          <div className="flex justify-center">
            <Button variant="accent" onClick={() => {
              setAppStatus('approved')
              setStatusChecked(true)
            }}>
              Simulate Approval <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </motion.div>
    )
  }

  const renderStep7 = () => (
    <motion.div key="step7" variants={fadeSlide} initial="hidden" animate="visible" exit="exit" className="space-y-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
        className="relative w-24 h-24 mx-auto"
      >
        <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <CheckCircle className="w-12 h-12 text-success" />
          </motion.div>
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute -top-1 -right-1 w-8 h-8 bg-success rounded-full flex items-center justify-center"
        >
          <Check className="w-4 h-4 text-white" />
        </motion.div>
      </motion.div>
      <div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="heading-h2"
        >
          Welcome to NepaHub Seller!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-muted mt-2"
        >
          Your brand is now ready to sell across Nepal
        </motion.p>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        className="max-w-lg mx-auto bg-surface rounded-xl border border-border p-6 space-y-4 text-left"
      >
        <h3 className="font-semibold text-foreground">Quick Start Checklist</h3>
        <div className="space-y-3">
          {[
            { label: 'Set up your store profile', done: true },
            { label: 'Add your first 5 products', done: false },
            { label: 'Upload product photos', done: false },
            { label: 'Configure shipping settings', done: false },
            { label: 'Go live and start selling', done: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-sm">
              <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0', item.done ? 'border-success bg-success' : 'border-border')}>
                {item.done && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className={item.done ? 'text-muted line-through' : 'text-foreground'}>{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4"
      >
        <Button size="lg" variant="accent-soft" className="px-8" onClick={() => navigate('/brand-dashboard')}>
          <Store className="w-4 h-4 mr-2" />
          Go to Dashboard
        </Button>
        <Button size="lg" variant="outline" className="px-8" onClick={() => navigate('/brand-dashboard?tab=products')}>
          <Package className="w-4 h-4 mr-2" />
          Add Products
        </Button>
      </motion.div>
    </motion.div>
  )

  const renderStep = () => {
    switch (currentStep) {
      case 1: return renderStep1()
      case 2: return renderStep2()
      case 3: return renderStep3()
      case 4: return renderStep4()
      case 5: return renderStep5()
      case 6: return renderStep6()
      case 7: return renderStep7()
      default: return null
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h1 className="heading-h2 text-foreground">Become a Seller</h1>
            <p className="text-muted mt-2">Join NepaHub and grow your brand nationwide</p>
          </div>

          {currentStep <= 5 && renderStepIndicator()}

          <Card>
            <CardContent className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitting ? (
                  <motion.div
                    key="submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16"
                  >
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}>
                      <Loader className="w-10 h-10 text-accent" />
                    </motion.div>
                    <p className="text-sm text-muted mt-4">Submitting your application...</p>
                  </motion.div>
                ) : (
                  renderStep()
                )}
              </AnimatePresence>

              {(currentStep < 5 || currentStep === 6) && !submitting && (
                <div className="flex items-center justify-between pt-8 mt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    onClick={currentStep === 6 && statusChecked ? () => setCurrentStep(7) : handlePrev}
                    disabled={currentStep === 1}
                    className="gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {currentStep === 6 ? (statusChecked ? 'Continue' : 'Back') : 'Back'}
                  </Button>
                  <div className="flex items-center gap-3">
                    {currentStep < 4 && (
                      <span className="text-xs text-muted">
                        All fields required
                      </span>
                    )}
                    <Button
                      onClick={handleNext}
                      disabled={currentStep <= 4 && !canProceed()}
                      variant="accent-soft"
                      className="gap-2"
                    >
                      {currentStep === 4 ? 'Submit Application' : currentStep === 5 ? 'Check Status' : currentStep === 6 && statusChecked ? 'Continue to Dashboard' : 'Continue'}
                      {(currentStep === 4 || currentStep === 6) && <ArrowRight className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
