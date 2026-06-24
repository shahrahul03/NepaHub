import type { CartItem, WishlistItem, Order, Product, SellerDraft, UserPreferences } from '@/types'

export const STORAGE_KEY = 'nepahub_store'
export const CURRENT_VERSION = 1

export interface PersistedStore {
  version: number
  cart: CartItem[]
  wishlist: WishlistItem[]
  orders: Order[]
  recentlyViewed: Product[]
  searchHistory: string[]
  notifications: Notification[]
  sellerDraft: SellerDraft | null
  preferences: UserPreferences
}

type MigrationFn = (data: Record<string, unknown>) => Record<string, unknown>

const migrations: Record<number, MigrationFn> = {
  1: (data) => {
    const d = data as Record<string, unknown>
    return {
      ...d,
      version: 1,
      searchHistory: d.searchHistory ?? [],
      sellerDraft: d.sellerDraft ?? null,
      preferences: d.preferences ?? {
        theme: 'light',
        currency: 'NPR',
        language: 'en',
        emailNotifications: true,
        pushNotifications: false,
      },
    }
  },
}

function runMigrations(data: Record<string, unknown>): PersistedStore {
  let version = (data.version as number) || 0
  let migrated = { ...data }

  while (version < CURRENT_VERSION) {
    version++
    if (migrations[version]) {
      migrated = migrations[version](migrated)
    }
  }

  const defaultPrefs: UserPreferences = {
    theme: 'light',
    currency: 'NPR',
    language: 'en',
    emailNotifications: true,
    pushNotifications: false,
  }

  return {
    version: CURRENT_VERSION,
    cart: Array.isArray(migrated.cart) ? (migrated.cart as CartItem[]) : [],
    wishlist: Array.isArray(migrated.wishlist) ? (migrated.wishlist as WishlistItem[]) : [],
    orders: Array.isArray(migrated.orders) ? (migrated.orders as Order[]) : [],
    recentlyViewed: Array.isArray(migrated.recentlyViewed) ? (migrated.recentlyViewed as Product[]) : [],
    searchHistory: Array.isArray(migrated.searchHistory) ? (migrated.searchHistory as string[]) : [],
    notifications: Array.isArray(migrated.notifications) ? (migrated.notifications as Notification[]) : [],
    sellerDraft: (migrated.sellerDraft as SellerDraft) || null,
    preferences: (migrated.preferences as UserPreferences) || defaultPrefs,
  }
}

export function loadState(): PersistedStore | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>
      return runMigrations(parsed)
    }

    // Migrate from previous single-key storage (nepahub_orders)
    const oldOrders = localStorage.getItem('nepahub_orders')
    if (oldOrders) {
      try {
        const orders = JSON.parse(oldOrders) as Order[]
        localStorage.removeItem('nepahub_orders')
        return runMigrations({ version: 0, orders } as unknown as Record<string, unknown>)
      } catch {
        localStorage.removeItem('nepahub_orders')
      }
    }

    return null
  } catch {
    return null
  }
}

export function saveState(partial: Partial<PersistedStore>): void {
  try {
    const existing = loadState()
    const merged: PersistedStore = {
      version: CURRENT_VERSION,
      cart: [],
      wishlist: [],
      orders: [],
      recentlyViewed: [],
      searchHistory: [],
      notifications: [],
      sellerDraft: null,
      preferences: {
        theme: 'light',
        currency: 'NPR',
        language: 'en',
        emailNotifications: true,
        pushNotifications: false,
      },
      ...(existing || {}),
      ...partial,
      version: CURRENT_VERSION,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
  } catch {
    // silent
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // silent
  }
}
