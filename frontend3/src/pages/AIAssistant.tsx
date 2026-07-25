import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, RefreshCw, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import Header from '../components/layout/Header';
import GlassCard from '../components/ui/GlassCard';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestions = [
  'What loan amount am I eligible for?',
  'Explain the KYC verification process',
  'What documents do I need for a home loan?',
  'How is my trust score calculated?',
  'What are the current interest rates?',
];

const aiResponses: Record<string, string> = {
  default: "I'm FlowFi's AI assistant. I can help you with loan eligibility, document requirements, interest rates, and application status. What would you like to know?",
  eligible: "Based on your profile, you may be eligible for loans up to **$150,000**. This is calculated using your income, credit history, and existing obligations. Your current trust score of 78 puts you in the **Good** category. Would you like to start an application?",
  kyc: "The KYC (Know Your Customer) process involves:\n\n1. **Identity Verification** — Upload a government-issued ID\n2. **Video Verification** — A 2-minute live video call with our officer\n3. **Document Review** — Income proof and bank statements\n4. **AI Analysis** — Our system cross-checks all data\n\nThe entire process takes about 15-20 minutes.",
  documents: "For a **Home Loan**, you'll need:\n\n• Government-issued photo ID\n• Last 3 months' salary slips\n• Last 6 months' bank statements\n• Property documents\n• Income Tax Returns (last 2 years)\n• Employment verification letter\n\nAll documents can be uploaded digitally in the Loan Wizard.",
  trust: "Your **Trust Score** is calculated using:\n\n• Credit history (35%)\n• Income stability (25%)\n• Debt-to-income ratio (20%)\n• Document authenticity (15%)\n• Behavioral patterns (5%)\n\nA score above 75 qualifies for premium rates.",
  rates: "Current interest rates at FlowFi:\n\n• Personal Loan: **10.5% - 18% p.a.**\n• Home Loan: **8.5% - 12% p.a.**\n• Business Loan: **12% - 22% p.a.**\n• Education Loan: **9% - 14% p.a.**\n\nRates depend on your trust score and loan tenure.",
};

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('eligible') || lower.includes('amount')) return aiResponses.eligible;
  if (lower.includes('kyc') || lower.includes('verif')) return aiResponses.kyc;
  if (lower.includes('document')) return aiResponses.documents;
  if (lower.includes('trust') || lower.includes('score')) return aiResponses.trust;
  if (lower.includes('rate') || lower.includes('interest')) return aiResponses.rates;
  return aiResponses.default;
}

function MessageBubble({ msg }: { msg: Message }) {
  const isAI = msg.role === 'assistant';

  return (
    <div className={cn('flex gap-3', isAI ? 'justify-start' : 'justify-end')}>
      {isAI && (
        <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0 mt-1">
          <Bot size={16} className="text-purple-400" />
        </div>
      )}
      <div className={cn('max-w-[75%] space-y-1')}>
        <div className={cn(
          'px-4 py-3 rounded-2xl text-sm leading-relaxed',
          isAI
            ? 'glass border-purple-500/20 text-[#F9FAFB]'
            : 'bg-emerald-500 text-[#0D1117] font-medium rounded-br-sm'
        )}>
          {msg.content.split('\n').map((line, i) => (
            <p key={i} className={line === '' ? 'h-2' : ''}>
              {line.replace(/\*\*(.*?)\*\*/g, '$1')}
            </p>
          ))}
        </div>
        {isAI && (
          <div className="flex items-center gap-2 px-1">
            <button className="p-1 rounded-lg hover:bg-[#2D3748]/40 transition-colors text-[#A1A1AA] hover:text-[#F9FAFB]"><ThumbsUp size={12} /></button>
            <button className="p-1 rounded-lg hover:bg-[#2D3748]/40 transition-colors text-[#A1A1AA] hover:text-[#F9FAFB]"><ThumbsDown size={12} /></button>
            <button className="p-1 rounded-lg hover:bg-[#2D3748]/40 transition-colors text-[#A1A1AA] hover:text-[#F9FAFB]"><Copy size={12} /></button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: aiResponses.default, timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    await new Promise(r => setTimeout(r, 1200));
    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: getAIResponse(text), timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header title="AI Assistant" subtitle="Powered by FlowFi Intelligence" />

      <div className="flex flex-1 overflow-hidden p-6 gap-6">
        {/* Chat */}
        <div className="flex-1 flex flex-col glass overflow-hidden">
          {/* AI Header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-[#2D3748]/60">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-purple-500/30 flex items-center justify-center animate-float">
              <Sparkles size={18} className="text-purple-400" />
            </div>
            <div>
              <p className="font-semibold text-[#F9FAFB]">FlowFi AI</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-[#A1A1AA]">Online · Instant responses</span>
              </div>
            </div>
            <button
              onClick={() => setMessages([{ id: '0', role: 'assistant', content: aiResponses.default, timestamp: new Date() }])}
              className="ml-auto p-2 rounded-xl btn-ghost"
            >
              <RefreshCw size={15} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6 space-y-5">
            {messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                  <Bot size={16} className="text-purple-400" />
                </div>
                <div className="glass px-4 py-3 rounded-2xl border-purple-500/20">
                  <div className="flex gap-1.5 items-center h-5">
                    {[0, 1, 2].map(i => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-6 py-4 border-t border-[#2D3748]/60">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
                placeholder="Ask anything about loans, rates, eligibility..."
                className="input-field flex-1"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Suggestions Panel */}
        <div className="w-72 flex flex-col gap-4">
          <GlassCard className="p-5">
            <p className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-4">Quick Questions</p>
            <div className="space-y-2">
              {suggestions.map(s => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="w-full text-left text-sm text-[#A1A1AA] hover:text-[#F9FAFB] px-3 py-2.5 rounded-xl hover:bg-[#2D3748]/40 transition-all duration-200 border border-transparent hover:border-[#2D3748]/60"
                >
                  {s}
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5" glow="ai">
            <p className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-3">AI Capabilities</p>
            <div className="space-y-3">
              {[
                { label: 'Loan Eligibility', pct: 95 },
                { label: 'Risk Assessment', pct: 88 },
                { label: 'Document Analysis', pct: 92 },
                { label: 'Fraud Detection', pct: 97 },
              ].map(cap => (
                <div key={cap.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#A1A1AA]">{cap.label}</span>
                    <span className="text-purple-400 font-semibold">{cap.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#2D3748]/60">
                    <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${cap.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
