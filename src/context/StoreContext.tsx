import { createContext, useContext, useReducer, useEffect, useState, type ReactNode } from 'react'
import { loadState, saveState } from '@/lib/storage'
import type { CartItem, WishlistItem, Product, OutfitItem, Order, OrderStatus, ReturnRequest, RewardTransaction, Reward, SupportTicket, PlatformStats, FAQItem, SellerDraft, UserPreferences } from '@/types'

interface StoreState {
  cart: CartItem[]
  wishlist: WishlistItem[]
  user: { name: string; email: string; avatar: string }
  outfitBuilder: OutfitItem[]
  recentlyViewed: Product[]
  searchHistory: string[]
  followedBrands: string[]
  rewardPoints: number
  rewardTransactions: RewardTransaction[]
  availableRewards: Reward[]
  returnRequests: ReturnRequest[]
  supportTickets: SupportTicket[]
  notifications: { id: string; title: string; message: string; type: string; read: boolean; date: string }[]
  orders: Order[]
  sellerDraft: SellerDraft | null
  preferences: UserPreferences
  platformStats: PlatformStats
  faqs: FAQItem[]
}

type Action =
  | { type: 'HYDRATE'; payload: Partial<StoreState> }
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number; size: string; color: string } }
  | { type: 'REMOVE_FROM_CART'; payload: { productId: string } }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_WISHLIST'; payload: { product: Product } }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: { productId: string } }
  | { type: 'SET_OUTFIT_ITEM'; payload: { type: 'shoes' | 'tops' | 'bottoms' | 'accessories'; product: Product | null } }
  | { type: 'CLEAR_OUTFIT' }
  | { type: 'ADD_RECENTLY_VIEWED'; payload: { product: Product } }
  | { type: 'CLEAR_RECENTLY_VIEWED' }
  | { type: 'ADD_SEARCH_HISTORY'; payload: { query: string } }
  | { type: 'CLEAR_SEARCH_HISTORY' }
  | { type: 'FOLLOW_BRAND'; payload: { brandId: string } }
  | { type: 'UNFOLLOW_BRAND'; payload: { brandId: string } }
  | { type: 'ADD_REWARD_POINTS'; payload: { points: number; description: string; orderId?: string } }
  | { type: 'REDEEM_POINTS'; payload: { points: number; rewardId: string } }
  | { type: 'ADD_RETURN_REQUEST'; payload: { returnRequest: ReturnRequest } }
  | { type: 'UPDATE_RETURN_STATUS'; payload: { id: string; status: string } }
  | { type: 'ADD_TICKET'; payload: { ticket: SupportTicket } }
  | { type: 'UPDATE_TICKET_STATUS'; payload: { id: string; status: string } }
  | { type: 'ADD_NOTIFICATION'; payload: { notification: { id: string; title: string; message: string; type: string; read: boolean; date: string } } }
  | { type: 'MARK_NOTIFICATION_READ'; payload: { id: string } }
  | { type: 'ADD_ORDER'; payload: { order: Order } }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { id: string; status: OrderStatus; description: string } }
  | { type: 'UPDATE_SELLER_DRAFT'; payload: { draft: SellerDraft } }
  | { type: 'CLEAR_SELLER_DRAFT' }
  | { type: 'UPDATE_PREFERENCES'; payload: { preferences: Partial<UserPreferences> } }

