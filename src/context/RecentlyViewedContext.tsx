import React, { createContext, useContext, useState, useEffect } from 'react';

interface Product {
  id: number;
  title: string;
  image: string;
  price: string;
  category: string;
  desc: string;
}

interface RecentlyViewedContextType {
  history: Product[];
  addToHistory: (product: Product) => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<Product[]>([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('luxe_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('luxe_history', JSON.stringify(history));
  }, [history]);

  const addToHistory = (product: Product) => {
    setHistory((prev) => {
      // Remove if already exists to move to top
      const filtered = prev.filter((p) => p.id !== product.id);
      // Limit to 5 items
      return [product, ...filtered].slice(0, 5);
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ history, addToHistory }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);
  if (context === undefined) {
    throw new Error('useRecentlyViewed must be used within a RecentlyViewedProvider');
  }
  return context;
}
