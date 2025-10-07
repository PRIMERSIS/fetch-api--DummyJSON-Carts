import CartListClient from '@/components/CartListClient';
import { Cart } from '@/components/types';

export const revalidate = 60;

export default async function StaticPage() {
  const res = await fetch('https://dummyjson.com/carts', { next: { revalidate: 60 } });
  const data = await res.json();
  const carts: Cart[] = data.carts;

  return <CartListClient carts={carts} mode="Static" />;
}
