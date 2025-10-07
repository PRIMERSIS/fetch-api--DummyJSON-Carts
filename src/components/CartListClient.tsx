'use client';

import { useState, useMemo } from 'react';
import { Cart } from './types';
import { Card, Button, Input } from './ui';

interface Props {
  carts: Cart[];
  mode: string;
}

export default function CartListClient({ carts, mode }: Props) {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'total' | 'discountedTotal' | 'totalProducts'>('total');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [showJson, setShowJson] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return carts
      .filter(
        (cart) =>
          cart.id.toString().includes(search) ||
          cart.products.some((p) => p.title.toLowerCase().includes(search.toLowerCase()))
      )
      .sort((a, b) => {
        const diff = a[sortField] - b[sortField];
        return sortDir === 'asc' ? diff : -diff;
      });
  }, [carts, search, sortField, sortDir]);

  const perPage = 5;
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Carts - {mode}</h1>
      <p className="mb-4 text-gray-600">
        Rendering Mode:{' '}
        {mode === 'Static' ? 'ISR (60s)' : mode === 'Dynamic' ? 'no-store' : 'useEffect'}
      </p>

      <div className="flex gap-2 mb-4">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search cart id or product title..."
        />

        <select
          className="border rounded px-2 py-1"
          value={sortField}
          onChange={(e) =>
            setSortField(e.target.value as 'total' | 'discountedTotal' | 'totalProducts')
          }
        >
          <option value="total">total</option>
          <option value="discountedTotal">discountedTotal</option>
          <option value="totalProducts">totalProducts</option>
        </select>

        <Button onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}>
          {sortDir.toUpperCase()}
        </Button>
      </div>

      {paginated.length === 0 && <p>Không tìm thấy kết quả.</p>}

      {paginated.map((cart) => (
        <Card key={cart.id}>

          <div className="flex items-center flex-wrap gap-2 text-sm">
            <span className="font-semibold">Cart #{cart.id}</span>

            <span className="bg-yellow-100 border border-yellow-300 px-2 py-0.5 rounded">
              total: <span className="font-semibold">{cart.total.toLocaleString()}</span>
            </span>

            <span className="bg-yellow-100 border border-yellow-300 px-2 py-0.5 rounded">
              discountedTotal:{' '}
              <span className="font-semibold">{cart.discountedTotal.toLocaleString()}</span>
            </span>

            <span className="text-gray-700">
              totalProducts: <span className="font-semibold">{cart.totalProducts}</span>
            </span>

            <span className="text-gray-700">
              totalQuantity: <span className="font-semibold">{cart.totalQuantity}</span>
            </span>

            <span className="text-gray-700">
              userId: <span className="font-semibold">{cart.userId}</span>
            </span>

            <span className="ml-auto bg-yellow-100 border border-yellow-300 px-2 py-0.5 rounded font-semibold text-red-600">
              savings:{' '}
              {(cart.total - cart.discountedTotal).toFixed(2)} (
              {(((cart.total - cart.discountedTotal) / cart.total) * 100).toFixed(1)}%)
            </span>
          </div>

          <table className="w-full border mt-3 text-sm overflow-x-auto">
            <thead>
              <tr className="bg-gray-100">
                <th>ID</th>
                <th>Title</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Disc%</th>
                <th>Total</th>
                <th>Discounted</th>
                <th>Image</th>
              </tr>
            </thead>
            <tbody>
              {cart.products.map((p) => (
                <tr key={p.id} className="border-t text-center">
                  <td>{p.id}</td>
                  <td>{p.title}</td>
                  <td>{p.price.toLocaleString()}</td>
                  <td>{p.quantity}</td>
                  <td>{p.discountPercentage}%</td>
                  <td>{p.total.toLocaleString()}</td>
                  <td>{p.discountedTotal.toLocaleString()}</td>
                  <td>
                    <img
                      src={p.thumbnail}
                      className="w-12 h-12 object-cover mx-auto rounded"
                      alt={p.title}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-3">
            <Button onClick={() => setShowJson(showJson === cart.id ? null : cart.id)}>
              {showJson === cart.id ? 'Hide JSON' : 'Show Raw JSON'}
            </Button>

            {showJson === cart.id && (
              <pre className="bg-gray-100 p-2 mt-2 text-xs overflow-x-auto rounded border border-gray-300">
                {JSON.stringify(cart, null, 2)}
              </pre>
            )}
          </div>
        </Card>

      ))}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: Math.ceil(filtered.length / perPage) }).map((_, i) => (
          <Button
            key={i}
            onClick={() => setPage(i + 1)}
            className={page === i + 1 ? 'bg-blue-700' : ''}
          >
            {i + 1}
          </Button>
        ))}
      </div>
    </div>
  );
}
