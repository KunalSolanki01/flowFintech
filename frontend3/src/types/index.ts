export const colors = {
  primary: '#10B981',
  secondary: '#34D399',
  accent: '#FBBF24',
  ai: '#A855F7',
  success: '#22C55E',
  warning: '#F97316',
  error: '#DC2626',
  bg: '#0D1117',
  card: '#1A1F2E',
  border: '#2D3748',
  text: '#F9FAFB',
  textSecondary: '#A1A1AA',
} as const;

export type UserRole = 'admin' | 'loan_officer' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  trustScore?: number;
}

export interface LoanApplication {
  id: string;
  applicantName: string;
  amount: number;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  type: string;
  date: string;
  trustScore: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
  type?: 'text' | 'ai';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  time: string;
}
