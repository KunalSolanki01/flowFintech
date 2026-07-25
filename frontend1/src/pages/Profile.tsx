import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, Bell, Palette, ChevronRight, Camera, MapPin,
  Mail, Phone, Calendar, TrendingUp, ArrowUpRight,
  ArrowDownLeft, Star, Activity, CreditCard, Lock,
  Smartphone, Globe, LogOut, CheckCircle2, Clock
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/store/authStore'
import { toast } from '@/components/ui/toaster'
import { cn } from '@/lib/utils'
import { useNavigate } from 'react-router-dom'

const schema = z.object({
  name: z.string().min(2, 'Min 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().max(120).optional(),
})
type FormData = z.infer<typeof schema>

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

const recentActivity = [
  { icon: ArrowDownLeft, label: 'Salary received', amount: '+$5,000', time: '2h ago', color: 'text-success bg-success/10' },
  { icon: ArrowUpRight, label: 'Netflix subscription', amount: '-$15.99', time: '1d ago', color: 'text-error bg-error/10' },
  { icon: ArrowUpRight, label: 'Grocery store', amount: '-$89.50', time: '2d ago', color: 'text-error bg-error/10' },
  { icon: ArrowDownLeft, label: 'Freelance payment', amount: '+$250', time: '3d ago', color: 'text-success bg-success/10' },
]

const linkedAccounts = [
  { icon: CreditCard, label: 'Visa •••• 4242', sub: 'Primary card', active: true },
  { icon: Smartphone, label: 'Apple Pay', sub: 'Connected', active: true },
  { icon: Globe, label: 'PayPal', sub: 'Not connected', active: false },
]

const settingsSections = [
  { icon: Lock, label: 'Change Password', sub: 'Last changed 3 months ago', badge: null },
  { icon: Shield, label: 'Two-Factor Auth', sub: 'Authenticator app enabled', badge: 'On' },
  { icon: Bell, label: 'Notifications', sub: 'Email, push, SMS alerts', badge: '3 new' },
  { icon: Palette, label: 'Appearance', sub: 'Dark mode · USD · English', badge: null },
  { icon: Globe, label: 'Language & Region', sub: 'English (US) · UTC-5', badge: null },
]

export default function Profile() {
  const { user, login, logout } = useAuthStore()
  const [editing, setEditing] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'security'>('overview')
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name ?? '', email: user?.email ?? '' },
  })

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 700))
    if (user) login({ ...user, name: data.name, email: data.email }, 'mock-token-xyz')
    toast.success('Profile updated!')
    setEditing(false)
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const tabs = ['overview', 'activity', 'security'] as const

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6 max-w-3xl">

      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-text">Profile</h1>
          <p className="text-muted text-sm mt-1">Manage your account & preferences</p>
        </div>
      </motion.div>

      {/* Hero Card */}
      <motion.div variants={fadeUp}>
        <div className="glass rounded-[20px] overflow-hidden">
          {/* Banner */}
          <div className="h-28 bg-gradient-to-r from-primary/40 via-ai/30 to-secondary/30 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.3),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.2),transparent_60%)]" />
          </div>

          <div className="px-6 pb-6">
            {/* Avatar row */}
            <div className="flex items-end justify-between -mt-10 mb-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white ring-4 ring-card">
                  {user?.name?.charAt(0) ?? 'U'}
                </div>
                <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center hover:bg-border/50 transition-colors">
                  <Camera size={12} className="text-muted" />
                </button>
              </div>
              <div className="flex gap-2 mb-1">
                <Button variant="secondary" size="sm" onClick={() => setEditing(!editing)}>
                  {editing ? 'Cancel' : 'Edit Profile'}
                </Button>
              </div>
            </div>

            {/* Name & badges */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display font-bold text-xl text-text">{user?.name ?? 'User'}</h2>
                  <CheckCircle2 size={16} className="text-primary" />
                </div>
                <p className="text-muted text-sm mt-0.5">{user?.email}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted">
                  <span className="flex items-center gap-1"><MapPin size={11} /> New York, USA</span>
                  <span className="flex items-center gap-1"><Calendar size={11} /> Joined Jan 2024</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  <Star size={10} /> Pro Plan
                </span>
                <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-success/10 text-success border border-success/20">
                  <CheckCircle2 size={10} /> Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={fadeUp}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Balance', value: `$${(user?.balance ?? 24850).toLocaleString()}`, icon: TrendingUp, color: 'text-primary' },
            { label: 'Transactions', value: '248', icon: Activity, color: 'text-ai' },
            { label: 'Savings Rate', value: '34%', icon: TrendingUp, color: 'text-success' },
            { label: 'Rewards Pts', value: '1,240', icon: Star, color: 'text-accent' },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card key={label} className="flex flex-col gap-2">
              <Icon size={16} className={color} />
              <p className="font-display font-bold text-xl text-text">{value}</p>
              <p className="text-xs text-muted">{label}</p>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={fadeUp}>
        <div className="flex gap-1 p-1 glass rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200',
                activeTab === tab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-muted hover:text-text'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-6">

            {/* Edit Form */}
            <AnimatePresence>
              {editing && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <Card>
                    <CardHeader><CardTitle>Edit Profile</CardTitle></CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" {...register('name')} />
                            {errors.name && <p className="text-xs text-error">{errors.name.message}</p>}
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" {...register('email')} />
                            {errors.email && <p className="text-xs text-error">{errors.email.message}</p>}
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input id="phone" placeholder="+1 (555) 000-0000" {...register('phone')} />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" placeholder="New York, USA" {...register('location')} />
                          </div>
                          <div className="flex flex-col gap-2 sm:col-span-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Input id="bio" placeholder="Tell us about yourself..." {...register('bio')} />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save changes'}
                          </Button>
                          <Button type="button" variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Contact Info */}
            <Card>
              <CardHeader><CardTitle>Contact Information</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Mail, label: 'Email', value: user?.email ?? 'alex@example.com' },
                    { icon: Phone, label: 'Phone', value: '+1 (555) 012-3456' },
                    { icon: MapPin, label: 'Location', value: 'New York, USA' },
                    { icon: Calendar, label: 'Member Since', value: 'January 2024' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-border/20">
                      <div className="w-8 h-8 rounded-lg bg-border/40 flex items-center justify-center shrink-0">
                        <Icon size={14} className="text-muted" />
                      </div>
                      <div>
                        <p className="text-xs text-muted">{label}</p>
                        <p className="text-sm font-medium text-text">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Linked Accounts */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Linked Accounts</CardTitle>
                  <Button variant="ghost" size="sm" className="text-primary text-xs">+ Add</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {linkedAccounts.map(({ icon: Icon, label, sub, active }) => (
                    <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-border/20">
                      <div className="w-9 h-9 rounded-xl bg-border/40 flex items-center justify-center">
                        <Icon size={16} className="text-muted" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text">{label}</p>
                        <p className="text-xs text-muted">{sub}</p>
                      </div>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full', active ? 'bg-success/10 text-success' : 'bg-border/40 text-muted')}>
                        {active ? 'Active' : 'Connect'}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ACTIVITY TAB */}
        {activeTab === 'activity' && (
          <motion.div key="activity" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-6">

            {/* Spending Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'This Month Spent', value: '$3,580', change: '+3.2%', up: false },
                { label: 'This Month Earned', value: '$6,450', change: '+12%', up: true },
                { label: 'Net Savings', value: '$2,870', change: '+18%', up: true },
              ].map(({ label, value, change, up }) => (
                <Card key={label}>
                  <p className="text-xs text-muted mb-2">{label}</p>
                  <p className="font-display font-bold text-2xl text-text">{value}</p>
                  <p className={cn('text-xs font-medium mt-1', up ? 'text-success' : 'text-error')}>{change} vs last month</p>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Activity</CardTitle>
                  <span className="text-xs text-muted flex items-center gap-1"><Clock size={11} /> Last 7 days</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col divide-y divide-border/50">
                  {recentActivity.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 py-3">
                      <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', item.color)}>
                        <item.icon size={16} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text">{item.label}</p>
                        <p className="text-xs text-muted">{item.time}</p>
                      </div>
                      <p className={cn('text-sm font-semibold', item.amount.startsWith('+') ? 'text-success' : 'text-text')}>
                        {item.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader><CardTitle>Achievements</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: '🎯', label: 'First Transfer', earned: true },
                    { icon: '💰', label: 'Saver Pro', earned: true },
                    { icon: '🚀', label: '100 Transactions', earned: true },
                    { icon: '🏆', label: 'Top Investor', earned: false },
                  ].map(({ icon, label, earned }) => (
                    <div key={label} className={cn('flex flex-col items-center gap-2 p-3 rounded-xl border text-center', earned ? 'border-primary/20 bg-primary/5' : 'border-border/40 bg-border/10 opacity-50')}>
                      <span className="text-2xl">{icon}</span>
                      <p className="text-xs font-medium text-text">{label}</p>
                      {earned && <span className="text-xs text-primary">Earned</span>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* SECURITY TAB */}
        {activeTab === 'security' && (
          <motion.div key="security" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-6">

            {/* Security Score */}
            <Card>
              <div className="flex items-center gap-5">
                <div className="relative w-20 h-20 shrink-0">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#2D3748" strokeWidth="2.5" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#10B981" strokeWidth="2.5"
                      strokeDasharray="80 100" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-bold text-lg text-primary">80</span>
                  </div>
                </div>
                <div>
                  <p className="font-display font-semibold text-lg text-text">Security Score</p>
                  <p className="text-muted text-sm mt-0.5">Your account is well protected</p>
                  <p className="text-xs text-primary mt-2">Enable biometrics to reach 100</p>
                </div>
              </div>
            </Card>

            {/* Settings */}
            <Card>
              <CardHeader><CardTitle>Security Settings</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-col divide-y divide-border/50">
                  {settingsSections.map(({ icon: Icon, label, sub, badge }) => (
                    <button key={label} className="flex items-center gap-4 py-4 hover:bg-border/20 -mx-2 px-2 rounded-xl transition-colors text-left">
                      <div className="w-9 h-9 rounded-xl bg-border/40 flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-muted" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text">{label}</p>
                        <p className="text-xs text-muted">{sub}</p>
                      </div>
                      {badge && (
                        <span className={cn('text-xs px-2 py-0.5 rounded-full mr-2',
                          badge === 'On' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
                        )}>{badge}</span>
                      )}
                      <ChevronRight size={16} className="text-muted" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Sessions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Active Sessions</CardTitle>
                  <Button variant="ghost" size="sm" className="text-error text-xs hover:text-error">Revoke all</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {[
                    { device: 'Chrome on Windows', location: 'New York, USA', time: 'Active now', current: true },
                    { device: 'Safari on iPhone', location: 'New York, USA', time: '2 hours ago', current: false },
                  ].map(({ device, location, time, current }) => (
                    <div key={device} className="flex items-center gap-3 p-3 rounded-xl bg-border/20">
                      <div className="w-9 h-9 rounded-xl bg-border/40 flex items-center justify-center">
                        <Smartphone size={16} className="text-muted" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-text">{device}</p>
                          {current && <span className="text-xs px-1.5 py-0.5 rounded-full bg-success/10 text-success">Current</span>}
                        </div>
                        <p className="text-xs text-muted">{location} · {time}</p>
                      </div>
                      {!current && <Button variant="ghost" size="sm" className="text-xs text-error hover:text-error">Revoke</Button>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border border-error/20">
              <CardHeader><CardTitle className="text-error">Danger Zone</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="outline" size="sm" className="border-error/30 text-error hover:bg-error/10" onClick={handleLogout}>
                    <LogOut size={14} /> Sign out all devices
                  </Button>
                  <Button variant="outline" size="sm" className="border-error/30 text-error hover:bg-error/10">
                    Delete account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
