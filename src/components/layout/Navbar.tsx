import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, Heart, ShoppingBag, User, ChevronDown, Bell, Wallet, Percent, Gift, LogOut, HelpCircle, Store, Grid3X3, Package } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useStore } from '@/context/StoreContext'
import { brands } from '@/data/brands'
import type { BrandCategory } from '@/types'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Brands', path: '/brands' },
  { label: 'My Orders', path: '/my-orders' },
  { label: 'Products', path: '/products' },
  { label: 'Fashion Journal', path: '/journal' },
  { label: 'Sell', path: '/sell', accent: true },
]

const categoryLinks: { label: string; path: string }[] = [
  { label: 'Footwear', path: '/brands?category=footwear' },
  { label: 'Outdoor', path: '/brands?category=outdoor' },
  { label: 'Clothing', path: '/brands?category=clothing' },
  { label: 'Sustainable', path: '/brands?category=sustainable' },
  { label: 'Accessories', path: '/brands?category=accessories' },
]

const mobileNavItems = [
  { label: 'Home', icon: Store, path: '/' },
  { label: 'Brands', icon: Grid3X3, path: '/brands' },
  { label: 'Products', icon: Package, path: '/products' },
  { label: 'My Orders', icon: ShoppingBag, path: '/my-orders' },
  { label: 'Fashion Journal', icon: Bell, path: '/journal' },
  { label: 'Wishlist', icon: Heart, path: '/wishlist' },
  { label: 'Profile', icon: User, path: '/profile' },
  { label: 'Sell on NepaHub', icon: Store, path: '/sell' },
  { label: 'Help Center', icon: HelpCircle, path: '/help' },
]

