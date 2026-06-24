import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Share2, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ShareButtonProps {
  title?: string
}

export default function ShareButton({ title }: ShareButtonProps) {
  const location = useLocation()
  const [copied, setCopied] = useState(false)
  const url = `${window.location.origin}${location.pathname}${location.search}`

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url })
      } catch {
        // user cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        // clipboard fallback failed
      }
    }
  }

  return (
    <button
      onClick={handleShare}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200',
        copied
          ? 'bg-emerald-50 text-emerald-700'
          : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" />
          Link copied!
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5" />
          Share
        </>
      )}
    </button>
  )
}
