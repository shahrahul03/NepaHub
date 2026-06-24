import { useState } from 'react'
import { motion } from 'framer-motion'
import { Share2, Copy, Check, Users, Gift, TrendingUp, Award, ChevronRight, MessageCircle, Mail as MailIcon, Globe, ExternalLink, Crown, Medal, Star } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

const REFERRAL_CODE = 'NEPAHUB-ROJINA'
const REFERRAL_LINK = 'https://nepahub.com/ref/NEPAHUB-ROJINA'
const TOTAL_EARNED = 2400

const STEPS = [
  { icon: Share2, title: 'Share Your Link', description: 'Share your unique referral link with friends and family' },
  { icon: Gift, title: 'Friend Shops', description: 'They sign up and make their first purchase on NepaHub' },
  { icon: TrendingUp, title: 'You Earn Rewards', description: 'Get Rs 200 for every friend who completes their first order' },
]

const INVITED_FRIENDS = [
  { name: 'Anish Sharma', date: '2026-06-15', reward: 200, avatar: 'AS' },
  { name: 'Binita Gurung', date: '2026-06-10', reward: 200, avatar: 'BG' },
  { name: 'Dipendra Thapa', date: '2026-05-28', reward: 200, avatar: 'DT' },
  { name: 'Sita Rana', date: '2026-05-12', reward: 200, avatar: 'SR' },
]

const LEADERBOARD = [
  { name: 'Rojina Sharma', referrals: 12, reward: 2400, isCurrentUser: true, avatar: 'RS' },
  { name: 'Prakash Adhikari', referrals: 28, reward: 5600, isCurrentUser: false, avatar: 'PA' },
  { name: 'Sneha KC', referrals: 21, reward: 4200, isCurrentUser: false, avatar: 'SK' },
  { name: 'Amit Rai', referrals: 18, reward: 3600, isCurrentUser: false, avatar: 'AR' },
  { name: 'Nisha Poudel', referrals: 15, reward: 3000, isCurrentUser: false, avatar: 'NP' },
]

const SHARE_PLATFORMS = [
  { icon: MessageCircle, label: 'WhatsApp', color: 'bg-emerald-500 hover:bg-emerald-600' },
  { icon: MessageCircle, label: 'Messenger', color: 'bg-blue-500 hover:bg-blue-600' },
  { icon: MailIcon, label: 'Email', color: 'bg-neutral-600 hover:bg-neutral-700' },
  { icon: Globe, label: 'Copy Link', color: 'bg-primary hover:bg-primary-hover' },
]

