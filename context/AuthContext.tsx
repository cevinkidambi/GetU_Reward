"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  isPosUser: boolean;
  balance: number;
  history: any[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  connectPos: () => void;
  // New API Methods
  processTransfer: (partner: string, amount: number) => Promise<boolean>;
  processOrder: (product: any, useMiles: number) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  // Load User from LocalStorage (Mock Persistence)
  useEffect(() => {
    const stored = localStorage.getItem('getmiles_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const saveUser = (u: User) => {
    setUser(u);
    localStorage.setItem('getmiles_user', JSON.stringify(u));
  };

  const login = (email: string) => {
    const newUser = {
      id: "USER_001",
      name: "Budi Santoso",
      email,
      isPosUser: false,
      balance: 15000, // Start with enough to test transfer
      history: []
    };
    saveUser(newUser);
    router.push('/dashboard');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('getmiles_user');
    router.push('/');
  };

  const connectPos = () => {
    if (user) saveUser({ ...user, isPosUser: true, balance: user.balance + 5000 });
  };

  // --- REAL API CALLS ---

  const processTransfer = async (partner: string, amount: number) => {
    if (!user) return false;
    
    // Call our new API
    const res = await fetch('/api/transfer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ partner, amount_get_miles: amount, user_id: user.id })
    });

    const data = await res.json();

    if (data.success) {
      // Update local state to reflect server change
      const newHistory = [{
        id: Date.now(),
        item: `Transfer to ${data.partner}`,
        status: "Completed",
        date: new Date().toLocaleDateString(),
        miles: -data.deducted, // Negative because we spent them
        desc: `Received ${data.received} Miles`
      }, ...user.history];

      saveUser({ ...user, balance: user.balance - data.deducted, history: newHistory });
      return true;
    }
    return false;
  };

  const processOrder = async (product: any, milesToBurn: number) => {
    if (!user) return false;

    const res = await fetch('/api/transaction', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        product, 
        miles_to_burn: milesToBurn, 
        payment_method: "CREDIT_CARD",
        user_id: user.id 
      })
    });

    const data = await res.json();

    if (data.success) {
      const newHistory = [{
        id: data.transaction_id,
        item: product.name,
        status: "Paid",
        date: new Date().toLocaleDateString(),
        miles: data.miles_earned, // Positive (Earned)
        desc: `Paid Rp ${data.amount_charged.toLocaleString()}`
      }, ...user.history];

      // If we burned miles, we deduct them, then add earned miles
      const newBalance = user.balance - milesToBurn + data.miles_earned;
      
      saveUser({ ...user, balance: newBalance, history: newHistory });
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, connectPos, processTransfer, processOrder }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth error');
  return context;
}