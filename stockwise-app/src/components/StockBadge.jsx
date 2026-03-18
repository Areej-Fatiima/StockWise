/**
 * Stock status badge component
 * Green = In Stock, Yellow = Low Stock (<5), Red = Out of Stock (0)
 */
export function StockBadge({ quantity }) {
  const getStatus = () => {
    if (quantity === 0) return { label: 'Out of Stock', className: 'bg-red-100 text-red-700' };
    if (quantity < 5) return { label: 'Low Stock', className: 'bg-amber-100 text-amber-800' };
    return { label: 'In Stock', className: 'bg-emerald-100 text-emerald-700' };
  };

  const { label, className } = getStatus();

  return (
    <span 
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className} transition-colors`}
    >
      {label}
    </span>
  );
}
