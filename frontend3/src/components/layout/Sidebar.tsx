import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Bot, Video, MessageSquare,
  ShieldCheck, ChevronRight, Zap
} from 'lucide-react';
import { cn } from '../../lib/utils';
import type { UserRole } from '../../types';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  roles: UserRole[];
  badge?: string;
}

const navItems: NavItem[] = [
  { path: '/loans', label: 'Loans', icon: <FileText size={18} />, roles: ['admin', 'loan_officer', 'customer'] },
  { path: '/ai', label: 'AI Assistant', icon: <Bot size={18} />, roles: ['admin', 'loan_officer', 'customer'], badge: 'AI' },
  { path: '/verify', label: 'Video KYC', icon: <Video size={18} />, roles: ['admin', 'loan_officer', 'customer'] },
  { path: '/chat', label: 'Chat', icon: <MessageSquare size={18} />, roles: ['admin', 'loan_officer', 'customer'] },
  { path: '/admin', label: 'Admin', icon: <LayoutDashboard size={18} />, roles: ['admin'] },
];

interface SidebarProps {
  role: UserRole;
}

export default function Sidebar({ role }: SidebarProps) {
  const visible = navItems.filter(item => item.roles.includes(role));

  return (
    <aside className="w-64 h-screen flex flex-col glass rounded-none border-r border-[#2D3748]/60 sticky top-0">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-[#2D3748]/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
            <Zap size={18} className="text-[#0D1117]" />
          </div>
          <div>
            <h1 className="font-bold text-[#F9FAFB] text-lg leading-none" style={{ fontFamily: 'Plus Jakarta Sans' }}>FlowFi</h1>
            <p className="text-[10px] text-[#A1A1AA] mt-0.5 uppercase tracking-widest">Global</p>
          </div>
        </div>
      </div>

      {/* Role Badge */}
      <div className="px-6 py-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span className="text-xs font-medium text-[#A1A1AA] capitalize">{role.replace('_', ' ')}</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 space-y-1">
        <p className="text-[10px] font-semibold text-[#A1A1AA]/60 uppercase tracking-widest px-3 mb-3">Navigation</p>
        {visible.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
              isActive
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : 'text-[#A1A1AA] hover:text-[#F9FAFB] hover:bg-[#2D3748]/40'
            )}
          >
            {item.icon}
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-purple-500/20 text-purple-400 border border-purple-500/20">
                {item.badge}
              </span>
            )}
            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1 group-hover:translate-x-0 transition-transform" />
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-[#2D3748]/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/30 to-emerald-600/30 border border-emerald-500/30 flex items-center justify-center">
            <span className="text-xs font-bold text-emerald-400">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#F9FAFB] truncate">John Doe</p>
            <p className="text-xs text-[#A1A1AA] truncate">john@flowfi.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
