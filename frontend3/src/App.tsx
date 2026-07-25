import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LoanWizard from './pages/LoanWizard';
import AIAssistant from './pages/AIAssistant';
import VideoVerification from './pages/VideoVerification';
import Chat from './pages/Chat';
import AdminDashboard from './pages/AdminDashboard';
import { ToastContainer } from './components/ui/Toast';
import type { UserRole } from './types';

// Change this to test different roles: 'admin' | 'loan_officer' | 'customer'
const CURRENT_ROLE: UserRole = 'admin';

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route element={<Layout role={CURRENT_ROLE} />}>
          <Route index element={<Navigate to="/loans" replace />} />
          <Route path="/loans" element={<LoanWizard />} />
          <Route path="/ai" element={<AIAssistant />} />
          <Route path="/verify" element={<VideoVerification />} />
          <Route path="/chat" element={<Chat />} />
          {CURRENT_ROLE === 'admin' && (
            <Route path="/admin" element={<AdminDashboard />} />
          )}
          <Route path="*" element={<Navigate to="/loans" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
