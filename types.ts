
export type Theme = 'dark' | 'light';

export interface User {
  id: string;
  name: string;
  email: string;
  onboardingComplete: boolean;
  profile?: UserProfile;
  firstName?: string;
  lastName?: string;
  walletBalance: number;
  isWaitlisted?: boolean; // New flag for storage logic
}

export interface UserProfile {
  incomeRange: string;
  riskTolerance: 'Conservative' | 'Balanced' | 'Aggressive';
  goal: string;
}

export interface InvestmentProduct {
  id: string;
  name: string;
  partner: string;
  type: 'FD' | 'Agriculture' | 'Land' | 'Islamic' | 'Govt' | 'Gold' | 'Mutual Fund';
  yield: number;
  minInvest: number;
  durationMonths: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  description: string;
  tags: string[];
  benefits: string[];
}

export interface PortfolioItem {
  id: string;
  productId: string;
  productName: string;
  partner: string;
  investedAmount: number;
  currentValue: number;
  purchaseDate: string;
  status: 'Active' | 'Completed';
}

export interface Goal {
  id: string;
  text: string;
  targetAmount: number;
  deadline?: string;
  completed: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'alert';
}

export interface AppState {
  user: User | null;
  theme: Theme;
  portfolio: PortfolioItem[];
  isLoading: boolean;
  notifications: Notification[];
}