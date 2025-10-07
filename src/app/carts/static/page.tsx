import CartListClient from '@/components/CartListClient';
import { Cart } from '@/components/types';

export const revalidate = 60;

async function fetchCarts(): Promise<Cart[]> {
  try {
    const res = await fetch('https://dummyjson.com/carts', { 
      next: { revalidate: 60 },
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch carts: ${res.status} ${res.statusText}`);
    }
    
    const data = await res.json();
    return data.carts || [];
  } catch (error) {
    console.error('Error fetching carts:', error);
    throw error;
  }
}

export default async function StaticPage() {
  try {
    const carts = await fetchCarts();
    return <CartListClient carts={carts} mode="Static" />;
  } catch (error) {
    return (
      <div className="text-center p-8">
        <p className="text-red-500">
          Error loading carts: {error instanceof Error ? error.message : 'Unknown error'}
        </p>
        <p className="text-gray-500 mt-2">
          This page will retry automatically when revalidated.
        </p>
      </div>
    );
  }
}
