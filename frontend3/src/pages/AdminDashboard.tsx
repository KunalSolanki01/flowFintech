import { useState } from 'react';
import {
  TrendingUp, Users, DollarSign, AlertTriangle,
  MoreHorizontal, Eye, CheckCircle, XCircle, Filter
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import Header from '../components/layout/Header';
import GlassCard from '../components/ui/GlassCard';
import TrustScore from '../components/ui/TrustScore';
import { toast } from '../components/ui/Toast';
import { formatCurrency, getStatusColor } from '../lib/utils';
import { cn } from '../lib/utils';
import type { LoanApplication } from '../types';

const areaData = [
  { month: 'Jan', disbursed: 420000, applications: 45 },
  { month: 'Feb', disbursed: 380000, applications: 38 },
  { month: 'Mar', disbursed: 510000, applications: 62 },
  { month: 'Apr', disbursed: 470000, applications: 55 },
  { month: 'May', disbursed: 620000, applications: 78 },
  { month: 'Jun', disbursed: 580000, applications: 71 },
  { month: 'Jul', disbursed: 750000, applications: 94 },
];

const pieData = [
  { name: 'Personal', value: 38, color: '#10B981' },
  { name: 'Home', value: 28, color: '#34D399' },
  { name: 'Business', value: 22, color: '#FBBF24' },
  { name: 'Education', value: 12, color: '#A855F7' },
];

const loans: LoanApplication[] = [
  { id: 'LN-2847', applicantName: 'Sarah Johnson', amount: 45000, status: 'approved', type: 'Personal', date: '2024-07-20', trustScore: 85 },
  { id: 'LN-2848', applicantName: 'Michael Chen', amount: 120000, status: 'under_review', type: 'Home', date: '2024-07-19', trustScore: 72 },
  { id: 'LN-2849', applicantName: 'Priya Patel', amount: 25000, status: 'pending', type: 'Education', date: '2024-07-19', trustScore: 68 },
  { id: 'LN-2850', applicantName: 'James Williams', amount: 80000, status: 'approved', type: 'Business', date: '2024-07-18', trustScore: 91 },
  { id: 'LN-2851', applicantName: 'Emma Davis', amount: 35000, status: 'rejected', type: 'Personal', date: '2024-07-18', trustScore: 42 },
  { id: 'LN-2852', applicantName: 'Carlos Rodriguez', amount: 200000, status: 'under_review', type: 'Home', date: '2024-07-17', trustScore: 78 },
];

const stats = [
  { label: 'Total Disbursed', value: '$3.73M', change: '+18.2%', icon: <DollarSign size={20} />, color: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/20' },
  { label: 'Active Applications', value: '443', change: '+12.5%', icon: <TrendingUp size={20} />, color: 'text-blue-400', bg: 'bg-blue-500/15', border: 'border-blue-500/20' },
  { label: 'Total Customers', value: '2,847', change: '+8.1%', icon: <Users size={20} />, color: 'text-purple-400', bg: 'bg-purple-500/15', border: 'border-purple-500/20' },
  { label: 'Risk Alerts', value: '7', change: '-3 today', icon: <AlertTriangle size={20} />, color: 'text-amber-400', bg: 'bg-amber-500/15', border: 'border-amber-500/20' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass px-4 py-3 text-xs">
      <p className="font-semibold text-[#F9FAFB] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.name === 'disbursed' ? formatCurrency(p.value) : p.value}</p>
      ))}
    </div>
  );
};

