import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ArrowLeft, DollarSign, User, FileCheck, CheckCircle2 } from 'lucide-react';
import Header from '../components/layout/Header';
import GlassCard from '../components/ui/GlassCard';
import Timeline from '../components/ui/Timeline';
import TrustScore from '../components/ui/TrustScore';
import { toast } from '../components/ui/Toast';
import { formatCurrency } from '../lib/utils';

const step1Schema = z.object({
  loanType: z.string().min(1, 'Select a loan type'),
  amount: z.number().min(1000, 'Minimum $1,000').max(500000, 'Maximum $500,000'),
  tenure: z.number().min(6).max(360),
  purpose: z.string().min(10, 'Describe the purpose (min 10 chars)'),
});

const step2Schema = z.object({
  fullName: z.string().min(2, 'Full name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
  income: z.number().min(1000, 'Annual income required'),
  employment: z.string().min(1, 'Select employment type'),
});

type Step1 = z.infer<typeof step1Schema>;
type Step2 = z.infer<typeof step2Schema>;

const loanTypes = ['Personal Loan', 'Home Loan', 'Business Loan', 'Education Loan', 'Auto Loan'];
const employmentTypes = ['Salaried', 'Self-Employed', 'Business Owner', 'Freelancer'];

const timelineSteps = [
  { id: 1, label: 'Loan Details', status: 'active' as const },
  { id: 2, label: 'Personal Info', status: 'pending' as const },
  { id: 3, label: 'Documents', status: 'pending' as const },
  { id: 4, label: 'Review', status: 'pending' as const },
];

export default function LoanWizard() {
  const [step, setStep] = useState(1);
  const [step1Data, setStep1Data] = useState<Partial<Step1>>({});
  const [step2Data, setStep2Data] = useState<Partial<Step2>>({});
  const [submitted, setSubmitted] = useState(false);

  const steps = timelineSteps.map((s, i) => ({
    ...s,
    status: i + 1 < step ? 'completed' : i + 1 === step ? 'active' : 'pending',
  })) as typeof timelineSteps;

  const form1 = useForm<Step1>({ resolver: zodResolver(step1Schema), defaultValues: step1Data });
  const form2 = useForm<Step2>({ resolver: zodResolver(step2Schema), defaultValues: step2Data });

  const emi = step1Data.amount && step1Data.tenure
    ? Math.round((step1Data.amount * 0.01 * Math.pow(1.01, step1Data.tenure)) / (Math.pow(1.01, step1Data.tenure) - 1))
    : 0;

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <GlassCard className="p-12 text-center max-w-md w-full">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
            <CheckCircle2 size={40} className="text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-[#F9FAFB] mb-2">Application Submitted!</h2>
          <p className="text-[#A1A1AA] mb-6">Your loan application has been received. Reference ID: <span className="text-emerald-400 font-mono font-bold">#LN-{Math.floor(Math.random() * 9000 + 1000)}</span></p>
          <div className="flex justify-center mb-6">
            <TrustScore score={78} size="lg" />
          </div>
          <p className="text-xs text-[#A1A1AA]">Our team will review your application within 24 hours.</p>
          <button onClick={() => { setSubmitted(false); setStep(1); }} className="btn-primary mt-6 w-full">
            Submit Another Application
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div>
      <Header title="Loan Application" subtitle="Complete the wizard to apply for a loan" />
      <div className="p-8 max-w-3xl mx-auto">
        {/* Timeline */}
        <GlassCard className="p-6 mb-8">
          <Timeline steps={steps} orientation="horizontal" />
        </GlassCard>

        {/* Step 1 */}
        {step === 1 && (
          <GlassCard className="p-8" glow="primary">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <DollarSign size={20} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-[#F9FAFB]">Loan Details</h3>
                <p className="text-xs text-[#A1A1AA]">Tell us about the loan you need</p>
              </div>
            </div>

            <form onSubmit={form1.handleSubmit(data => { setStep1Data(data); setStep(2); })} className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Loan Type</label>
                <select {...form1.register('loanType')} className="input-field">
                  <option value="">Select loan type</option>
                  {loanTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {form1.formState.errors.loanType && <p className="text-xs text-red-400 mt-1">{form1.formState.errors.loanType.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Loan Amount ($)</label>
                  <input type="number" {...form1.register('amount', { valueAsNumber: true })} placeholder="50000" className="input-field" />
                  {form1.formState.errors.amount && <p className="text-xs text-red-400 mt-1">{form1.formState.errors.amount.message}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Tenure (months)</label>
                  <input type="number" {...form1.register('tenure', { valueAsNumber: true })} placeholder="36" className="input-field" />
                  {form1.formState.errors.tenure && <p className="text-xs text-red-400 mt-1">{form1.formState.errors.tenure.message}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Purpose</label>
                <textarea {...form1.register('purpose')} rows={3} placeholder="Describe the purpose of this loan..." className="input-field resize-none" />
                {form1.formState.errors.purpose && <p className="text-xs text-red-400 mt-1">{form1.formState.errors.purpose.message}</p>}
              </div>

              {emi > 0 && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-xs text-[#A1A1AA]">Estimated Monthly EMI</p>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(emi)}<span className="text-sm font-normal text-[#A1A1AA]">/mo</span></p>
                </div>
              )}

              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                Continue <ArrowRight size={16} />
              </button>
            </form>
          </GlassCard>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <GlassCard className="p-8" glow="primary">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <User size={20} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-[#F9FAFB]">Personal Information</h3>
                <p className="text-xs text-[#A1A1AA]">Your personal and financial details</p>
              </div>
            </div>

            <form onSubmit={form2.handleSubmit(data => { setStep2Data(data); setStep(3); })} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Full Name</label>
                  <input {...form2.register('fullName')} placeholder="John Doe" className="input-field" />
                  {form2.formState.errors.fullName && <p className="text-xs text-red-400 mt-1">{form2.formState.errors.fullName.message}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Email</label>
                  <input type="email" {...form2.register('email')} placeholder="john@example.com" className="input-field" />
                  {form2.formState.errors.email && <p className="text-xs text-red-400 mt-1">{form2.formState.errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Phone</label>
                  <input {...form2.register('phone')} placeholder="+1 234 567 8900" className="input-field" />
                  {form2.formState.errors.phone && <p className="text-xs text-red-400 mt-1">{form2.formState.errors.phone.message}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Annual Income ($)</label>
                  <input type="number" {...form2.register('income', { valueAsNumber: true })} placeholder="75000" className="input-field" />
                  {form2.formState.errors.income && <p className="text-xs text-red-400 mt-1">{form2.formState.errors.income.message}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 block">Employment Type</label>
                <select {...form2.register('employment')} className="input-field">
                  <option value="">Select employment type</option>
                  {employmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {form2.formState.errors.employment && <p className="text-xs text-red-400 mt-1">{form2.formState.errors.employment.message}</p>}
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-ghost flex items-center gap-2">
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        {/* Step 3 - Documents */}
        {step === 3 && (
          <GlassCard className="p-8" glow="primary">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <FileCheck size={20} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-[#F9FAFB]">Upload Documents</h3>
                <p className="text-xs text-[#A1A1AA]">Required for verification</p>
              </div>
            </div>

            <div className="space-y-4">
              {['Government ID (Passport/License)', 'Proof of Income (Last 3 months)', 'Bank Statement (Last 6 months)'].map(doc => (
                <div key={doc} className="flex items-center justify-between p-4 rounded-xl border border-dashed border-[#2D3748] hover:border-emerald-500/40 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <FileCheck size={18} className="text-[#A1A1AA] group-hover:text-emerald-400 transition-colors" />
                    <span className="text-sm text-[#A1A1AA] group-hover:text-[#F9FAFB] transition-colors">{doc}</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium">Upload</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep(2)} className="btn-ghost flex items-center gap-2">
                <ArrowLeft size={16} /> Back
              </button>
              <button onClick={() => setStep(4)} className="btn-primary flex-1 flex items-center justify-center gap-2">
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </GlassCard>
        )}

        {/* Step 4 - Review */}
        {step === 4 && (
          <GlassCard className="p-8" glow="primary">
            <h3 className="font-bold text-[#F9FAFB] mb-6">Review & Submit</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40">
                <p className="text-xs text-[#A1A1AA] mb-1">Loan Type</p>
                <p className="font-semibold text-[#F9FAFB]">{step1Data.loanType}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40">
                <p className="text-xs text-[#A1A1AA] mb-1">Amount</p>
                <p className="font-semibold text-emerald-400">{step1Data.amount ? formatCurrency(step1Data.amount) : '-'}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40">
                <p className="text-xs text-[#A1A1AA] mb-1">Applicant</p>
                <p className="font-semibold text-[#F9FAFB]">{step2Data.fullName}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40">
                <p className="text-xs text-[#A1A1AA] mb-1">Tenure</p>
                <p className="font-semibold text-[#F9FAFB]">{step1Data.tenure} months</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(3)} className="btn-ghost flex items-center gap-2">
                <ArrowLeft size={16} /> Back
              </button>
              <button
                onClick={() => {
                  toast({ type: 'success', title: 'Application Submitted!', message: 'Your loan application is under review.' });
                  setSubmitted(true);
                }}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                Submit Application <CheckCircle2 size={16} />
              </button>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
