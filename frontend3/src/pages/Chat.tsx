import { useState, useRef, useEffect } from 'react';
import { Send, Search, Phone, Video, MoreVertical, Circle } from 'lucide-react';
import Header from '../components/layout/Header';
import GlassCard from '../components/ui/GlassCard';
import { cn } from '../lib/utils';
import type { ChatMessage } from '../types';

interface Contact {
  id: string;
  name: string;
  role: string;
  online: boolean;
  lastMessage: string;
  time: string;
  unread: number;
  initials: string;
  color: string;
}

const contacts: Contact[] = [
  { id: '1', name: 'Sarah Mitchell', role: 'Loan Officer', online: true, lastMessage: 'Your application looks good!', time: '2m', unread: 2, initials: 'SM', color: 'from-emerald-500/30 to-teal-500/30' },
  { id: '2', name: 'James Wilson', role: 'KYC Specialist', online: true, lastMessage: 'Please upload your documents', time: '15m', unread: 0, initials: 'JW', color: 'from-blue-500/30 to-indigo-500/30' },
  { id: '3', name: 'Priya Sharma', role: 'Risk Analyst', online: false, lastMessage: 'Risk assessment complete', time: '1h', unread: 0, initials: 'PS', color: 'from-purple-500/30 to-pink-500/30' },
  { id: '4', name: 'Support Team', role: 'FlowFi Support', online: true, lastMessage: 'How can we help you today?', time: '3h', unread: 1, initials: 'ST', color: 'from-amber-500/30 to-orange-500/30' },
];

const initialMessages: Record<string, ChatMessage[]> = {
  '1': [
    { id: '1', sender: 'Sarah Mitchell', content: 'Hi! I\'ve reviewed your loan application for $45,000.', timestamp: '10:30 AM', isOwn: false },
    { id: '2', sender: 'You', content: 'Great! What\'s the status?', timestamp: '10:31 AM', isOwn: true },
    { id: '3', sender: 'Sarah Mitchell', content: 'Your application looks good! Your trust score of 78 qualifies you for our standard rate of 10.5% p.a.', timestamp: '10:32 AM', isOwn: false },
    { id: '4', sender: 'Sarah Mitchell', content: 'We just need the video KYC to be completed and you\'re all set!', timestamp: '10:32 AM', isOwn: false },
  ],
  '2': [
    { id: '1', sender: 'James Wilson', content: 'Hello! I\'m your KYC specialist. Please upload your government ID and income proof.', timestamp: '9:15 AM', isOwn: false },
  ],
};

export default function Chat() {
  const [activeContact, setActiveContact] = useState<Contact>(contacts[0]);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(initialMessages);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const currentMessages = messages[activeContact.id] ?? [];
  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, activeContact]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    };
    setMessages(prev => ({ ...prev, [activeContact.id]: [...(prev[activeContact.id] ?? []), msg] }));
    setInput('');

    // Simulate reply
    setTimeout(() => {
      const reply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: activeContact.name,
        content: 'Thanks for your message! I\'ll get back to you shortly.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: false,
      };
      setMessages(prev => ({ ...prev, [activeContact.id]: [...(prev[activeContact.id] ?? []), reply] }));
    }, 1500);
  };

  return (
    <div>
      <Header title="Chat" subtitle="Communicate with your loan team" />
      <div className="p-6 h-[calc(100vh-80px)]">
        <div className="flex gap-5 h-full">
          {/* Contacts */}
          <GlassCard className="w-80 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-[#2D3748]/60">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search contacts..."
                  className="input-field pl-9 h-9 text-xs"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin">
              {filtered.map(contact => (
                <button
                  key={contact.id}
                  onClick={() => setActiveContact(contact)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3.5 transition-all duration-200 border-b border-[#2D3748]/30',
                    activeContact.id === contact.id ? 'bg-emerald-500/10 border-l-2 border-l-emerald-500' : 'hover:bg-[#2D3748]/20'
                  )}
                >
                  <div className="relative flex-shrink-0">
                    <div className={cn('w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center', contact.color)}>
                      <span className="text-xs font-bold text-[#F9FAFB]">{contact.initials}</span>
                    </div>
                    {contact.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#1A1F2E]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-[#F9FAFB] truncate">{contact.name}</p>
                      <span className="text-[10px] text-[#A1A1AA] flex-shrink-0 ml-2">{contact.time}</span>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-xs text-[#A1A1AA] truncate">{contact.lastMessage}</p>
                      {contact.unread > 0 && (
                        <span className="w-4 h-4 rounded-full bg-emerald-500 text-[#0D1117] text-[9px] font-bold flex items-center justify-center flex-shrink-0 ml-2">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Chat Window */}
          <GlassCard className="flex-1 flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-[#2D3748]/60">
              <div className="relative">
                <div className={cn('w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center', activeContact.color)}>
                  <span className="text-sm font-bold text-[#F9FAFB]">{activeContact.initials}</span>
                </div>
                {activeContact.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#1A1F2E]" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[#F9FAFB]">{activeContact.name}</p>
                <div className="flex items-center gap-1.5">
                  <Circle size={6} className={cn('fill-current', activeContact.online ? 'text-emerald-400' : 'text-[#A1A1AA]')} />
                  <span className="text-xs text-[#A1A1AA]">{activeContact.online ? 'Online' : 'Offline'} · {activeContact.role}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2.5 rounded-xl btn-ghost"><Phone size={16} /></button>
                <button className="p-2.5 rounded-xl btn-ghost"><Video size={16} /></button>
                <button className="p-2.5 rounded-xl btn-ghost"><MoreVertical size={16} /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6 space-y-4">
              {currentMessages.map(msg => (
                <div key={msg.id} className={cn('flex gap-3', msg.isOwn ? 'justify-end' : 'justify-start')}>
                  {!msg.isOwn && (
                    <div className={cn('w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center flex-shrink-0 mt-1', activeContact.color)}>
                      <span className="text-[10px] font-bold text-[#F9FAFB]">{activeContact.initials}</span>
                    </div>
                  )}
                  <div className="max-w-[65%]">
                    <div className={cn(
                      'px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
                      msg.isOwn
                        ? 'bg-emerald-500 text-[#0D1117] font-medium rounded-br-sm'
                        : 'glass text-[#F9FAFB] rounded-bl-sm'
                    )}>
                      {msg.content}
                    </div>
                    <p className={cn('text-[10px] text-[#A1A1AA] mt-1', msg.isOwn ? 'text-right' : 'text-left')}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-[#2D3748]/60">
              <div className="flex gap-3">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder={`Message ${activeContact.name}...`}
                  className="input-field flex-1"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="btn-primary px-4 disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