export default function AdminDashboard() {
  const [applications, setApplications] = useState(loans);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = statusFilter === 'all' ? applications : applications.filter(a => a.status === statusFilter);

  const updateStatus = (id: string, status: LoanApplication['status']) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast({ type: status === 'approved' ? 'success' : 'error', title: `Application ${status}`, message: `Loan ${id} has been ${status}.` });
  };

  return (
    <div>
      <Header title="Admin Dashboard" subtitle="FlowFi operations overview" />
      <div className="p-8 space-y-8">

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          {stats.map(stat => (
            <GlassCard key={stat.label} className="p-6" hover glow="primary">
              <div className="flex items-start justify-between mb-4">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center border', stat.bg, stat.border, stat.color)}>
                  {stat.icon}
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold text-[#F9FAFB]">{stat.value}</p>
              <p className="text-xs text-[#A1A1AA] mt-1">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-3 gap-5">
          <GlassCard className="col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-[#F9FAFB]">Disbursement Trend</h3>
                <p className="text-xs text-[#A1A1AA] mt-0.5">Monthly loan disbursements</p>
              </div>
              <select className="input-field w-auto text-xs px-3 py-1.5 h-auto">
                <option>Last 7 months</option>
                <option>Last year</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorDisbursed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,55,72,0.4)" />
                <XAxis dataKey="month" tick={{ fill: '#A1A1AA', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#A1A1AA', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="disbursed" stroke="#10B981" strokeWidth={2} fill="url(#colorDisbursed)" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-bold text-[#F9FAFB] mb-1">Loan Types</h3>
            <p className="text-xs text-[#A1A1AA] mb-6">Distribution by category</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: '#1A1F2E', border: '1px solid #2D3748', borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="text-[#A1A1AA]">{d.name}</span>
                  </div>
                  <span className="font-semibold text-[#F9FAFB]">{d.value}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Applications Table */}
        <GlassCard className="overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#2D3748]/60">
            <div>
              <h3 className="font-bold text-[#F9FAFB]">Recent Applications</h3>
              <p className="text-xs text-[#A1A1AA] mt-0.5">{filtered.length} applications</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40">
                {['all', 'pending', 'under_review', 'approved', 'rejected'].map(s => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize',
                      statusFilter === s ? 'bg-emerald-500/20 text-emerald-400' : 'text-[#A1A1AA] hover:text-[#F9FAFB]'
                    )}
                  >
                    {s.replace('_', ' ')}
                  </button>
                ))}
              </div>
              <button className="btn-ghost flex items-center gap-2 text-xs">
                <Filter size={14} /> Filter
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2D3748]/40">
                  {['Application ID', 'Applicant', 'Amount', 'Type', 'Trust Score', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((loan, i) => (
                  <tr key={loan.id} className={cn('border-b border-[#2D3748]/30 transition-colors hover:bg-[#2D3748]/20', i % 2 === 0 && 'bg-[#0D1117]/20')}>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-emerald-400 font-semibold">{loan.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 flex items-center justify-center">
                          <span className="text-[10px] font-bold text-emerald-400">
                            {loan.applicantName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-[#F9FAFB]">{loan.applicantName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-[#F9FAFB]">{formatCurrency(loan.amount)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#A1A1AA]">{loan.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <TrustScore score={loan.trustScore} size="sm" showLabel={false} />
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-lg capitalize', getStatusColor(loan.status))}>
                        {loan.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 rounded-lg hover:bg-[#2D3748]/40 transition-colors text-[#A1A1AA] hover:text-[#F9FAFB]">
                          <Eye size={14} />
                        </button>
                        {loan.status === 'pending' || loan.status === 'under_review' ? (
                          <>
                            <button
                              onClick={() => updateStatus(loan.id, 'approved')}
                              className="p-1.5 rounded-lg hover:bg-emerald-500/20 transition-colors text-[#A1A1AA] hover:text-emerald-400"
                            >
                              <CheckCircle size={14} />
                            </button>
                            <button
                              onClick={() => updateStatus(loan.id, 'rejected')}
                              className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors text-[#A1A1AA] hover:text-red-400"
                            >
                              <XCircle size={14} />
                            </button>
                          </>
                        ) : null}
                        <button className="p-1.5 rounded-lg hover:bg-[#2D3748]/40 transition-colors text-[#A1A1AA] hover:text-[#F9FAFB]">
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
