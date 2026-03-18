import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../utils/ProductsContext';
import { StockBadge } from '../../components/StockBadge';

/**
 * Product list table with search bar and stock status badges
 */
export function Products() {
  const { products } = useProducts();
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [products, search]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Products</h1>
      <p className="text-slate-500 mb-8">Manage your inventory</p>

      {/* Search bar */}
      <div className="mb-6">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products by name or category..."
          className="w-full max-w-md px-4 py-3 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
        {filteredProducts.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-slate-100 flex items-center justify-center text-5xl">
              📦
            </div>
            <p className="text-lg font-semibold text-slate-900 mb-2">
              {products.length === 0 ? 'No products yet' : 'No matching products'}
            </p>
            <p className="text-slate-500 mb-6 max-w-sm mx-auto">
              {products.length === 0
                ? 'Add your first product to get started'
                : 'Try a different search term'}
            </p>
            {products.length === 0 && (
              <Link
                to="/admin/add-product"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow"
              >
                Add Product
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Product</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Category</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Cost</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Price</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Qty</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-900">{product.name || '—'}</td>
                    <td className="px-6 py-4 text-slate-600">{product.category || '—'}</td>
                    <td className="px-6 py-4 text-right text-slate-600">
                      ${(product.costPrice ?? 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-right text-slate-600 font-medium">
                      ${(product.sellingPrice ?? 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-right text-slate-600">{product.quantity ?? 0}</td>
                    <td className="px-6 py-4">
                      <StockBadge quantity={product.quantity ?? 0} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
