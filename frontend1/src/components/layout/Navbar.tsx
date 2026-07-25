import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Wallet, User, Bell, Zap } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

export function Navbar() {
  const { user } = useAuthStore()

  return (
    <header className="glass-strong border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-2 md:hidden">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <Zap size={14} className="text-white" />
        </div>
        <span className="font-display font-bold text-lg text-text">FlowFi</span>
      </div>

      {/* Mobile nav */}
      <nav className="flex md:hidden items-center gap-1 ml-auto mr-4">
        {[
          { to: '/dashboard', icon: LayoutDashboard },
          { to: '/wallet', icon: Wallet },
          { to: '/profile', icon: User },
        ].map(({ to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `p-2 rounded-lg transition-colors ${isActive ? 'text-primary bg-primary/10' : 'text-muted hover:text-text'}`
            }
          >
            <Icon size={18} />
          </NavLink>
        ))}
      </nav>

      <div className="hidden md:block" />

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-xl text-muted hover:text-text hover:bg-border/30 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white">
            {user?.name?.charAt(0) ?? 'U'}
          </div>
          <span className="hidden sm:block text-sm font-medium text-text">{user?.name ?? 'User'}</span>
        </div>
      </div>
    </header>
  )
}