const deliveredOrder: Order = {
  id: 'ORD-2026-001',
  items: [
    { productId: 'prod-001', product: { id: 'prod-001', name: 'Classic Runner Pro', slug: 'classic-runner-pro', brandId: 'goldstar-shoes', brandName: 'Goldstar Shoes', description: 'Premium running shoes', category: 'footwear', subcategory: 'Running Shoes', price: 4999, rating: 4.5, reviewCount: 128, images: ['https://placehold.co/600x800/0F172A/FFFFFF?text=Runner+Pro+1'], colors: [{ name: 'Black', hex: '#000000' }], sizes: ['8', '9', '10', '11'], gender: 'unisex', material: 'Mesh', sustainability: true, isNew: false, isBestSeller: true, tags: ['running', 'comfort'], inStock: true, createdAt: '2025-01-15' }, quantity: 1, size: '10', color: 'Black', brandId: 'goldstar-shoes', brandName: 'Goldstar Shoes' },
  ],
  total: 5298, subtotal: 4999, shipping: 299, discount: 0,
  status: 'delivered', trackingNumber: 'NP-TRK-928374', deliveryPartner: 'Nepal Post',
  estimatedDelivery: '2026-06-10', date: '2026-06-01',
  shippingAddress: { id: 'addr-1', fullName: 'Rojina Sharma', street: 'Durbar Marg', city: 'Kathmandu', state: 'Bagmati', zip: '44600', phone: '+977-9841234567', isDefault: true },
  paymentMethod: 'Cash on Delivery',
  timeline: [
    { status: 'confirmed', date: '2026-06-01T10:30:00', description: 'Order placed successfully' },
    { status: 'processing', date: '2026-06-01T14:00:00', description: 'Brand is processing your order' },
    { status: 'packed', date: '2026-06-03T09:00:00', description: 'Item has been packed and ready for shipment' },
    { status: 'shipped', date: '2026-06-04T16:00:00', description: 'Package shipped via Nepal Post' },
    { status: 'out-for-delivery', date: '2026-06-06T08:00:00', description: 'Out for delivery' },
    { status: 'delivered', date: '2026-06-06T14:30:00', description: 'Delivered successfully' },
  ],
  brandBreakdown: [{ brandName: 'Goldstar Shoes', brandId: 'goldstar-shoes', subtotal: 4999 }],
}

const shippedOrder: Order = {
  id: 'ORD-2026-002',
  items: [
    { productId: 'prod-050', product: { id: 'prod-050', name: 'Hemp Linen Shirt', slug: 'hemp-linen-shirt', brandId: 'sparsha', brandName: 'Sparsha', description: 'Sustainable hemp shirt', category: 'clothing', subcategory: 'Shirts', price: 3299, rating: 4.3, reviewCount: 56, images: ['https://placehold.co/600x800/059669/FFFFFF?text=Hemp+Shirt+1'], colors: [{ name: 'Natural', hex: '#C4A882' }], sizes: ['S', 'M', 'L', 'XL'], gender: 'unisex', material: 'Hemp', sustainability: true, isNew: true, isBestSeller: false, tags: ['sustainable', 'hemp'], inStock: true, createdAt: '2026-05-01' }, quantity: 2, size: 'M', color: 'Natural', brandId: 'sparsha', brandName: 'Sparsha' },
    { productId: 'prod-080', product: { id: 'prod-080', name: 'Urban Backpack', slug: 'urban-backpack', brandId: 'mheecha', brandName: 'Mheecha', description: 'Stylish urban backpack', category: 'accessories', subcategory: 'Bags', price: 2499, rating: 4.6, reviewCount: 89, images: ['https://placehold.co/600x800/1E40AF/FFFFFF?text=Backpack+1'], colors: [{ name: 'Navy', hex: '#1E40AF' }], sizes: ['One Size'], gender: 'unisex', material: 'Canvas', sustainability: false, isNew: false, isBestSeller: true, tags: ['backpack', 'urban'], inStock: true, createdAt: '2025-11-20' }, quantity: 1, size: 'One Size', color: 'Navy', brandId: 'mheecha', brandName: 'Mheecha' },
  ],
  total: 9097, subtotal: 8797, shipping: 299, discount: 0,
  status: 'shipped', trackingNumber: 'NP-TRK-837261', deliveryPartner: 'DT Express',
  estimatedDelivery: '2026-06-25', date: '2026-06-15',
  shippingAddress: { id: 'addr-1', fullName: 'Rojina Sharma', street: 'Durbar Marg', city: 'Kathmandu', state: 'Bagmati', zip: '44600', phone: '+977-9841234567', isDefault: true },
  paymentMethod: 'Khalti',
  timeline: [
    { status: 'confirmed', date: '2026-06-15T09:00:00', description: 'Order placed successfully' },
    { status: 'processing', date: '2026-06-15T13:00:00', description: 'Brand is processing your order' },
    { status: 'packed', date: '2026-06-17T10:00:00', description: 'Items packed and ready' },
    { status: 'shipped', date: '2026-06-18T15:00:00', description: 'Package shipped via DT Express' },
  ],
  brandBreakdown: [
    { brandName: 'Sparsha', brandId: 'sparsha', subtotal: 6598 },
    { brandName: 'Mheecha', brandId: 'mheecha', subtotal: 2499 },
  ],
}

