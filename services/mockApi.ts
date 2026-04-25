import { User, UserProfile, PortfolioItem, InvestmentProduct, Goal, Notification } from '../types';
import { INVESTMENT_PRODUCTS } from '../constants';

const STORAGE_KEYS = {
  USERS_DB: 'decken_users_db',
  SESSION: 'decken_user_session',
  PORTFOLIO: 'decken_portfolio',
  GOALS: 'decken_goals',
  NOTIFICATIONS: 'decken_notifications'
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  auth: {
    getSession: (): User | null => {
      const stored = localStorage.getItem(STORAGE_KEYS.SESSION);
      return stored ? JSON.parse(stored) : null;
    },

    register: async (data: any): Promise<User> => {
      await delay(1000);
      
      const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || '[]');
      const existing = users.find((u: any) => u.email === data.email);
      
      if (existing) {
        throw new Error('User already exists');
      }

      const newUser = {
        id: 'u_' + Date.now(),
        firstName: data.firstName,
        lastName: data.lastName,
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        // @ts-ignore
        password: data.password, 
        onboardingComplete: false,
        profile: undefined,
        walletBalance: 30000 // Starting balance as requested
      };

      users.push(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(users));
      
      // Auto login
      const { password, ...sessionUser } = newUser;
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
      
      return sessionUser as User;
    },

    login: async (email: string, password: string): Promise<User> => {
      await delay(800);
      const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (!user) {
        throw new Error('Invalid email or password');
      }

      const { password: _, ...sessionUser } = user;
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
      return sessionUser as User;
    },

    signOut: async () => {
      await delay(300);
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    },

    updateProfile: async (profile: UserProfile): Promise<User> => {
      await delay(2000); 
      const currentSession = api.auth.getSession();
      if (!currentSession) throw new Error('No session');

      const updatedUser = { ...currentSession, profile, onboardingComplete: true };
      
      api.users.saveUser(updatedUser);
      return updatedUser;
    }
  },

  users: {
    saveUser: (user: User) => {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
      const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        // preserve password from db
        const dbUser = users[userIndex];
        users[userIndex] = { ...user, password: dbUser.password };
        localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(users));
      }
    },
    
    addFunds: async (userId: string, amount: number): Promise<User> => {
      await delay(2000); // Slower for SSL mock effect
      const session = api.auth.getSession();
      if (!session || session.id !== userId) throw new Error('Session invalid');

      const updatedUser = { ...session, walletBalance: session.walletBalance + amount };
      api.users.saveUser(updatedUser);
      
      // Add notification
      await api.notifications.add(userId, {
        title: 'Deposit Successful',
        message: `SSLCommerz: Received ৳${amount.toLocaleString()} via Gateway.`,
        type: 'success'
      });

      return updatedUser;
    }
  },

  investments: {
    getAll: async (): Promise<InvestmentProduct[]> => {
      await delay(500);
      return INVESTMENT_PRODUCTS;
    },

    getPortfolio: async (userId: string): Promise<PortfolioItem[]> => {
      await delay(500);
      const stored = localStorage.getItem(`${STORAGE_KEYS.PORTFOLIO}_${userId}`);
      return stored ? JSON.parse(stored) : [];
    },

    // Updated to accept simulatedDate
    invest: async (userId: string, productId: string, amount: number, purchaseDateIso: string): Promise<PortfolioItem> => {
      await delay(1000);
      
      const session = api.auth.getSession();
      if (!session || session.id !== userId) throw new Error('Session invalid');
      
      if (session.walletBalance < amount) {
        throw new Error('Insufficient wallet balance');
      }

      const product = INVESTMENT_PRODUCTS.find(p => p.id === productId);
      if (!product) throw new Error('Product not found');

      // Deduct funds
      const updatedUser = { ...session, walletBalance: session.walletBalance - amount };
      api.users.saveUser(updatedUser);

      const newItem: PortfolioItem = {
        id: 'inv_' + Date.now(),
        productId,
        productName: product.name,
        partner: product.partner,
        investedAmount: amount,
        currentValue: amount, 
        purchaseDate: purchaseDateIso, // Use the simulated date
        status: 'Active'
      };

      const currentPortfolio = await api.investments.getPortfolio(userId);
      const updatedPortfolio = [newItem, ...currentPortfolio];
      localStorage.setItem(`${STORAGE_KEYS.PORTFOLIO}_${userId}`, JSON.stringify(updatedPortfolio));
      
      // Add notification
      await api.notifications.add(userId, {
        title: 'Investment Successful',
        message: `You invested ৳${amount.toLocaleString()} in ${product.name}.`,
        type: 'success'
      });

      return newItem;
    },

    withdraw: async (userId: string, investmentId: string, type: 'profit' | 'full', amountToWallet: number): Promise<User> => {
      await delay(1000);
      const session = api.auth.getSession();
      if (!session) throw new Error('No session');

      const portfolio = await api.investments.getPortfolio(userId);
      const itemIndex = portfolio.findIndex(i => i.id === investmentId);
      
      if (itemIndex === -1) throw new Error('Investment not found');

      // Update User Balance
      const updatedUser = { ...session, walletBalance: session.walletBalance + amountToWallet };
      api.users.saveUser(updatedUser);

      if (type === 'full') {
        // Remove from portfolio (Liquidate)
        const updatedPortfolio = portfolio.filter(i => i.id !== investmentId);
        localStorage.setItem(`${STORAGE_KEYS.PORTFOLIO}_${userId}`, JSON.stringify(updatedPortfolio));
        
        await api.notifications.add(userId, {
            title: 'Investment Liquidated',
            message: `You withdrew ৳${amountToWallet.toLocaleString()} (Principal + Profit) from your portfolio.`,
            type: 'info'
        });
      } else {
        await api.notifications.add(userId, {
            title: 'Profit Withdrawn',
            message: `You withdrew ৳${amountToWallet.toLocaleString()} in profit.`,
            type: 'success'
        });
      }

      return updatedUser;
    }
  },

  goals: {
    getGoals: async (userId: string): Promise<Goal[]> => {
      await delay(300);
      const stored = localStorage.getItem(`${STORAGE_KEYS.GOALS}_${userId}`);
      if (stored) return JSON.parse(stored);
      
      const defaultGoals = [
        { id: '1', text: 'Emergency Fund', targetAmount: 100000, deadline: '2026-12-31', completed: false },
      ];
      localStorage.setItem(`${STORAGE_KEYS.GOALS}_${userId}`, JSON.stringify(defaultGoals));
      return defaultGoals;
    },

    updateGoals: async (userId: string, goals: Goal[]): Promise<void> => {
      await delay(300);
      localStorage.setItem(`${STORAGE_KEYS.GOALS}_${userId}`, JSON.stringify(goals));
    }
  },

  notifications: {
    getAll: async (userId: string): Promise<Notification[]> => {
      await delay(300);
      const stored = localStorage.getItem(`${STORAGE_KEYS.NOTIFICATIONS}_${userId}`);
      if (stored) return JSON.parse(stored);
      
      const defaultNotifs: Notification[] = [{
        id: 'welcome',
        title: 'Welcome to Decken',
        message: 'Your account has been created successfully. Start investing today!',
        date: new Date().toISOString(),
        read: false,
        type: 'info'
      }];
      return defaultNotifs;
    },
    
    add: async (userId: string, notif: Omit<Notification, 'id' | 'date' | 'read'>) => {
       const current = await api.notifications.getAll(userId);
       const newNotif: Notification = {
         ...notif,
         id: 'n_' + Date.now(),
         date: new Date().toISOString(),
         read: false
       };
       localStorage.setItem(`${STORAGE_KEYS.NOTIFICATIONS}_${userId}`, JSON.stringify([newNotif, ...current]));
    },

    markRead: async (userId: string) => {
      const current = await api.notifications.getAll(userId);
      const updated = current.map(n => ({ ...n, read: true }));
      localStorage.setItem(`${STORAGE_KEYS.NOTIFICATIONS}_${userId}`, JSON.stringify(updated));
    }
  }
};