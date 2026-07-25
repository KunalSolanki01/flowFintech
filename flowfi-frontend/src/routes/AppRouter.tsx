import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { AppLayout, AuthLayout } from '@/layouts/AppLayout'
import { Skeleton } from '@/components/ui/Skeleton'

const Login = lazy(() => import('@/pages/auth/Login'))
const Register = lazy(() => import('@/pages/auth/Register'))
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Wallet = lazy(() => import('@/pages/Wallet'))
const Profile = lazy(() => import('@/pages/Profile'))
const QRPaymentsPage = lazy(() => import('@/pages/QRPaymentsPage').then(m => ({ default: m.QRPaymentsPage })))
const TransactionsPage = lazy(() => import('@/pages/TransactionsPage').then(m => ({ default: m.TransactionsPage })))
const MerchantPage = lazy(() => import('@/pages/MerchantPage').then(m => ({ default: m.MerchantPage })))
const SplitPage = lazy(() => import('@/pages/SplitPage').then(m => ({ default: m.SplitPage })))
const LoanWizard = lazy(() => import('@/pages/loans/LoanWizard'))
const AIAssistant = lazy(() => import('@/pages/AIAssistant'))
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'))
const VideoVerification = lazy(() => import('@/pages/VideoVerification'))
const Chat = lazy(() => import('@/pages/Chat'))

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Suspense fallback={<PageLoader />}><Login /></Suspense>} />
          <Route path="/register" element={<Suspense fallback={<PageLoader />}><Register /></Suspense>} />
          <Route path="/forgot-password" element={<Suspense fallback={<PageLoader />}><ForgotPassword /></Suspense>} />
        </Route>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
          <Route path="/wallet" element={<Suspense fallback={<PageLoader />}><Wallet /></Suspense>} />
          <Route path="/profile" element={<Suspense fallback={<PageLoader />}><Profile /></Suspense>} />
          <Route path="/qr-payments" element={<Suspense fallback={<PageLoader />}><QRPaymentsPage /></Suspense>} />
          <Route path="/transactions" element={<Suspense fallback={<PageLoader />}><TransactionsPage /></Suspense>} />
          <Route path="/merchant" element={<Suspense fallback={<PageLoader />}><MerchantPage /></Suspense>} />
          <Route path="/split" element={<Suspense fallback={<PageLoader />}><SplitPage /></Suspense>} />
          <Route path="/loans" element={<Suspense fallback={<PageLoader />}><LoanWizard /></Suspense>} />
          <Route path="/ai-assistant" element={<Suspense fallback={<PageLoader />}><AIAssistant /></Suspense>} />
          <Route path="/admin" element={<Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>} />
          <Route path="/video-kyc" element={<Suspense fallback={<PageLoader />}><VideoVerification /></Suspense>} />
          <Route path="/chat" element={<Suspense fallback={<PageLoader />}><Chat /></Suspense>} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
