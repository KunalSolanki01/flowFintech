import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Wallet, User, Zap } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import NotificationDrawer from '@/components/ui/NotificationDrawer'

export function Navbar() {
  const { user } = useAuthStore()

  return (
    <header className="glass-strong border-b border-[#2D3748]/60 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-2 md:hidden">
        <div className="w-7 h-7 rounded-lg bg-[#10B981] flex items-center justify-center">
          <Zap size={14} className="text-white" />
        </div>
        <span className="font-display font-bold text-lg text-[#F9FAFB]">FlowFi</span>
      </div>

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
              `p-2 rounded-lg transition-colors ${isActive ? 'text-[#10B981] bg-[#10B981]/10' : 'text-[#A1A1AA] hover:text-[#F9FAFB]'}`
            }
          >
            <Icon size={18} />
          </NavLink>
        ))}
      </nav>

      <div className="hidden md:block" />

      <div className="flex items-center gap-3">
        <NotificationDrawer />
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#10B981] to-[#34D399] flex items-center justify-center text-xs font-bold text-white">
            {user?.name?.charAt(0) ?? 'U'}
          </div>
          <span className="hidden sm:block text-sm font-medium text-[#F9FAFB]">{user?.name ?? 'User'}</span>
        </div>
      </div>
    </header>
  )
}