const processingOrder: Order = {
  id: 'ORD-2026-003',
  items: [
    { productId: 'prod-020', product: { id: 'prod-020', name: 'Everest Trek Jacket', slug: 'everest-trek-jacket', brandId: 'jacket-house', brandName: 'Jacket House', description: 'Warm trekking jacket', category: 'outdoor', subcategory: 'Jackets', price: 8999, rating: 4.7, reviewCount: 201, images: ['https://placehold.co/600x800/DC2626/FFFFFF?text=Jacket+1'], colors: [{ name: 'Red', hex: '#DC2626' }], sizes: ['S', 'M', 'L', 'XL', 'XXL'], gender: 'unisex', material: 'Polyester', sustainability: true, isNew: true, isBestSeller: true, tags: ['trekking', 'waterproof', 'winter'], inStock: true, createdAt: '2026-05-10' }, quantity: 1, size: 'L', color: 'Red', brandId: 'jacket-house', brandName: 'Jacket House' },
  ],
  total: 8999, subtotal: 8999, shipping: 0, discount: 0,
  status: 'processing', estimatedDelivery: '2026-06-28', date: '2026-06-20',
  shippingAddress: { id: 'addr-1', fullName: 'Rojina Sharma', street: 'Durbar Marg', city: 'Kathmandu', state: 'Bagmati', zip: '44600', phone: '+977-9841234567', isDefault: true },
  paymentMethod: 'eSewa',
  timeline: [
    { status: 'confirmed', date: '2026-06-20T11:00:00', description: 'Order placed successfully' },
    { status: 'processing', date: '2026-06-20T15:00:00', description: 'Brand is processing your order' },
  ],
  brandBreakdown: [{ brandName: 'Jacket House', brandId: 'jacket-house', subtotal: 8999 }],
}

const mockRewardTransactions: RewardTransaction[] = [
  { id: 'rt-001', points: 250, type: 'earned', description: 'Order ORD-2026-001', date: '2026-06-01', orderId: 'ORD-2026-001' },
  { id: 'rt-002', points: 500, type: 'earned', description: 'Order ORD-2026-002', date: '2026-06-15', orderId: 'ORD-2026-002' },
  { id: 'rt-003', points: 200, type: 'earned', description: 'Sign up bonus', date: '2026-05-01' },
  { id: 'rt-004', points: 500, type: 'earned', description: 'Order ORD-2026-003', date: '2026-06-20', orderId: 'ORD-2026-003' },
]

const mockRewards: Reward[] = [
  { id: 'rw-001', title: '10% Off Coupon', description: 'Get 10% off on your next order', pointsRequired: 500, type: 'coupon', value: '10% OFF', expiresAt: '2026-12-31' },
  { id: 'rw-002', title: 'Free Shipping', description: 'Free shipping on any order', pointsRequired: 800, type: 'free-shipping', value: 'FREE SHIPPING', expiresAt: '2026-12-31' },
  { id: 'rw-003', title: 'Free Product', description: 'Get a free Nepali accessory', pointsRequired: 1200, type: 'product', value: 'FREE PRODUCT', expiresAt: '2026-12-31' },
]

const mockFaqs: FAQItem[] = [
  { id: 'faq-001', question: 'How long does delivery take?', answer: 'Delivery typically takes 3-7 business days within Nepal, depending on your location.', category: 'shipping' },
  { id: 'faq-002', question: 'What is the return policy?', answer: 'You can return products within 7 days of delivery. Items must be unused and in original packaging.', category: 'returns' },
  { id: 'faq-003', question: 'How do I track my order?', answer: 'Go to My Orders section and click Track Order. You will see real-time updates.', category: 'orders' },
  { id: 'faq-004', question: 'Are all products truly made in Nepal?', answer: 'Yes, every brand on NepaHub is verified as a Made-in-Nepal brand with authentic Nepali craftsmanship.', category: 'brands' },
  { id: 'faq-005', question: 'What payment methods are accepted?', answer: 'We accept Cash on Delivery, eSewa, Khalti, and credit/debit cards.', category: 'payments' },
  { id: 'faq-006', question: 'How do I create an account?', answer: 'Click on Profile icon and sign up with your email or phone number.', category: 'account' },
  { id: 'faq-007', question: 'Can I cancel my order?', answer: 'Orders can be cancelled within 24 hours of placement before they are processed by the brand.', category: 'orders' },
  { id: 'faq-008', question: 'How do NepaPoints work?', answer: 'Earn 1 NepaPoint for every Rs 50 spent. Redeem points for coupons, free shipping, and products.', category: 'account' },
]

