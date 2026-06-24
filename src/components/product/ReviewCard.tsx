import { Star, ThumbsUp, Image as ImageIcon } from 'lucide-react'
import type { Review } from '@/types'
import { cn } from '@/lib/utils'

interface ReviewCardProps {
  review: Review
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="rounded-xl border border-neutral-100 bg-white p-5 transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src={review.userAvatar}
            alt={review.userName}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-neutral-100"
          />
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              {review.userName}
            </p>
            <div className="mt-0.5 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-3.5 w-3.5',
                      i < review.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-neutral-200 text-neutral-200'
                    )}
                  />
                ))}
              </div>
              <span className="text-[11px] text-neutral-400">
                {new Date(review.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {review.title && (
        <h4 className="mt-3 text-sm font-semibold text-neutral-900">
          {review.title}
        </h4>
      )}

      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
        {review.comment}
      </p>

      {review.images && review.images.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {review.images.map((img, i) => (
            <button
              key={i}
              type="button"
              className="group relative h-16 w-16 overflow-hidden rounded-lg border border-neutral-200 transition-shadow hover:shadow-md"
            >
              <img
                src={img}
                alt={`Review image ${i + 1}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 flex items-center gap-1.5 text-xs text-neutral-400">
        <ThumbsUp className="h-3.5 w-3.5" />
        <span>{review.likes}</span>
      </div>
    </div>
  )
}
