"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { generateProducts, Product } from '@/lib/data';

interface CartItem extends Product {
  qty: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  ffProgram: string;
  ffNumber: string;
  posConnected: boolean;
  posStoreId?: string;
  transactions: any[];
}

interface StoreContextType {
  user: UserProfile;
  balance: number;
  inventory: Product[];
  cart: CartItem[];
  addToCart: (product: Product, qty: number) => void;
  removeFromCart: (productId: string) => void;
  checkout: (useMiles: boolean) => void;
  connectPos: (brand: string, storeId: string) => { success: boolean, msg: string };
  updateProfile: (data: Partial<UserProfile>) => void;
  transferMiles: (partner: string, amount: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>({
    name: "Kata Dimas Namanya Bebas",
    email: "semogajuara@getu.com",
    phone: "08123456789",
    ffProgram: "GarudaMiles",
    ffNumber: "99887766",
    posConnected: false,
    transactions: []
  });

  const [balance, setBalance] = useState(24500); // Start with some miles
  const [inventory, setInventory] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    setInventory(generateProducts());
  }, []);

  const addToCart = (product: Product, qty: number) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p);
      }
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (pid: string) => {
    setCart(prev => prev.filter(p => p.id !== pid));
  };

  const connectPos = (brand: string, storeId: string) => {
    // STRICT VALIDATION for GetU.POS
    if (brand !== "GetU.POS") {
      return { success: false, msg: "Error: Only GetU.POS hardware is supported." };
    }
    if (!storeId.startsWith("GETU-")) {
      return { success: false, msg: "Invalid Store ID. ID must start with 'GETU-'." };
    }
    
    setUser(prev => ({ ...prev, posConnected: true, posStoreId: storeId }));
    setBalance(prev => prev + 5000); // Welcome bonus
    return { success: true, msg: "Connected! 5,000 Bonus Miles added." };
  };

  const checkout = (useMiles: boolean) => {
    if (cart.length === 0) return;

    if (useMiles) {
      const totalCost = cart.reduce((sum, item) => sum + (item.redeemMiles * item.qty), 0);
      if (balance >= totalCost) {
        setBalance(prev => prev - totalCost);
        setCart([]);
        alert(`Redemption Success! Inventory will be shipped. Used ${totalCost} Miles.`);
      } else {
        alert("Insufficient Miles balance.");
      }
    } else {
      // Cash Transaction
      const totalEarn = cart.reduce((sum, item) => sum + (Math.floor(item.earnRate) * item.qty), 0);
      setBalance(prev => prev + totalEarn);
      setCart([]);
      alert(`Order Placed! You earned ${totalEarn} GET Miles.`);
    }
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const transferMiles = (partner: string, amount: number) => {
    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }
    setBalance(prev => prev - amount);
    alert(`Request received. We will transfer ${amount} GET Miles to your ${partner} account (${user.ffNumber}) within 24 hours.`);
  };

  return (
    <StoreContext.Provider value={{ user, balance, inventory, cart, addToCart, removeFromCart, checkout, connectPos, updateProfile, transferMiles }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore error");
  return context;
};