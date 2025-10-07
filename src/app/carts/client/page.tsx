'use client';

import { useEffect, useState } from 'react';
import CartListClient from '@/components/CartListClient';
import { Cart } from '@/components/types';
import Skeleton from '@/components/Skeleton';

export default function ClientPage() {
  const [carts, setCarts] = useState<Cart[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://dummyjson.com/carts')
      .then((r) => r.json())
      .then((data) => setCarts(data.carts))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton />;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return <CartListClient carts={carts} mode="Client" />;
}
