import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Search, User, Home, Grid3X3 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStore } from '@/context/StoreContext'

const tabs = [
  { label: 'Home', icon: Home, path: '/' },
  { label: 'Brands', icon: Grid3X3, path: '/brands' },
  { label: 'Search', icon: Search, path: '/search' },
  { label: 'Wishlist', icon: Heart, path: '/wishlist' },
  { label: 'Profile', icon: User, path: '/profile' },
]

export function MobileNav() {
  const location = useLocation()
  const { wishlist } = useStore()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border md:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path
          const Icon = tab.icon

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                'relative flex flex-col items-center justify-center w-14 h-full transition-colors',
                isActive ? 'text-accent' : 'text-muted hover:text-foreground'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-px left-2 right-2 h-0.5 bg-accent rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <div className="relative">
                <Icon className="w-5 h-5" />
                {tab.label === 'Wishlist' && wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-accent text-primary text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 font-medium">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