function buildDefaultState(): StoreState {
  return {
    cart: [],
    wishlist: [],
    user: { name: 'Rojina Sharma', email: 'rojina@example.com', avatar: 'https://placehold.co/100x100/F59E0B/FFFFFF?text=RS' },
    outfitBuilder: [
      { type: 'shoes', product: null },
      { type: 'tops', product: null },
      { type: 'bottoms', product: null },
      { type: 'accessories', product: null },
    ],
    recentlyViewed: [],
    searchHistory: [],
    followedBrands: ['goldstar-shoes', 'sparsha'],
    rewardPoints: 1450,
    rewardTransactions: mockRewardTransactions,
    availableRewards: mockRewards,
    returnRequests: [],
    supportTickets: [
      { id: 'st-001', subject: 'Size exchange for Hemp Shirt', message: 'I ordered a size M but need size L.', status: 'open', date: '2026-06-18', category: 'return', lastMessage: 'We are looking into this.' },
    ],
    notifications: [
      { id: 'n-001', title: 'Order Delivered', message: 'Your Goldstar Shoes order has been delivered.', type: 'order', read: false, date: '2026-06-06' },
      { id: 'n-002', title: 'Order Shipped', message: 'Your Sparsha order has been shipped via DT Express.', type: 'order', read: false, date: '2026-06-18' },
      { id: 'n-003', title: 'Points Earned', message: 'You earned 500 NepaPoints for your purchase.', type: 'reward', read: true, date: '2026-06-15' },
    ],
    orders: [deliveredOrder, shippedOrder, processingOrder],
    sellerDraft: null,
    preferences: {
      theme: 'light',
      currency: 'NPR',
      language: 'en',
      emailNotifications: true,
      pushNotifications: false,
    },
    platformStats: {
      totalBrands: 24, totalProducts: 150, totalOrders: 5000, happyCustomers: 5000, nationwideDelivery: true,
      monthlyGrowth: [
        { month: 'Jan', brands: 18, products: 90, orders: 350 },
        { month: 'Feb', brands: 19, products: 100, orders: 420 },
        { month: 'Mar', brands: 20, products: 110, orders: 480 },
        { month: 'Apr', brands: 21, products: 120, orders: 550 },
        { month: 'May', brands: 22, products: 135, orders: 620 },
        { month: 'Jun', brands: 24, products: 150, orders: 700 },
      ],
    },
    faqs: mockFaqs,
  }
}

function storeReducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload }

    case 'ADD_TO_CART': {
      const { product, quantity, size, color } = action.payload
      const productId = product.slug || product.id
      const existing = state.cart.find(
        (item) => item.productId === productId && item.size === size && item.color === color
      )
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === productId && item.size === size && item.color === color
              ? { ...item, quantity: item.quantity + quantity, brandId: product.brandId, brandName: product.brandName }
              : item
          ),
        }
      }
      return {
        ...state,
        cart: [...state.cart, { productId, product, quantity, size, color, brandId: product.brandId, brandName: product.brandName }],
      }
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.productId !== action.payload.productId) }
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.payload.productId ? { ...item, quantity: action.payload.quantity } : item
        ),
      }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'TOGGLE_WISHLIST': {
      const productId = action.payload.product.slug || action.payload.product.id
      const exists = state.wishlist.find((item) => item.productId === productId)
      if (exists) {
        return { ...state, wishlist: state.wishlist.filter((item) => item.productId !== productId) }
      }
      return { ...state, wishlist: [...state.wishlist, { productId, product: action.payload.product, addedAt: new Date().toISOString() }] }
    }
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, wishlist: state.wishlist.filter((item) => item.productId !== action.payload.productId) }
    case 'SET_OUTFIT_ITEM':
      return {
        ...state,
        outfitBuilder: state.outfitBuilder.map((item) =>
          item.type === action.payload.type ? { ...item, product: action.payload.product } : item
        ),
      }
    case 'CLEAR_OUTFIT':
      return { ...state, outfitBuilder: buildDefaultState().outfitBuilder.map((item) => ({ ...item })) }
    case 'ADD_RECENTLY_VIEWED': {
      const filtered = state.recentlyViewed.filter((p) => p.id !== action.payload.product.id)
      return { ...state, recentlyViewed: [action.payload.product, ...filtered].slice(0, 10) }
    }
    case 'CLEAR_RECENTLY_VIEWED':
      return { ...state, recentlyViewed: [] }
    case 'ADD_SEARCH_HISTORY': {
      const q = action.payload.query.trim()
      if (!q) return state
      const filtered = state.searchHistory.filter((s) => s.toLowerCase() !== q.toLowerCase())
      return { ...state, searchHistory: [q, ...filtered].slice(0, 50) }
    }
    case 'CLEAR_SEARCH_HISTORY':
      return { ...state, searchHistory: [] }
    case 'FOLLOW_BRAND':
      if (state.followedBrands.includes(action.payload.brandId)) return state
      return { ...state, followedBrands: [...state.followedBrands, action.payload.brandId] }
    case 'UNFOLLOW_BRAND':
      return { ...state, followedBrands: state.followedBrands.filter((b) => b !== action.payload.brandId) }
    case 'ADD_REWARD_POINTS':
      return {
        ...state,
        rewardPoints: state.rewardPoints + action.payload.points,
        rewardTransactions: [
          { id: `rt-${Date.now()}`, points: action.payload.points, type: 'earned', description: action.payload.description, date: new Date().toISOString().split('T')[0], orderId: action.payload.orderId },
          ...state.rewardTransactions,
        ],
      }
    case 'REDEEM_POINTS':
      return {
        ...state,
        rewardPoints: state.rewardPoints - action.payload.points,
        rewardTransactions: [
          { id: `rt-${Date.now()}`, points: -action.payload.points, type: 'redeemed', description: `Redeemed for reward ${action.payload.rewardId}`, date: new Date().toISOString().split('T')[0] },
          ...state.rewardTransactions,
        ],
      }
    case 'ADD_RETURN_REQUEST':
      return { ...state, returnRequests: [...state.returnRequests, action.payload.returnRequest] }
    case 'UPDATE_RETURN_STATUS':
      return {
        ...state,
        returnRequests: state.returnRequests.map((r) =>
          r.id === action.payload.id ? { ...r, status: action.payload.status as ReturnRequest['status'] } : r
        ),
      }
    case 'ADD_TICKET':
      return { ...state, supportTickets: [...state.supportTickets, action.payload.ticket] }
    case 'UPDATE_TICKET_STATUS':
      return {
        ...state,
        supportTickets: state.supportTickets.map((t) =>
          t.id === action.payload.id ? { ...t, status: action.payload.status as SupportTicket['status'] } : t
        ),
      }
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload.notification, ...state.notifications] }
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.payload.id ? { ...n, read: true } : n
        ),
      }
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload.order] }
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.payload.id
            ? {
                ...o,
                status: action.payload.status,
                timeline: [
                  ...o.timeline,
                  { status: action.payload.status, date: new Date().toISOString(), description: action.payload.description },
                ],
              }
            : o
        ),
      }
    case 'UPDATE_SELLER_DRAFT':
      return { ...state, sellerDraft: action.payload.draft }
    case 'CLEAR_SELLER_DRAFT':
      return { ...state, sellerDraft: null }
    case 'UPDATE_PREFERENCES':
      return { ...state, preferences: { ...state.preferences, ...action.payload.preferences } }
    default:
      return state
  }
}

