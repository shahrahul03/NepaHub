import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gift, Star, TrendingUp, ArrowRight, Check, Clock, Zap, ShoppingBag, MessageSquare, UserPlus } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { useStore } from '@/context/StoreContext'
import type { RewardTransaction, Reward } from '@/types'

const HOW_TO_EARN = [
  { action: 'Sign up for NepaHub', points: 200, icon: UserPlus },
  { action: 'Place an order', points: '1 point per Rs 50', icon: ShoppingBag },
  { action: 'Write a product review', points: 50, icon: MessageSquare },
  { action: 'Refer a friend', points: 100, icon: UserPlus },
]

function PointsDisplay({ value }: { value: number }) {
  const digits = String(value).split('')
  return (
    <div className="flex items-center justify-center gap-1 sm:gap-1.5">
      {digits.map((d, i) => (
        <motion.span
          key={`${i}-${d}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 200, damping: 12 }}
          className="inline-flex h-12 w-9 sm:h-14 sm:w-11 items-center justify-center rounded-lg bg-primary text-xl sm:text-2xl font-bold text-white"
        >
          {d}
        </motion.span>
      ))}
    </div>
  )
}

function getTier(points: number): { name: string; color: string; progress: number } {
  if (points >= 2000) return { name: 'Platinum', color: 'text-gray-400', progress: 100 }
  if (points >= 1000) return { name: 'Gold', color: 'text-accent', progress: (points / 2000) * 100 }
  if (points >= 500) return { name: 'Silver', color: 'text-gray-400', progress: (points / 1000) * 100 }
  return { name: 'Bronze', color: 'text-amber-700', progress: (points / 500) * 100 }
}

function getNextTier(points: number): { name: string; pointsNeeded: number } {
  if (points >= 2000) return { name: 'Platinum (Max)', pointsNeeded: 0 }
  if (points >= 1000) return { name: 'Platinum', pointsNeeded: 2000 - points }
  if (points >= 500) return { name: 'Gold', pointsNeeded: 1000 - points }
  return { name: 'Silver', pointsNeeded: 500 - points }
}

export default function RewardsPage() {
  const { rewardPoints, rewardTransactions, availableRewards, redeemPoints } = useStore()
  const [redeeming, setRedeeming] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState<string | null>(null)

  const tier = getTier(rewardPoints)
  const nextTier = getNextTier(rewardPoints)

  const earned = rewardTransactions
    .filter((t) => t.type === 'earned')
    .reduce((sum, t) => sum + t.points, 0)

  const redeemed = rewardTransactions
    .filter((t) => t.type === 'redeemed')
    .reduce((sum, t) => sum + Math.abs(t.points), 0)

  const handleRedeem = (reward: Reward) => {
    setRedeeming(reward.id)
    setTimeout(() => {
      redeemPoints(reward.pointsRequired, reward.id)
      setRedeeming(null)
      setShowSuccess(reward.id)
      setTimeout(() => setShowSuccess(null), 3000)
    }, 1000)
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="heading-h1 text-primary">NepaPoints</h1>
          <p className="text-gray-500 mt-1">Earn points with every purchase and redeem exclusive rewards</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                  <Gift className="h-8 w-8 text-accent" />
                </div>
                <div className="text-center sm:text-left flex-1">
                  <p className="text-sm font-medium text-gray-500 mb-2">Your Balance</p>
                  <PointsDisplay value={rewardPoints} />
                  <div className="mt-3 flex items-center justify-center sm:justify-start gap-2">
                    <Badge variant="outline" className={`border-0 ${tier.color} bg-gray-50 font-semibold`}>
                      <Star className="mr-1 h-3 w-3" />
                      {tier.name} Tier
                    </Badge>
                    <span className="text-xs text-gray-400">{rewardPoints} pts</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-500">Progress to {nextTier.name}</span>
                  <span className="font-semibold text-primary">
                    {nextTier.pointsNeeded > 0 ? `${nextTier.pointsNeeded} points needed` : 'Max tier reached'}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(tier.progress, 100)}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-hover"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 sm:p-8">
              <h3 className="heading-h4 text-primary mb-4">Points Breakdown</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
                      <TrendingUp className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Earned</p>
                      <p className="text-xs text-gray-400">From orders & activities</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-emerald-600">+{earned}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
                      <Gift className="h-4 w-4 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Redeemed</p>
                      <p className="text-xs text-gray-400">On rewards & perks</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-red-500">-{redeemed}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="heading-h2 text-primary mb-4">Available Rewards</h2>
              {availableRewards.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Gift className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-gray-500 font-medium">No rewards available</p>
                    <p className="text-xs text-gray-400 mt-1">Check back later for new rewards</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {availableRewards.map((reward, idx) => {
                    const insufficient = rewardPoints < reward.pointsRequired
                    const isRedeeming = redeeming === reward.id
                    const isSuccess = showSuccess === reward.id
                    return (
                      <motion.div
                        key={reward.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06 }}
                      >
                        <Card className={`overflow-hidden transition-all duration-300 ${isSuccess ? 'ring-2 ring-emerald-500' : ''}`}>
                          <CardContent className="p-5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 mb-4">
                              {isSuccess ? (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: 'spring', stiffness: 300 }}
                                >
                                  <Check className="h-6 w-6 text-emerald-500" />
                                </motion.div>
                              ) : (
                                <Gift className="h-6 w-6 text-accent" />
                              )}
                            </div>
                            <h3 className="text-sm font-semibold text-primary">{reward.title}</h3>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{reward.description}</p>
                            <div className="mt-3 mb-4">
                              <div className="flex items-baseline gap-1">
                                <span className="text-lg font-bold text-accent">{reward.pointsRequired}</span>
                                <span className="text-xs text-gray-400">points</span>
                              </div>
                              <Badge variant="outline" className="mt-1.5 text-[10px] capitalize">
                                {reward.type === 'coupon' ? 'Coupon' : reward.type === 'free-shipping' ? 'Free Shipping' : 'Free Product'}
                              </Badge>
                            </div>
                            <Button
                              onClick={() => handleRedeem(reward)}
                              disabled={insufficient || isRedeeming || !!isSuccess}
                              className={`w-full text-xs font-semibold ${
                                isSuccess
                                  ? 'bg-emerald-500 text-white'
                                  : insufficient
                                    ? ''
                                    : 'bg-accent hover:bg-accent-hover text-black'
                              }`}
                              variant={insufficient ? 'outline' : undefined}
                            >
                              {isRedeeming ? (
                                <span className="flex items-center gap-2">
                                  <Clock className="h-3.5 w-3.5 animate-spin" />
                                  Redeeming...
                                </span>
                              ) : isSuccess ? (
                                <span className="flex items-center gap-1.5">
                                  <Check className="h-3.5 w-3.5" />
                                  Redeemed!
                                </span>
                              ) : insufficient ? (
                                `Need ${reward.pointsRequired - rewardPoints} more pts`
                              ) : (
                                <span className="flex items-center gap-1.5">
                                  <Gift className="h-3.5 w-3.5" />
                                  Redeem
                                </span>
                              )}
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </div>

            <div>
              <h2 className="heading-h2 text-primary mb-4">Recent Transactions</h2>
              <Card>
                <div className="max-h-72 overflow-y-auto">
                  {rewardTransactions.length === 0 ? (
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-gray-500">No transactions yet</p>
                    </CardContent>
                  ) : (
                    rewardTransactions.map((tx, idx) => (
                      <div key={tx.id}>
                        {idx > 0 && <Separator />}
                        <div className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
                              tx.type === 'earned' ? 'bg-emerald-50' : 'bg-red-50'
                            }`}>
                              {tx.type === 'earned' ? (
                                <TrendingUp className="h-4 w-4 text-emerald-600" />
                              ) : (
                                <Gift className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-primary truncate">{tx.description}</p>
                              <p className="text-xs text-gray-400">{new Date(tx.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                            </div>
                          </div>
                          <span className={`text-sm font-bold shrink-0 ml-3 ${
                            tx.type === 'earned' ? 'text-emerald-600' : 'text-red-500'
                          }`}>
                            {tx.type === 'earned' ? '+' : ''}{tx.points}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>
          </div>

          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <h3 className="heading-h4 text-primary flex items-center gap-2">
                  <Zap className="h-4 w-4 text-accent" />
                  How to Earn
                </h3>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {HOW_TO_EARN.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <div key={idx} className="flex items-center gap-3 rounded-xl bg-gray-50 p-3.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                          <Icon className="h-4 w-4 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-primary">{item.action}</p>
                          <p className="text-xs font-bold text-accent">
                            {typeof item.points === 'number' ? `+${item.points} pts` : item.points}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <Separator className="my-4" />
                <p className="text-xs text-gray-400 leading-relaxed">
                  NepaPoints never expire as long as your account is active. Keep shopping and reviewing to earn more!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
