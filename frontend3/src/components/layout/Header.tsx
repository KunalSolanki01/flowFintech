import { Search } from 'lucide-react';
import NotificationDrawer from '../ui/NotificationDrawer';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-8 py-5 border-b border-[#2D3748]/60 sticky top-0 z-30 bg-[#0D1117]/80 backdrop-blur-xl">
      <div>
        <h2 className="text-xl font-bold text-[#F9FAFB]" style={{ fontFamily: 'Plus Jakarta Sans' }}>{title}</h2>
        {subtitle && <p className="text-sm text-[#A1A1AA] mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
          <input
            type="text"
            placeholder="Search..."
            className="input-field pl-9 w-56 h-9 text-xs"
          />
        </div>
        <NotificationDrawer />
      </div>
    </header>
  );
}