interface StoreContextType extends StoreState {
  cartCount: number
  wishlistCount: number
  unreadNotifications: number
  isInWishlist: (productId: string) => boolean
  getCartTotal: () => number
  addToCart: (product: Product, quantity: number, size: string, color: string) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  setOutfitItem: (type: 'shoes' | 'tops' | 'bottoms' | 'accessories', product: Product | null) => void
  clearOutfit: () => void
  addRecentlyViewed: (product: Product) => void
  clearRecentlyViewed: () => void
  addSearchHistory: (query: string) => void
  clearSearchHistory: () => void
  isFollowingBrand: (brandId: string) => boolean
  toggleFollowBrand: (brandId: string) => void
  addRewardPoints: (points: number, description: string, orderId?: string) => void
  redeemPoints: (points: number, rewardId: string) => void
  addReturnRequest: (returnRequest: ReturnRequest) => void
  updateReturnStatus: (id: string, status: string) => void
  addTicket: (ticket: SupportTicket) => void
  updateTicketStatus: (id: string, status: string) => void
  addNotification: (notification: { id: string; title: string; message: string; type: string; read: boolean; date: string }) => void
  markNotificationRead: (id: string) => void
  addOrder: (order: Order) => void
  updateOrderStatus: (id: string, status: OrderStatus, description: string) => void
  getOrdersByStatus: (status: string) => Order[]
  getPointsBalance: () => number
  updateSellerDraft: (draft: SellerDraft) => void
  clearSellerDraft: () => void
  updatePreferences: (preferences: Partial<UserPreferences>) => void
}

