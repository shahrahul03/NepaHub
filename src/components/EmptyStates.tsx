import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Heart,
  Package,
  Gift,
  Bell,
  Search,
  MapPin,
  Percent,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  onAction?: () => void
  actionLabel?: string
}

export function EmptyCart({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <ShoppingBag className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">Your cart is empty</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Add some products to get started</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Browse Products'}
          </Button>
        ) : (
          <Link to="/products">
            <Button variant="primary">{actionLabel || 'Browse Products'}</Button>
          </Link>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyWishlist({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Heart className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">Your wishlist is empty</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Save your favorite items</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Explore Products'}
          </Button>
        ) : (
          <Link to="/products">
            <Button variant="primary">{actionLabel || 'Explore Products'}</Button>
          </Link>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyOrders({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Package className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No orders yet</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Place your first order</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Start Shopping'}
          </Button>
        ) : (
          <Link to="/products">
            <Button variant="primary">{actionLabel || 'Start Shopping'}</Button>
          </Link>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyRewards({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Gift className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No rewards yet</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Earn points with every purchase</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Browse Products'}
          </Button>
        ) : (
          <Link to="/products">
            <Button variant="primary">{actionLabel || 'Browse Products'}</Button>
          </Link>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyNotifications({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Bell className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No notifications</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">We'll let you know when something happens</p>
      {(onAction || actionLabel) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}

export function EmptySearch({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Search className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No results found</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Try a different search term</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Clear Filters'}
          </Button>
        ) : (
          <Button variant="primary">{actionLabel || 'Clear Filters'}</Button>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyFollowing({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Heart className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">Not following any brands</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Discover brands to follow</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Explore Brands'}
          </Button>
        ) : (
          <Link to="/brands">
            <Button variant="primary">{actionLabel || 'Explore Brands'}</Button>
          </Link>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyAddresses({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <MapPin className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No saved addresses</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Add an address for checkout</p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        {onAction ? (
          <Button variant="primary" onClick={onAction}>
            {actionLabel || 'Add Address'}
          </Button>
        ) : (
          <Button variant="primary">{actionLabel || 'Add Address'}</Button>
        )}
      </motion.div>
    </motion.div>
  )
}

export function EmptyCoupons({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Percent className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No coupons yet</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Coupons will appear here</p>
      {(onAction || actionLabel) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}

export function EmptyRecentlyViewed({ onAction, actionLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center px-6 py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-accent/10 rounded-full p-4 mb-6"
      >
        <Clock className="h-8 w-8 text-accent" strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-lg font-semibold text-foreground">No recently viewed items</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm">Products you view will appear here</p>
      {(onAction || actionLabel) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}
