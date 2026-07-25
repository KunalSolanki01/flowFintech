import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import type { UserRole } from '../../types';

interface LayoutProps {
  role: UserRole;
}

export default function Layout({ role }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0D1117]">
      <Sidebar role={role} />
      <main className="flex-1 overflow-y-auto scrollbar-thin">
        <Outlet />
      </main>
    </div>
  );
}