const StoreContext = createContext<StoreContextType | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrating, setHydrating] = useState(true)
  const [state, dispatch] = useReducer(storeReducer, null, () => buildDefaultState())

  useEffect(() => {
    const stored = loadState()
    if (stored) {
      const mergedOrders = [...state.orders]
      for (const o of stored.orders) {
        const idx = mergedOrders.findIndex((m) => m.id === o.id)
        if (idx >= 0) {
          mergedOrders[idx] = o
        } else {
          mergedOrders.push(o)
        }
      }
      dispatch({
        type: 'HYDRATE',
        payload: {
          cart: stored.cart,
          wishlist: stored.wishlist,
          orders: mergedOrders,
          recentlyViewed: stored.recentlyViewed,
          searchHistory: stored.searchHistory,
          notifications: stored.notifications,
          sellerDraft: stored.sellerDraft,
          preferences: stored.preferences,
        },
      })
    }
    setHydrating(false)
  }, [])

  useEffect(() => {
    if (hydrating) return
    saveState({
      cart: state.cart,
      wishlist: state.wishlist,
      orders: state.orders,
      recentlyViewed: state.recentlyViewed,
      searchHistory: state.searchHistory,
      notifications: state.notifications,
      sellerDraft: state.sellerDraft,
      preferences: state.preferences,
    })
  }, [
    state.cart,
    state.wishlist,
    state.orders,
    state.recentlyViewed,
    state.searchHistory,
    state.notifications,
    state.sellerDraft,
    state.preferences,
  ])

  if (hydrating) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-accent border-t-transparent" />
          <p className="text-sm font-medium text-neutral-500">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = state.wishlist.length
  const unreadNotifications = state.notifications.filter((n) => !n.read).length

  const isInWishlist = (productId: string) =>
    state.wishlist.some((item) => item.productId === productId)

  const getCartTotal = () =>
    state.cart.reduce((total, item) => total + item.product.price * item.quantity, 0)

  const addToCart = (product: Product, quantity: number, size: string, color: string) =>
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity, size, color } })

  const removeFromCart = (productId: string) =>
    dispatch({ type: 'REMOVE_FROM_CART', payload: { productId } })

  const updateQuantity = (productId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId, quantity } })

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const toggleWishlist = (product: Product) =>
    dispatch({ type: 'TOGGLE_WISHLIST', payload: { product } })

  const removeFromWishlist = (productId: string) =>
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: { productId } })

  const setOutfitItem = (type: 'shoes' | 'tops' | 'bottoms' | 'accessories', product: Product | null) =>
    dispatch({ type: 'SET_OUTFIT_ITEM', payload: { type, product } })

  const clearOutfit = () => dispatch({ type: 'CLEAR_OUTFIT' })

  const addRecentlyViewed = (product: Product) =>
    dispatch({ type: 'ADD_RECENTLY_VIEWED', payload: { product } })

  const clearRecentlyViewed = () => dispatch({ type: 'CLEAR_RECENTLY_VIEWED' })

  const addSearchHistory = (query: string) =>
    dispatch({ type: 'ADD_SEARCH_HISTORY', payload: { query } })

  const clearSearchHistory = () => dispatch({ type: 'CLEAR_SEARCH_HISTORY' })

  const isFollowingBrand = (brandId: string) => state.followedBrands.includes(brandId)

  const toggleFollowBrand = (brandId: string) => {
    if (state.followedBrands.includes(brandId)) {
      dispatch({ type: 'UNFOLLOW_BRAND', payload: { brandId } })
    } else {
      dispatch({ type: 'FOLLOW_BRAND', payload: { brandId } })
    }
  }

  const addRewardPoints = (points: number, description: string, orderId?: string) =>
    dispatch({ type: 'ADD_REWARD_POINTS', payload: { points, description, orderId } })

  const redeemPoints = (points: number, rewardId: string) =>
    dispatch({ type: 'REDEEM_POINTS', payload: { points, rewardId } })

  const addReturnRequest = (returnRequest: ReturnRequest) =>
    dispatch({ type: 'ADD_RETURN_REQUEST', payload: { returnRequest } })

  const updateReturnStatus = (id: string, status: string) =>
    dispatch({ type: 'UPDATE_RETURN_STATUS', payload: { id, status } })

  const addTicket = (ticket: SupportTicket) =>
    dispatch({ type: 'ADD_TICKET', payload: { ticket } })

  const updateTicketStatus = (id: string, status: string) =>
    dispatch({ type: 'UPDATE_TICKET_STATUS', payload: { id, status } })

  const addNotification = (notification: { id: string; title: string; message: string; type: string; read: boolean; date: string }) =>
    dispatch({ type: 'ADD_NOTIFICATION', payload: { notification } })

  const markNotificationRead = (id: string) =>
    dispatch({ type: 'MARK_NOTIFICATION_READ', payload: { id } })

  const addOrder = (order: Order) =>
    dispatch({ type: 'ADD_ORDER', payload: { order } })

  const updateOrderStatus = (id: string, status: OrderStatus, description: string) =>
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { id, status, description } })

  const getOrdersByStatus = (status: string) => {
    if (status === 'active') return state.orders.filter((o) => !['delivered', 'cancelled', 'refunded', 'return-requested', 'return-approved', 'return-picked'].includes(o.status))
    if (status === 'delivered') return state.orders.filter((o) => o.status === 'delivered')
    if (status === 'cancelled') return state.orders.filter((o) => o.status === 'cancelled')
    if (status === 'returned') return state.orders.filter((o) => ['return-requested', 'return-approved', 'return-picked', 'refunded'].includes(o.status))
    return state.orders
  }

  const getPointsBalance = () => state.rewardPoints

  const updateSellerDraft = (draft: SellerDraft) =>
    dispatch({ type: 'UPDATE_SELLER_DRAFT', payload: { draft } })

  const clearSellerDraft = () => dispatch({ type: 'CLEAR_SELLER_DRAFT' })

  const updatePreferences = (preferences: Partial<UserPreferences>) =>
    dispatch({ type: 'UPDATE_PREFERENCES', payload: { preferences } })

  return (
    <StoreContext.Provider
      value={{
        ...state,
        cartCount,
        wishlistCount,
        unreadNotifications,
        isInWishlist,
        getCartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        removeFromWishlist,
        setOutfitItem,
        clearOutfit,
        addRecentlyViewed,
        clearRecentlyViewed,
        addSearchHistory,
        clearSearchHistory,
        isFollowingBrand,
        toggleFollowBrand,
        addRewardPoints,
        redeemPoints,
        addReturnRequest,
        updateReturnStatus,
        addTicket,
        updateTicketStatus,
        addNotification,
        markNotificationRead,
        addOrder,
        updateOrderStatus,
        getOrdersByStatus,
        getPointsBalance,
        updateSellerDraft,
        clearSellerDraft,
        updatePreferences,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
