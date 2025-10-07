import CartListClient from '@/components/CartListClient';
import { Cart } from '@/components/types';

export const dynamic = 'force-dynamic';

export default async function DynamicPage() {
  const res = await fetch('https://dummyjson.com/carts', { cache: 'no-store' });
  const data = await res.json();
  const carts: Cart[] = data.carts;

  return <CartListClient carts={carts} mode="Dynamic" />;
}
