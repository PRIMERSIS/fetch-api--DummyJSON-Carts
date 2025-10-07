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
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-foreground">Carts - {mode}</h1>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-muted">Rendering Mode:</span>
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-md text-sm font-medium">
            {mode === 'Static' ? 'ISR (60s)' : mode === 'Dynamic' ? 'no-store' : 'useEffect'}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cart id or product title..."
            className="w-full"
          />
        </div>

        <div className="flex gap-2">
          <select
            className="bg-card border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-foreground min-w-[140px]"
            value={sortField}
            onChange={(e) =>
              setSortField(e.target.value as 'total' | 'discountedTotal' | 'totalProducts')
            }
          >
            <option value="total">Sort by Total</option>
            <option value="discountedTotal">Sort by Discounted</option>
            <option value="totalProducts">Sort by Products</option>
          </select>

          <Button 
            onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
            className="px-4 py-2 min-w-[60px]"
          >
            {sortDir === 'asc' ? '↑ ASC' : '↓ DESC'}
          </Button>
        </div>
      </div>

      {paginated.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-muted mb-2">Không tìm thấy kết quả</h3>
          <p className="text-secondary">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
        </div>
      )}

      <div className="space-y-6">
        {paginated.map((cart) => (
          <Card key={cart.id} className="overflow-hidden">
            <div className="bg-white dark:bg-slate-800 p-4 border-b border-gray-200 dark:border-slate-600">
              <div className="flex items-center flex-wrap gap-2 text-sm">
                 <span className="font-semibold text-black dark:text-white">Cart #{cart.id}</span>

                <span className="bg-yellow-100 dark:bg-yellow-900/30 text-black dark:text-yellow-100 border border-yellow-300 dark:border-yellow-700 px-2 py-0.5 rounded text-sm">
                  total: <span className="font-semibold">{cart.total.toLocaleString()}</span>
                </span>

                <span className="bg-yellow-100 dark:bg-yellow-900/30 text-black dark:text-yellow-100 border border-yellow-300 dark:border-yellow-700 px-2 py-0.5 rounded text-sm">
                  discountedTotal: <span className="font-semibold">{cart.discountedTotal.toLocaleString()}</span>
                </span>

                 <span className="text-black dark:text-white">
                   totalProducts: <span className="font-semibold">{cart.totalProducts}</span>
                 </span>

                 <span className="text-black dark:text-white">
                   totalQuantity: <span className="font-semibold">{cart.totalQuantity}</span>
                 </span>

                 <span className="text-black dark:text-white">
                   userId: <span className="font-semibold">{cart.userId}</span>
                 </span>

                <span className="ml-auto bg-yellow-100 dark:bg-yellow-900/30 text-red-600 dark:text-red-400 border border-yellow-300 dark:border-yellow-700 px-2 py-0.5 rounded font-semibold text-sm">
                  savings: {(cart.total - cart.discountedTotal).toFixed(2)} ({(((cart.total - cart.discountedTotal) / cart.total) * 100).toFixed(1)}%)
                </span>
              </div>
            </div>

            <div className="p-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-800">
                      <th className="px-3 py-3 text-left font-semibold text-slate-700 dark:text-slate-300">ID</th>
                      <th className="px-3 py-3 text-left font-semibold text-slate-700 dark:text-slate-300">Product</th>
                      <th className="px-3 py-3 text-right font-semibold text-slate-700 dark:text-slate-300">Price</th>
                      <th className="px-3 py-3 text-center font-semibold text-slate-700 dark:text-slate-300">Qty</th>
                      <th className="px-3 py-3 text-center font-semibold text-slate-700 dark:text-slate-300">Discount</th>
                      <th className="px-3 py-3 text-right font-semibold text-slate-700 dark:text-slate-300">Total</th>
                      <th className="px-3 py-3 text-right font-semibold text-slate-700 dark:text-slate-300">Final</th>
                      <th className="px-3 py-3 text-center font-semibold text-slate-700 dark:text-slate-300">Image</th>
                    </tr>
                  </thead>
                  <tbody>
                     {cart.products.map((p, index) => (
                       <tr key={p.id} className={`border-b border-black-100 dark:border-black-1000 ${index === cart.products.length - 1 ? 'border-b-0' : ''}`}>
                         <td className="px-3 py-4 text-black-600 dark:text-gray-800 font-mono text-xs">{p.id}</td>
                         <td className="px-3 py-4">
                           <div className="font-medium text-black dark:text-black-300">{p.title}</div>
                         </td>
                         <td className="px-3 py-4 text-right">
                           <span className="font-semibold text-black dark:text-black-300">${p.price.toLocaleString()}</span>
                         </td>
                        <td className="px-3 py-4 text-center">
                          <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100 border border-blue-200 dark:border-blue-800 rounded-full text-sm font-semibold">
                            {p.quantity}
                          </span>
                        </td>
                        <td className="px-3 py-4 text-center">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-900/50 text-orange-900 dark:text-orange-100 border border-orange-200 dark:border-orange-800">
                            {p.discountPercentage}%
                          </span>
                        </td>
                         <td className="px-3 py-4 text-right">
                           <span className="font-semibold text-black dark:text-black">${p.total.toLocaleString()}</span>
                         </td>
                         <td className="px-3 py-4 text-right">
                           <span className="font-bold text-green-600 dark:text-green-400">${p.discountedTotal.toLocaleString()}</span>
                         </td>
                        <td className="px-3 py-4 text-center">
                          <div className="w-12 h-12 mx-auto">
                            <img
                              src={p.thumbnail}
                              className="w-full h-full object-cover rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm"
                              alt={p.title}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-slate-600 p-4 bg-gray-50 dark:bg-slate-800">
              <Button 
                onClick={() => setShowJson(showJson === cart.id ? null : cart.id)}
                className="w-full sm:w-auto"
              >
                {showJson === cart.id ? '🔼 Hide JSON' : '🔽 Show Raw JSON'}
              </Button>

              {showJson === cart.id && (
                <div className="mt-4 p-4 bg-slate-900 dark:bg-slate-950 rounded-lg border border-slate-700">
                  <pre className="text-xs text-green-300 dark:text-green-400 font-mono overflow-x-auto">
                    {JSON.stringify(cart, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
      <div className="flex justify-center items-center gap-2 mt-8">
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.ceil(filtered.length / perPage) }).map((_, i) => (
            <Button
              key={i}
              onClick={() => setPage(i + 1)}
               className={`px-3 py-2 min-w-[40px] ${
                 page === i + 1 
                   ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-lg' 
                   : 'bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-black dark:text-white'
               }`}
            >
              {i + 1}
            </Button>
          ))}
        </div>
         <div className="ml-4 text-sm text-black dark:text-white">
           Showing {((page - 1) * perPage) + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length} carts
         </div>
      </div>
    </div>
  );
}
