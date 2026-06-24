import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SessionExpiredPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 180, damping: 14 }}
          className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-[#0F172A]/5 mb-6"
        >
          <Clock className="h-10 w-10 text-[#0F172A]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-[#0F172A] font-heading">
            Session Expired
          </h1>
          <p className="text-sm text-[#64748B] mt-2 max-w-sm mx-auto">
            Your session has timed out. Please sign in again.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Link to="/login">
            <Button variant="primary">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
