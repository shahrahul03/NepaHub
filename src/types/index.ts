export interface Brand {
  id: string
  name: string
  slug: string
  logo: string
  coverImage: string
  story: string
  description: string
  mission: string
  founderName: string
  founderMessage: string
  category: BrandCategory
  productCount: number
  foundedYear: number
  origin: string
  sustainability: boolean
  featured: boolean
  socialLinks: {
    instagram?: string
    facebook?: string
    twitter?: string
    website?: string
  }
  images: string[]
  timeline?: BrandMilestone[]
  manufacturing?: string
  sustainabilityPractices?: string[]
  awards?: string[]
  socialImpact?: string
  trustBadges?: TrustBadgeType[]
  isVerified?: boolean
}

export interface BrandMilestone {
  year: number
  title: string
  description: string
}

export type TrustBadgeType = 'verified-nepali' | 'handcrafted' | 'sustainable' | 'export-quality' | 'authentic'

export const TRUST_BADGE_LABELS: Record<TrustBadgeType, string> = {
  'verified-nepali': 'Verified Nepali Brand',
  'handcrafted': 'Handcrafted',
  'sustainable': 'Sustainable',
  'export-quality': 'Export Quality',
  'authentic': 'Authentic Nepali Product',
}

export type BrandCategory = 'footwear' | 'outdoor' | 'clothing' | 'sustainable' | 'accessories'

export interface Product {
  id: string
  name: string
  slug: string
  brandId: string
  brandName: string
  description: string
  category: ProductCategory
  subcategory: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  images: string[]
  colors: ProductColor[]
  sizes: string[]
  gender: 'male' | 'female' | 'unisex'
  material: string
  sustainability: boolean
  isNew: boolean
  isBestSeller: boolean
  tags: string[]
  inStock: boolean
  createdAt: string
}

export interface ProductColor {
  name: string
  hex: string
  image?: string
}

export type ProductCategory = 'footwear' | 'clothing' | 'outdoor' | 'accessories'

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar: string
  rating: number
  title: string
  comment: string
  date: string
  likes: number
  images?: string[]
}

export interface CartItem {
  productId: string
  product: Product
  quantity: number
  size: string
  color: string
  brandId: string
  brandName: string
}

export interface WishlistItem {
  productId: string
  product: Product
  addedAt: string
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  authorAvatar: string
  category: 'made-in-nepal' | 'sustainability' | 'fashion-trends' | 'outdoor-guides'
  image: string
  date: string
  readTime: string
  tags: string[]
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  subtotal: number
  shipping: number
  discount: number
  status: OrderStatus
  trackingNumber?: string
  deliveryPartner?: string
  estimatedDelivery?: string
  timeline: OrderTimelineEntry[]
  date: string
  shippingAddress: Address
  paymentMethod: string
  brandBreakdown?: { brandName: string; brandId: string; subtotal: number }[]
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled' | 'return-requested' | 'return-approved' | 'return-picked' | 'refunded'

export interface OrderTimelineEntry {
  status: OrderStatus
  date: string
  description: string
}

export interface ReturnRequest {
  id: string
  orderId: string
  productId: string
  reason: ReturnReason
  status: ReturnStatus
  details: string
  date: string
  timeline: { status: string; date: string; description: string }[]
}

export type ReturnReason = 'wrong-size' | 'damaged' | 'wrong-item' | 'quality-issue'

export const RETURN_REASON_LABELS: Record<ReturnReason, string> = {
  'wrong-size': 'Wrong Size',
  'damaged': 'Damaged Product',
  'wrong-item': 'Wrong Item Received',
  'quality-issue': 'Quality Issue',
}

export type ReturnStatus = 'requested' | 'approved' | 'picked-up' | 'refunded' | 'rejected'

export interface Address {
  id: string
  fullName: string
  street: string
  city: string
  state: string
  zip: string
  phone: string
  isDefault: boolean
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  phone: string
  addresses: Address[]
  orders: Order[]
  preferences: {
    styleQuizCompleted: boolean
    gender?: string
    stylePreference?: string
    budget?: string
    favoriteColors?: string[]
  }
}

export interface OutfitItem {
  type: 'shoes' | 'tops' | 'bottoms' | 'accessories'
  product: Product | null
}

export interface RewardTransaction {
  id: string
  points: number
  type: 'earned' | 'redeemed'
  description: string
  date: string
  orderId?: string
}

export interface Reward {
  id: string
  title: string
  description: string
  pointsRequired: number
  type: 'coupon' | 'product' | 'free-shipping'
  value: string
  expiresAt: string
}

export interface SupportTicket {
  id: string
  subject: string
  message: string
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  date: string
  category: 'order' | 'product' | 'payment' | 'return' | 'brand' | 'other'
  lastMessage?: string
}

export interface AppNotification {
  id: string
  title: string
  message: string
  type: string
  read: boolean
  date: string
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  currency: string
  language: string
  emailNotifications: boolean
  pushNotifications: boolean
}

export interface SellerDraft {
  businessName: string
  businessType: string
  brandName: string
  brandCategory: string
  brandStory: string
  documents: { type: string; file: string; name: string }[]
  step: number
  completed: boolean
}

export interface BrandAnalytics {
  views: number
  clicks: number
  orders: number
  conversionRate: number
  revenue: number
  topProducts: { productId: string; productName: string; sales: number; revenue: number }[]
  monthlyRevenue: { month: string; revenue: number }[]
}

export interface PlatformStats {
  totalBrands: number
  totalProducts: number
  totalOrders: number
  happyCustomers: number
  nationwideDelivery: boolean
  monthlyGrowth: { month: string; brands: number; products: number; orders: number }[]
}

export interface FAQItem {
  id: string
  question: string
  answer: string
  category: 'orders' | 'shipping' | 'returns' | 'brands' | 'payments' | 'account'
}
