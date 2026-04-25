import { supabase } from './supabase';
import { User, UserProfile, PortfolioItem, InvestmentProduct, Goal, Notification } from '../types';
import { INVESTMENT_PRODUCTS } from '../constants';

// Helper for LocalStorage (Waitlist Mode)
const localStore = {
  get: (key: string) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn("Local storage parse error", e);
      return null;
    }
  },
  set: (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn("Local storage set error", e);
    }
  }
};

export const api = {
  auth: {
    getSession: async (): Promise<User | null> => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return null;

      // 1. Check Waitlist Status from Metadata (Secure & Fast)
      const isWaitlisted = session.user.user_metadata?.isWaitlisted || false;

      // 2. Fetch extended profile data (Account Info only)
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('first_name, last_name, wallet_balance, onboarding_complete, profile_data')
        .eq('id', session.user.id)
        .single();

      if (error || !profile) {
        // Fallback if profile fetch fails but session exists (rare)
        return {
          id: session.user.id,
          email: session.user.email!,
          name: 'User',
          firstName: '',
          lastName: '',
          walletBalance: 0,
          onboardingComplete: false,
          isWaitlisted
        };
      }

      return {
        id: session.user.id,
        email: session.user.email!,
        name: `${profile.first_name} ${profile.last_name}`,
        firstName: profile.first_name,
        lastName: profile.last_name,
        walletBalance: profile.wallet_balance,
        onboardingComplete: profile.onboarding_complete,
        profile: profile.profile_data,
        isWaitlisted
      };
    },

    register: async (data: any): Promise<User> => {
      // 1. Check User Count to determine Waitlist Status
      const { count } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });
      
      const totalUsers = count || 0;
      // If 30 or more users exist, the new one is the 31st+ (Waitlisted)
      const isWaitlisted = totalUsers >= 30;

      // 2. Sign Up with Metadata
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            firstName: data.firstName,
            lastName: data.lastName,
            isWaitlisted: isWaitlisted // Persist flag in Auth Metadata
          }
        }
      });

      if (authError) throw new Error(authError.message);
      if (!authData.user) throw new Error('Registration failed');

      // 3. Create Profile (Account Info MUST be stored for everyone)
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: authData.user.id,
          first_name: data.firstName,
          last_name: data.lastName,
          wallet_balance: 30000, // Starting balance
          onboarding_complete: false
          // Note: isWaitlisted is in metadata, not profile columns, to match schema safety
        });

      if (profileError) {
        // Cleanup auth if profile fails to ensure consistency
        await supabase.auth.signOut();
        throw new Error(profileError.message);
      }

      // 4. Initialize Local Storage for Waitlisted Users
      if (isWaitlisted) {
        localStore.set(`portfolio_${authData.user.id}`, []);
        localStore.set(`goals_${authData.user.id}`, []);
        localStore.set(`notifs_${authData.user.id}`, [{
          id: 'waitlist_welcome',
          title: 'You are on the Waitlist!',
          message: 'Your data is being stored locally in Demo Mode. Enjoy the full experience!',
          date: new Date().toISOString(),
          read: false,
          type: 'info'
        }]);
      }

      return {
        id: authData.user.id,
        email: authData.user.email!,
        name: `${data.firstName} ${data.lastName}`,
        firstName: data.firstName,
        lastName: data.lastName,
        walletBalance: 30000,
        onboardingComplete: false,
        isWaitlisted
      };
    },

    login: async (email: string, password: string): Promise<User> => {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw new Error(authError.message);
      if (!authData.user) throw new Error('Login failed');

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError) throw new Error('Profile not found');

      // Retrieve flag from metadata
      const isWaitlisted = authData.user.user_metadata?.isWaitlisted || false;

      return {
        id: authData.user.id,
        email: authData.user.email!,
        name: `${profile.first_name} ${profile.last_name}`,
        firstName: profile.first_name,
        lastName: profile.last_name,
        walletBalance: profile.wallet_balance,
        onboardingComplete: profile.onboarding_complete,
        profile: profile.profile_data,
        isWaitlisted
      };
    },

    signOut: async () => {
      await supabase.auth.signOut();
    },

    updateProfile: async (userProfile: UserProfile): Promise<User> => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('No session');

      const { error } = await supabase
        .from('profiles')
        .update({
          profile_data: userProfile, // We can store profile JSON here
          onboarding_complete: true
        })
        .eq('id', session.user.id);

      if (error) throw new Error(error.message);

      const updated = await api.auth.getSession();
      return updated!;
    }
  },

  users: {
    addFunds: async (userId: string, amount: number): Promise<void> => {
      // Wallet balance is Critical Account Info -> Always Supabase
      const { data: profile } = await supabase
        .from('profiles')
        .select('wallet_balance')
        .eq('id', userId)
        .single();

      if (!profile) throw new Error('User not found');

      const newBalance = Number(profile.wallet_balance) + amount;

      await supabase
        .from('profiles')
        .update({ wallet_balance: newBalance })
        .eq('id', userId);
      
      // Notifications: Use hybrid logic
      await api.notifications.add(userId, {
        title: 'Deposit Successful',
        message: `SSLCommerz: Received ৳${amount.toLocaleString()} via Gateway.`,
        type: 'success'
      });
    }
  },

  investments: {
    getAll: async (): Promise<InvestmentProduct[]> => {
      return INVESTMENT_PRODUCTS;
    },

    getPortfolio: async (userId: string): Promise<PortfolioItem[]> => {
      const user = await api.auth.getSession();
      
      // HYBRID: If waitlisted, read from LocalStorage
      if (user?.isWaitlisted) {
        return localStore.get(`portfolio_${userId}`) || [];
      }

      // PREMIUM: Read from Supabase
      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .eq('user_id', userId)
        .order('purchase_date', { ascending: false });
        
      if (error) return [];

      return data.map((item: any) => ({
        id: item.id,
        productId: item.product_id,
        productName: item.product_name,
        partner: item.partner,
        investedAmount: item.invested_amount,
        currentValue: item.current_value,
        purchaseDate: item.purchase_date,
        status: item.status
      }));
    },

    invest: async (userId: string, productId: string, amount: number, purchaseDateIso: string): Promise<void> => {
      const user = await api.auth.getSession();
      if (!user) throw new Error('Session invalid');
      
      if (user.walletBalance < amount) {
        throw new Error('Insufficient wallet balance');
      }

      const product = INVESTMENT_PRODUCTS.find(p => p.id === productId);
      if (!product) throw new Error('Product not found');

      // 1. Deduct Balance (Always Supabase - Critical Account Info)
      const newBalance = user.walletBalance - amount;
      await supabase.from('profiles').update({ wallet_balance: newBalance }).eq('id', userId);

      // 2. Add Investment Record (Hybrid Storage)
      if (user.isWaitlisted) {
        // LOCAL STORAGE
        const currentPortfolio = localStore.get(`portfolio_${userId}`) || [];
        const newItem = {
          id: 'loc_inv_' + Date.now(),
          productId,
          productName: product.name,
          partner: product.partner,
          investedAmount: amount,
          currentValue: amount,
          purchaseDate: purchaseDateIso,
          status: 'Active'
        };
        localStore.set(`portfolio_${userId}`, [newItem, ...currentPortfolio]);
      } else {
        // SUPABASE
        await supabase.from('investments').insert({
          user_id: userId,
          product_id: productId,
          product_name: product.name,
          partner: product.partner,
          invested_amount: amount,
          current_value: amount,
          purchase_date: purchaseDateIso,
          status: 'Active'
        });
      }

      // 3. Notification (Hybrid)
      await api.notifications.add(userId, {
        title: 'Investment Successful',
        message: `You invested ৳${amount.toLocaleString()} in ${product.name}.`,
        type: 'success'
      });
    },

    withdraw: async (userId: string, investmentId: string, type: 'profit' | 'full', amountToWallet: number): Promise<void> => {
       const user = await api.auth.getSession();
       if (!user) return;
       
       // 1. Add funds (Always Supabase)
       await supabase.from('profiles').update({ 
         wallet_balance: user.walletBalance + amountToWallet 
       }).eq('id', userId);

       // 2. Handle Investment Record (Hybrid)
       if (user.isWaitlisted) {
         if (type === 'full') {
            const current = localStore.get(`portfolio_${userId}`) || [];
            const updated = current.filter((i: any) => i.id !== investmentId);
            localStore.set(`portfolio_${userId}`, updated);
         }
         // Profit withdraw doesn't change the portfolio item in this MVP logic
       } else {
         if (type === 'full') {
           await supabase.from('investments').delete().eq('id', investmentId);
         }
       }
       
       const message = type === 'full' 
         ? `You withdrew ৳${amountToWallet.toLocaleString()} (Principal + Profit).`
         : `You withdrew ৳${amountToWallet.toLocaleString()} in profit.`;

       await api.notifications.add(userId, {
          title: type === 'full' ? 'Investment Liquidated' : 'Profit Withdrawn',
          message: message,
          type: type === 'full' ? 'info' : 'success'
       });
    }
  },

  goals: {
    getGoals: async (userId: string): Promise<Goal[]> => {
      const user = await api.auth.getSession();

      if (user?.isWaitlisted) {
        return localStore.get(`goals_${userId}`) || [];
      }

      const { data } = await supabase
        .from('goals')
        .select('*')
        .eq('user_id', userId);
        
      return data?.map((g: any) => ({
         id: g.id,
         text: g.text,
         targetAmount: g.target_amount,
         deadline: g.deadline,
         completed: g.completed
      })) || [];
    },

    updateGoals: async (userId: string, goals: Goal[]): Promise<void> => {
      const user = await api.auth.getSession();

      if (user?.isWaitlisted) {
        localStore.set(`goals_${userId}`, goals);
        return;
      }

      // Upsert logic for Supabase (Simplistic Sync)
      // 1. Delete all existing goals for simplicity in this MVP to handle updates/deletes cleanly
      await supabase.from('goals').delete().eq('user_id', userId);
      
      // 2. Insert all current goals
      if (goals.length > 0) {
        const dbGoals = goals.map(g => ({
           user_id: userId,
           text: g.text,
           target_amount: g.targetAmount,
           deadline: g.deadline,
           completed: g.completed
        }));
        await supabase.from('goals').insert(dbGoals);
      }
    }
  },

  notifications: {
    getAll: async (userId: string): Promise<Notification[]> => {
      const user = await api.auth.getSession();
      
      if (user?.isWaitlisted) {
        return localStore.get(`notifs_${userId}`) || [];
      }

      const { data } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false });
        
      return data || [];
    },
    
    add: async (userId: string, notif: Omit<Notification, 'id' | 'date' | 'read'>) => {
       const user = await api.auth.getSession();

       if (user?.isWaitlisted) {
         const current = localStore.get(`notifs_${userId}`) || [];
         const newNotif = {
            ...notif,
            id: 'loc_not_' + Date.now(),
            date: new Date().toISOString(),
            read: false
         };
         // Limit local notifs to last 20 to prevent localStorage overflow
         const updated = [newNotif, ...current].slice(0, 20);
         localStore.set(`notifs_${userId}`, updated);
         return;
       }

       await supabase.from('notifications').insert({
         user_id: userId,
         title: notif.title,
         message: notif.message,
         type: notif.type,
         read: false,
         date: new Date().toISOString()
       });
    },

    markRead: async (userId: string) => {
      const user = await api.auth.getSession();

      if (user?.isWaitlisted) {
        const current = localStore.get(`notifs_${userId}`) || [];
        const updated = current.map((n: any) => ({ ...n, read: true }));
        localStore.set(`notifs_${userId}`, updated);
        return;
      }

      await supabase
        .from('notifications')
        .update({ read: true })
        .eq('user_id', userId);
    }
  }
};