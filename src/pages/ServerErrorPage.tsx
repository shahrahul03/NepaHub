import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertTriangle, Home, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ServerErrorPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-red-50" />
        <div className="absolute bottom-20 left-20 h-48 w-48 rounded-full bg-[#F59E0B]/[0.04]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 180, damping: 14 }}
          className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-red-50 mb-6"
        >
          <AlertTriangle className="h-10 w-10 text-red-500" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 150, damping: 12 }}
          className="text-[180px] leading-none font-heading font-bold text-[#E2E8F0] select-none"
        >
          500
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-[#0F172A] font-heading -mt-4">
            Something went wrong
          </h1>
          <p className="text-sm text-[#64748B] mt-2 max-w-sm mx-auto">
            Our team has been notified. Please try again later.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-3 mt-8"
        >
          <Button variant="primary" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
          <Link to="/">
            <Button variant="outline">
              <Home className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
