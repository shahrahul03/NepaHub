import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, ArrowLeft, Share2, Heart, Tag, ChevronRight } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { articles, getArticlesByCategory } from '@/data/articles'
import type { Article } from '@/types'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'made-in-nepal', label: 'Made in Nepal' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'fashion-trends', label: 'Fashion Trends' },
  { id: 'outdoor-guides', label: 'Outdoor Guides' },
]

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const categoryLabels: Record<string, string> = {
  'made-in-nepal': 'Made in Nepal',
  'sustainability': 'Sustainability',
  'fashion-trends': 'Fashion Trends',
  'outdoor-guides': 'Outdoor Guides',
}

function ArticleCard({ article, onSelect }: { article: Article; onSelect: (article: Article) => void }) {
  return (
    <motion.article
      variants={fadeUp}
      layout
      onClick={() => onSelect(article)}
      className="group cursor-pointer rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[16/9] overflow-hidden bg-gray-50">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[10px] font-medium">
            {categoryLabels[article.category] || article.category}
          </Badge>
        </div>
        <h3 className="text-base font-bold text-[#0F172A] leading-snug group-hover:text-amber-600 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-full overflow-hidden bg-gray-200">
              <img src={article.authorAvatar} alt={article.author} className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#0F172A]">{article.author}</p>
              <div className="flex items-center gap-2 text-[10px] text-gray-400">
                <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-amber-500 transition-colors" />
        </div>
      </div>
    </motion.article>
  )
}

function ArticleDetail({ article, onBack }: { article: Article; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#0F172A] transition-colors mb-6 group"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to Journal
      </button>

      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-xs font-medium mb-4">
            {categoryLabels[article.category] || article.category}
          </Badge>
          <h1 className="heading-h3 text-[#0F172A] leading-tight lg:heading-h1">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full overflow-hidden bg-gray-200">
                <img src={article.authorAvatar} alt={article.author} className="h-full w-full object-cover" />
              </div>
              <span className="font-medium text-[#0F172A]">{article.author}</span>
            </div>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readTime}
            </span>
          </div>
        </div>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100 mb-8">
          <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
        </div>

        <div className="prose prose-sm md:prose-base max-w-none">
          {article.content.split('\n\n').map((paragraph: string, idx: number) => (
            <p key={idx} className="text-gray-700 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {article.tags.map((tag: string) => (
              <Badge key={tag} variant="outline" className="text-[10px] text-gray-500">
                #{tag}
              </Badge>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-gray-500">
              <Heart className="h-4 w-4 mr-1.5" />
              Like
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-500">
              <Share2 className="h-4 w-4 mr-1.5" />
              Share
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function FashionJournalPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)

  const filteredArticles =
    activeCategory === 'all' ? articles : getArticlesByCategory(activeCategory)

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E293B] mb-10">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)',
              backgroundSize: '50px 50px',
            }}
          />
          <div className="relative z-10 px-6 py-16 md:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs tracking-widest uppercase">
                Stories & Style
              </Badge>
              <h1 className="heading-h2 text-white lg:heading-display">
                Fashion Journal
              </h1>
              <p className="mt-3 text-gray-400 text-base md:text-lg max-w-xl mx-auto">
                Stories, trends, and guides from Nepal's fashion scene
              </p>
            </motion.div>
          </div>
        </div>

        {selectedArticle ? (
          <AnimatePresence mode="wait">
            <ArticleDetail
              key={selectedArticle.id}
              article={selectedArticle}
              onBack={() => setSelectedArticle(null)}
            />
          </AnimatePresence>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#0F172A] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-[#0F172A]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredArticles.map((article: Article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onSelect={handleSelectArticle}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredArticles.length === 0 && (
              <div className="text-center py-20">
                <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Tag className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">No articles found</p>
                <p className="text-xs text-gray-400 mt-1">Try selecting a different category</p>
              </div>
            )}
          </>
        )}
      </div>
    </PageTransition>
  )
}