export function Navbar() {
  const location = useLocation()
  const { cart, wishlist, unreadNotifications, user } = useStore()
  const cartCount = cart.length
  const wishlistCount = wishlist.length
  const isLoggedIn = !!user
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredBrands, setHoveredBrands] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const lockBodyScroll = useCallback((lock: boolean) => {
    if (lock) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    document.body.style.overflow = ''
  }, [location.pathname])

  useEffect(() => {
    lockBodyScroll(mobileOpen)
    return () => lockBodyScroll(false)
  }, [mobileOpen, lockBodyScroll])

  return (
    <>
      <div className="bg-primary text-center text-xs text-white py-2 px-4 tracking-wide">
        Authentic Nepali Brands. Free shipping on orders over Rs 5,000
      </div>

      <nav
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-background/90 backdrop-blur-xl shadow-sm'
            : 'bg-background'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <button
                className="md:hidden p-2 -ml-2"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>

              <Link to="/" className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                <span className="text-foreground">Nepa</span>
                <span className="text-accent">Hub</span>
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => link.label === 'Brands' && setHoveredBrands(true)}
                  onMouseLeave={() => link.label === 'Brands' && setHoveredBrands(false)}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1',
                      link.accent
                        ? 'bg-accent text-white hover:brightness-90'
                        : location.pathname === link.path
                          ? 'text-accent'
                          : 'text-foreground hover:text-accent'
                    )}
                  >
                    {link.label}
                    {link.label === 'Brands' && (
                      <ChevronDown className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200',
                        hoveredBrands && 'rotate-180'
                      )} />
                    )}
                  </Link>

                  {link.label === 'Brands' && (
                    <AnimatePresence>
                      {hoveredBrands && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 w-56 bg-background rounded-xl shadow-lg border border-border p-2"
                          onMouseEnter={() => setHoveredBrands(true)}
                          onMouseLeave={() => setHoveredBrands(false)}
                        >
                          {categoryLinks.map((cat) => (
                            <Link
                              key={cat.path}
                              to={cat.path}
                              className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            >
                              {cat.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {!isLoggedIn ? (
                <>
                  <Link to="/login">
                    <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="accent" size="sm" className="hidden sm:inline-flex text-sm">
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 hover:bg-surface rounded-lg transition-colors"
                    aria-label="Search"
                  >
                    <Search className="w-5 h-5 text-foreground" />
                  </button>

                  <Link
                    to="/wishlist"
                    className="relative p-2 hover:bg-surface rounded-lg transition-colors hidden sm:block"
                  >
                    <Heart className="w-5 h-5 text-foreground" />
                    {wishlistCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/cart"
                    className="relative p-2 hover:bg-surface rounded-lg transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5 text-foreground" />
                    {cartCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/notifications"
                    className="relative p-2 hover:bg-surface rounded-lg transition-colors hidden sm:block"
                  >
                    <Bell className="w-5 h-5 text-foreground" />
                    {unreadNotifications > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {unreadNotifications}
                      </span>
                    )}
                  </Link>

                  <div className="relative hidden sm:block">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="p-2 hover:bg-surface rounded-lg transition-colors"
                      aria-label="User menu"
                    >
                      <User className="w-5 h-5 text-foreground" />
                    </button>
                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-1 w-48 bg-background rounded-xl shadow-lg border border-border p-2"
                        >
                          <Link
                            to="/profile"
                            className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            Profile
                          </Link>
                          <Link
                            to="/rewards"
                            className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            Rewards
                          </Link>
                          <Link
                            to="/notifications"
                            className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <span className="flex items-center justify-between">
                              Notifications
                              {unreadNotifications > 0 && (
                                <span className="w-5 h-5 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                  {unreadNotifications}
                                </span>
                              )}
                            </span>
                          </Link>
                          <Link
                            to="/wallet"
                            className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <span className="flex items-center gap-2">
                              <Wallet className="w-3.5 h-3.5" />
                              Wallet
                            </span>
                          </Link>
                          <Link
                            to="/coupons"
                            className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <span className="flex items-center gap-2">
                              <Percent className="w-3.5 h-3.5" />
                              Coupons
                            </span>
                          </Link>
                          <Link
                            to="/refer"
                            className="block px-3 py-2.5 text-sm text-foreground hover:text-accent hover:bg-accent-light rounded-lg transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <span className="flex items-center gap-2">
                              <Gift className="w-3.5 h-3.5" />
                              Refer & Earn
                            </span>
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-md"
          >
            <div className="max-w-3xl mx-auto px-4 pt-24">
              <div className="flex items-center gap-4">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  exit={{ scaleX: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="flex-1 origin-left"
                >
                  <input
                    type="text"
                    placeholder="Search brands, products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full text-3xl font-light bg-transparent border-none outline-none placeholder:text-muted text-foreground"
                  />
                  <div className="h-px bg-border mt-4" />
                </motion.div>

                <button
                  onClick={() => {
                    setSearchOpen(false)
                    setSearchQuery('')
                  }}
                  className="p-2 hover:bg-surface rounded-full transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-6 h-6 text-muted" />
                </button>
              </div>

              {searchQuery && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-sm text-muted"
                >
                  Press Enter to search for &ldquo;{searchQuery}&rdquo;
                </motion.p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-[70]"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-background z-[80] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <Link to="/" className="text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }} onClick={() => setMobileOpen(false)}>
                  <span className="text-foreground">Nepa</span>
                  <span className="text-accent">Hub</span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 hover:bg-surface rounded-full transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {mobileNavItems.map((item, i) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3.5 text-sm font-medium rounded-xl transition-all duration-200',
                          isActive
                            ? 'bg-accent text-primary shadow-sm'
                            : 'text-foreground hover:bg-surface hover:text-accent'
                        )}
                      >
                        <Icon className={cn('w-5 h-5', isActive ? 'text-primary' : 'text-muted')} />
                        <span>{item.label}</span>
                        {item.label === 'Wishlist' && wishlistCount > 0 && (
                          <span className="ml-auto w-5 h-5 bg-accent text-primary text-[10px] font-bold rounded-full flex items-center justify-center">
                            {wishlistCount}
                          </span>
                        )}
                        {item.label === 'My Orders' && cartCount > 0 && (
                          <span className="ml-auto w-5 h-5 bg-accent text-primary text-[10px] font-bold rounded-full flex items-center justify-center">
                            {cartCount}
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  )
                })}

                <div className="pt-4 mt-4 border-t border-border space-y-3 px-2">
                  <Link
                    to="/notifications"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-muted" />
                      Notifications
                    </span>
                    {unreadNotifications > 0 && (
                      <span className="w-5 h-5 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {unreadNotifications}
                      </span>
                    )}
                  </Link>
                  <Link
                    to="/rewards"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Gift className="w-4 h-4 text-muted" />
                    Rewards
                  </Link>
                  <Link
                    to="/wallet"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Wallet className="w-4 h-4 text-muted" />
                    Wallet
                  </Link>
                  <Link
                    to="/coupons"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Percent className="w-4 h-4 text-muted" />
                    Coupons
                  </Link>
                  <Link
                    to="/refer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Gift className="w-4 h-4 text-muted" />
                    Refer & Earn
                  </Link>
                  <Link
                    to="/following"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Heart className="w-4 h-4 text-muted" />
                    Following
                  </Link>
                </div>
              </div>

              <div className="p-4 border-t border-border bg-surface">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{user?.name || 'Guest'}</p>
                    <p className="text-xs text-muted truncate">{user?.email || 'Sign in to your account'}</p>
                  </div>
                  <button
                    onClick={() => {
                      setMobileOpen(false)
                      window.location.href = '/login'
                    }}
                    className="p-2 hover:bg-accent-light rounded-lg transition-colors"
                    aria-label={isLoggedIn ? 'Logout' : 'Sign in'}
                  >
                    <LogOut className="w-4 h-4 text-muted hover:text-accent" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
