import { Link } from 'react-router-dom';
import { useProducts } from '../../utils/ProductsContext';

/**
 * Admin dashboard - summary cards, chart placeholder, empty state
 */
export function Dashboard() {
  const { products } = useProducts();

  const totalProducts = products.length;
  const lowStock = products.filter((p) => (p.quantity ?? 0) > 0 && (p.quantity ?? 0) < 5).length;
  const outOfStock = products.filter((p) => (p.quantity ?? 0) === 0).length;

  const stats = [
    { label: 'Total Products', value: totalProducts, icon: '📦', color: 'blue', bg: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-600' },
    { label: 'Low Stock Items', value: lowStock, icon: '⚠️', color: 'amber', bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-600' },
    { label: 'Out of Stock Items', value: outOfStock, icon: '🔴', color: 'red', bg: 'bg-red-50', border: 'border-red-100', text: 'text-red-600' },
  ];

  const isEmpty = products.length === 0;

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Dashboard</h1>
      <p className="text-slate-500 mb-8">Overview of your inventory</p>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl border ${stat.bg} ${stat.border} ${stat.text}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-shadow duration-300 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Inventory Overview</h2>
        <div className="h-48 rounded-xl bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center">
          <div className="text-center text-slate-400">
            <p className="text-4xl mb-2">📊</p>
            <p className="text-sm font-medium">Chart placeholder</p>
            <p className="text-xs mt-1">Add real data later</p>
          </div>
        </div>
      </div>

      {/* Empty state or quick actions */}
      {isEmpty ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 shadow-sm text-center">
          <div className="max-w-sm mx-auto">
            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-slate-100 flex items-center justify-center text-5xl">
              📦
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No products yet</h3>
            <p className="text-slate-500 mb-6">Add your first product to get started and see your dashboard come to life.</p>
            <Link
              to="/admin/add-product"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow"
            >
              Add Product
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick actions</h2>
          <p className="text-slate-500 text-sm">Use the sidebar to add new products or view your product list.</p>
        </div>
      )}
    </div>
  );
}
