import { useState } from 'react';
import { Bell, X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Notification } from '../../types';

const mockNotifications: Notification[] = [
  { id: '1', title: 'Loan Approved', message: 'Application #LN-2847 has been approved for $45,000', type: 'success', read: false, time: '2m ago' },
  { id: '2', title: 'KYC Verification Required', message: 'Customer John D. needs video verification', type: 'warning', read: false, time: '15m ago' },
  { id: '3', title: 'AI Risk Alert', message: 'High-risk pattern detected on application #LN-2851', type: 'error', read: false, time: '1h ago' },
  { id: '4', title: 'New Application', message: 'New loan application received from Sarah M.', type: 'info', read: true, time: '3h ago' },
  { id: '5', title: 'Payment Received', message: 'EMI payment of $1,200 received for loan #LN-2801', type: 'success', read: true, time: '5h ago' },
];

const typeIcon = {
  success: <CheckCircle size={16} className="text-emerald-400" />,
  warning: <AlertTriangle size={16} className="text-amber-400" />,
  error: <XCircle size={16} className="text-red-400" />,
  info: <Info size={16} className="text-blue-400" />,
};

const typeDot = {
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  error: 'bg-red-400',
  info: 'bg-blue-400',
};

export default function NotificationDrawer() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const unread = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const dismiss = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative p-2.5 rounded-xl btn-ghost flex items-center justify-center"
      >
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-[#0D1117] text-[10px] font-bold flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setOpen(false)}>
          <div
            className="glass w-full max-w-sm h-full rounded-none rounded-l-2xl flex flex-col"
            style={{ borderRadius: '20px 0 0 20px' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#2D3748]/60">
              <div>
                <h3 className="font-semibold text-[#F9FAFB]">Notifications</h3>
                <p className="text-xs text-[#A1A1AA]">{unread} unread</p>
              </div>
              <div className="flex items-center gap-2">
                {unread > 0 && (
                  <button onClick={markAllRead} className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                    Mark all read
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-[#2D3748]/40 transition-colors">
                  <X size={16} className="text-[#A1A1AA]" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin py-2">
              {notifications.map(n => (
                <div
                  key={n.id}
                  className={cn(
                    'flex gap-3 px-6 py-4 border-b border-[#2D3748]/30 transition-colors hover:bg-[#2D3748]/20',
                    !n.read && 'bg-emerald-500/5'
                  )}
                >
                  <div className="mt-0.5">{typeIcon[n.type]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#F9FAFB] truncate">{n.title}</p>
                      {!n.read && <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', typeDot[n.type])} />}
                    </div>
                    <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">{n.message}</p>
                    <p className="text-[10px] text-[#A1A1AA]/60 mt-1">{n.time}</p>
                  </div>
                  <button onClick={() => dismiss(n.id)} className="text-[#A1A1AA]/40 hover:text-[#A1A1AA] transition-colors mt-0.5">
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