export default function ReferEarnPage() {
  const [copied, setCopied] = useState(false)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="bg-gradient-to-br from-primary to-primary-hover text-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 mb-5"
              >
                <Share2 className="h-8 w-8 text-accent" />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="heading-h1 tracking-tight"
              >
                Refer a Friend, Earn Rewards
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-3 text-neutral-400 max-w-md text-sm"
              >
                Share NepaHub with your friends and earn Rs 200 for every successful referral!
              </motion.p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 -mt-8 sm:px-6 lg:px-8 relative z-10">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <div className="flex-1 text-center sm:text-left">
                  <p className="text-sm font-medium text-neutral-500 mb-1">Your Referral Code</p>
                  <p className="text-2xl sm:text-3xl font-black tracking-widest text-primary">{REFERRAL_CODE}</p>
                </div>
                <Button
                  variant="accent"
                  size="lg"
                  className={`gap-2 px-8 font-semibold ${copied ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}
                  onClick={() => handleCopy(REFERRAL_CODE)}
                >
                  {copied ? (
                    <>
                      <Check className="h-5 w-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-5 w-5" />
                      Copy Code
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            <div className="lg:col-span-2">
              <h2 className="heading-h2 text-neutral-900 mb-4">Share your referral link</h2>
              <Card>
                <CardContent className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                    <Globe className="h-4 w-4 text-neutral-400 shrink-0" />
                    <p className="text-sm text-neutral-600 truncate flex-1">{REFERRAL_LINK}</p>
                    <button
                      onClick={() => handleCopy(REFERRAL_LINK)}
                      className="shrink-0 text-accent hover:text-accent-hover text-xs font-semibold"
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {SHARE_PLATFORMS.map((platform) => (
                      <Button
                        key={platform.label}
                        size="sm"
                        className={`gap-2 text-white ${platform.color}`}
                      >
                        <platform.icon className="h-4 w-4" />
                        {platform.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm mx-auto mb-3">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm text-neutral-500 mb-1">Total Rewards Earned</p>
                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 150 }}
                  className="text-3xl font-black text-primary"
                >
                  Rs {TOTAL_EARNED.toLocaleString()}
                </motion.p>
                <p className="text-xs text-neutral-400 mt-1">From {INVITED_FRIENDS.length} successful referrals</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            <div>
              <h2 className="heading-h2 text-neutral-900 mb-4 flex items-center gap-2">
                <Share2 className="h-5 w-5 text-accent" />
                How it Works
              </h2>
              <div className="space-y-4">
                {STEPS.map((step, idx) => {
                  const Icon = step.icon
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.12 }}
                    >
                      <Card>
                        <CardContent className="p-4 sm:p-5 flex items-center gap-4">
                          <div className="relative flex-shrink-0">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                              <Icon className="h-5 w-5 text-accent" />
                            </div>
                            <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                              {idx + 1}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-neutral-900">{step.title}</h3>
                            <p className="text-xs text-neutral-500 mt-0.5">{step.description}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            <div>
              <h2 className="heading-h2 text-neutral-900 mb-4 flex items-center gap-2">
                <Gift className="h-5 w-5 text-accent" />
                Rewards Breakdown
              </h2>
              <div className="space-y-4">
                <Card className="border-accent/30 bg-amber-50/30">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                        <Gift className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-900">You earn Rs 200</h3>
                        <p className="text-xs text-neutral-500">When your friend makes their first purchase</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-emerald-200 bg-emerald-50/30">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
                        <Users className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-900">Friend gets 10% off</h3>
                        <p className="text-xs text-neutral-500">On their first order when they use your code</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <div>
              <h2 className="heading-h2 text-neutral-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-accent" />
                Invited Friends
              </h2>
              <Card>
                {INVITED_FRIENDS.length === 0 ? (
                  <CardContent className="p-8 text-center">
                    <Users className="mx-auto h-12 w-12 text-neutral-300 mb-3" />
                    <p className="text-sm font-medium text-neutral-500">No referrals yet</p>
                    <p className="text-xs text-neutral-400 mt-1">Share your code to start earning</p>
                  </CardContent>
                ) : (
                  INVITED_FRIENDS.map((friend, idx) => (
                    <div key={idx}>
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between px-5 py-3.5 hover:bg-neutral-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                            {friend.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-900">{friend.name}</p>
                            <p className="text-xs text-neutral-400">
                              Joined {new Date(friend.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <Badge variant="success" className="text-[11px] font-semibold gap-1">
                          <TrendingUp className="h-3 w-3" />
                          +Rs {friend.reward}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </Card>
            </div>

            <div>
              <h2 className="heading-h2 text-neutral-900 mb-4 flex items-center gap-2">
                <Crown className="h-5 w-5 text-accent" />
                Leaderboard
              </h2>
              <Card>
                <div className="divide-y divide-neutral-100">
                  {LEADERBOARD.map((referrer, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between px-5 py-3.5 transition-colors ${
                        referrer.isCurrentUser ? 'bg-amber-50/50' : 'hover:bg-neutral-50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="flex items-center justify-center w-6 shrink-0">
                          {idx === 0 ? (
                            <Crown className="h-4 w-4 text-accent" />
                          ) : idx === 1 ? (
                            <Medal className="h-4 w-4 text-neutral-400" />
                          ) : idx === 2 ? (
                            <Medal className="h-4 w-4 text-amber-700" />
                          ) : (
                            <span className="text-xs font-bold text-neutral-300">{idx + 1}</span>
                          )}
                        </div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-xs font-bold text-neutral-600">
                          {referrer.avatar}
                        </div>
                        <div className="min-w-0">
                          <p className={`text-sm font-medium truncate ${
                            referrer.isCurrentUser ? 'text-accent' : 'text-neutral-900'
                          }`}>
                            {referrer.name}
                            {referrer.isCurrentUser && (
                              <span className="ml-1.5 text-[10px] font-normal text-neutral-400">(You)</span>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-3">
                        <p className="text-sm font-bold text-neutral-900">{referrer.referrals}</p>
                        <p className="text-[10px] text-neutral-400">referrals</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
