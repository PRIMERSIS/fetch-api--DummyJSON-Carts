'use client';

import { useEffect, useState, useCallback } from 'react';
import CartListClient from '@/components/CartListClient';
import { Cart } from '@/components/types';
import Skeleton from '@/components/Skeleton';

export default function ClientPage() {
  const [carts, setCarts] = useState<Cart[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCarts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://dummyjson.com/carts', {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setCarts(data.carts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch carts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCarts();
  }, [fetchCarts]);

  if (loading) return <Skeleton />;
  if (error) return (
    <div className="text-center p-8">
      <p className="text-red-500 mb-4">Error: {error}</p>
      <button 
        onClick={fetchCarts}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Retry
      </button>
    </div>
  );

  return <CartListClient carts={carts} mode="Client" />;
}
