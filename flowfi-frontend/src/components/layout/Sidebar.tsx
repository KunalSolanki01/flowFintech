import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Wallet, User, LogOut, Zap,
  QrCode, ArrowLeftRight, Store, Users, FileText,
  Bot, Video, Shield
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'
import { toast } from '@/components/ui/toaster'

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/wallet', icon: Wallet, label: 'Wallet' },
  { to: '/qr-payments', icon: QrCode, label: 'QR Payments' },
  { to: '/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/merchant', icon: Store, label: 'Merchant' },
  { to: '/split', icon: Users, label: 'Split' },
  { to: '/loans', icon: FileText, label: 'Loans' },
  { to: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
  { to: '/video-kyc', icon: Video, label: 'Video KYC' },
  { to: '/chat', icon: Users, label: 'Chat' },
  { to: '/admin', icon: Shield, label: 'Admin' },
  { to: '/profile', icon: User, label: 'Profile' },
]

export function Sidebar() {
  const { logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  return (
    <aside className="hidden md:flex flex-col w-64 min-h-screen glass-strong border-r border-[#2D3748]/60 p-4 gap-6">
      <div className="flex items-center gap-2 px-2 py-1">
        <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center">
          <Zap size={16} className="text-white" />
        </div>
        <span className="font-display font-bold text-xl text-[#F9FAFB]">FlowFi</span>
      </div>

      <nav className="flex flex-col gap-1 flex-1 overflow-y-auto scrollbar-thin">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to + label}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/20'
                  : 'text-[#A1A1AA] hover:text-[#F9FAFB] hover:bg-[#2D3748]/30'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={17} className={isActive ? 'text-[#10B981]' : ''} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#A1A1AA] hover:text-[#DC2626] hover:bg-[#DC2626]/10 transition-all duration-200"
      >
        <LogOut size={17} />
        Logout
      </button>
    </aside>
  )
}
