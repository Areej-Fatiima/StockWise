import { useState, useRef, useMemo } from 'react';
import { useProducts } from '../../utils/ProductsContext';
import { showToast } from '../../utils/toast';

const TAX_RATE = 0.05;

/**
 * Generate random invoice number
 */
function generateInvoiceNumber() {
  return `INV-${Date.now().toString(36).toUpperCase().slice(-6)}${Math.floor(Math.random() * 100).toString().padStart(2, '0')}`;
}

/**
 * Format date for display
 */
function formatDate(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Billing page - Create invoices, add products to bill, generate invoice
 */
export function Billing() {
  const { products, reduceStock } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [invoiceNumber] = useState(() => generateInvoiceNumber());
  const [invoiceDate] = useState(() => formatDate());
  const printRef = useRef(null);

  const selectedProductData = useMemo(
    () => products.find((p) => p.id === selectedProduct),
    [products, selectedProduct]
  );

  const availableProducts = useMemo(
    () => products.filter((p) => (p.quantity ?? 0) > 0),
    [products]
  );

  const subtotal = useMemo(
    () => invoiceItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [invoiceItems]
  );

  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);

  const grandTotal = useMemo(() => subtotal + tax, [subtotal, tax]);

  const handleAddToBill = (e) => {
    e.preventDefault();
    if (!selectedProduct || !selectedProductData) {
      showToast('Please select a product', 'error');
      return;
    }

    const qty = parseInt(quantity, 10) || 1;
    const stock = selectedProductData.quantity ?? 0;

    // Check current stock minus already added in this invoice
    const alreadyInBill = invoiceItems
      .filter((i) => i.productId === selectedProduct)
      .reduce((sum, i) => sum + i.quantity, 0);
    const available = stock - alreadyInBill;

    if (qty <= 0) {
      showToast('Quantity must be greater than 0', 'error');
      return;
    }

    if (qty > available) {
      showToast(`Insufficient stock. Available: ${available}`, 'error');
      return;
    }

    const price = selectedProductData.sellingPrice ?? 0;
    const lineTotal = price * qty;

    setInvoiceItems((prev) => {
      const existing = prev.find((i) => i.productId === selectedProduct);
      if (existing) {
        return prev.map((i) =>
          i.productId === selectedProduct
            ? {
                ...i,
                quantity: i.quantity + qty,
                lineTotal: (selectedProductData.sellingPrice ?? 0) * (i.quantity + qty),
              }
            : i
        );
      }
      return [
        ...prev,
        {
          id: crypto.randomUUID(),
          productId: selectedProduct,
          name: selectedProductData.name,
          price,
          quantity: qty,
          lineTotal,
        },
      ];
    });

    setQuantity(1);
    showToast('Added to invoice', 'success');

    // Low stock warning (delayed so success toast shows first)
    if (stock - qty - alreadyInBill < 5) {
      setTimeout(() => showToast('Low stock warning: Product running low', 'error'), 1500);
    }
  };

  const handleRemoveItem = (itemId) => {
    setInvoiceItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleGenerateInvoice = () => {
    if (invoiceItems.length === 0) {
      showToast('Add items to invoice first', 'error');
      return;
    }

    // Reduce stock for each item
    invoiceItems.forEach((item) => {
      reduceStock(item.productId, item.quantity);
    });

    showToast('Invoice generated successfully!', 'success');
    setInvoiceItems([]);
    setSelectedProduct('');
    setQuantity(1);
  };

  const handlePrint = () => {
    if (invoiceItems.length === 0) {
      showToast('Add items to invoice first', 'error');
      return;
    }
    window.print();
  };

  return (
    <div className="space-y-6 print:space-y-0">
      <div className="print:hidden">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Billing</h1>
        <p className="text-slate-500">Create and manage invoices</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 print:hidden">
        {/* Left: Add to Bill */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Add to Bill</h2>
            <form onSubmit={handleAddToBill} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="product" className="block text-sm font-medium text-slate-700 mb-2">
                  Product
                </label>
                <select
                  id="product"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all ${
                    selectedProduct ? 'border-blue-300 bg-blue-50/30' : 'border-slate-200'
                  }`}
                >
                  <option value="">Select product...</option>
                  {availableProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} - ${(p.sellingPrice ?? 0).toFixed(2)} (Stock: {p.quantity ?? 0})
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-full sm:w-32">
                <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 mb-2">
                  Qty
                </label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={!selectedProduct || availableProducts.length === 0}
                  className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none flex items-center justify-center gap-2"
                >
                  <span>Add to Bill</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </form>
            {selectedProductData && (
              <p className="mt-3 text-sm text-slate-500">
                Price: <span className="font-semibold text-slate-700">${(selectedProductData.sellingPrice ?? 0).toFixed(2)}</span>
                {selectedProductData.quantity < 5 && (
                  <span className="ml-2 text-amber-600 font-medium">⚠ Low stock</span>
                )}
              </p>
            )}
          </div>

          {/* Invoice Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <h3 className="px-6 py-4 text-base font-semibold text-slate-900 border-b border-slate-100">
              Invoice Items
            </h3>
            {invoiceItems.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-slate-100 flex items-center justify-center text-3xl">
                  🧾
                </div>
                <p className="font-medium">No items in invoice</p>
                <p className="text-sm mt-1">Add products from the form above</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                      <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Product</th>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Price</th>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Qty</th>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Total</th>
                      <th className="w-12 px-4 py-4 print:hidden" />
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceItems.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
                      >
                        <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                        <td className="px-6 py-4 text-right text-slate-600">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 text-right text-slate-600">{item.quantity}</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">
                          ${item.lineTotal.toFixed(2)}
                        </td>
                        <td className="px-4 py-4 print:hidden">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            aria-label="Remove item"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right: Invoice Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 sticky top-24 print:static print:shadow-none">
            <div className="mb-6 pb-4 border-b border-slate-200">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Invoice</p>
              <p className="text-lg font-bold text-slate-900 mt-1">{invoiceNumber}</p>
              <p className="text-sm text-slate-500 mt-1">{invoiceDate}</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-medium text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Tax (5%)</span>
                <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
              </div>
              <div className="pt-4 mt-4 border-t-2 border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900">Grand Total</span>
                  <span className="text-xl font-bold text-blue-600">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 print:hidden">
              <button
                onClick={handleGenerateInvoice}
                disabled={invoiceItems.length === 0}
                className="w-full py-3.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate Invoice
              </button>
              <button
                onClick={handlePrint}
                disabled={invoiceItems.length === 0}
                className="w-full py-3 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all duration-200"
              >
                Print Invoice
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Print-only invoice view */}
      <div ref={printRef} className="hidden print:block p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">StockWise Invoice</h1>
          <p className="text-slate-500">{invoiceNumber} · {invoiceDate}</p>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-300">
              <th className="text-left py-3 text-sm font-semibold text-slate-700">Product</th>
              <th className="text-right py-3 text-sm font-semibold text-slate-700">Price</th>
              <th className="text-right py-3 text-sm font-semibold text-slate-700">Qty</th>
              <th className="text-right py-3 text-sm font-semibold text-slate-700">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoiceItems.map((item) => (
              <tr key={item.id} className="border-b border-slate-200">
                <td className="py-3 text-slate-900">{item.name}</td>
                <td className="py-3 text-right text-slate-600">${item.price.toFixed(2)}</td>
                <td className="py-3 text-right text-slate-600">{item.quantity}</td>
                <td className="py-3 text-right font-medium text-slate-900">${item.lineTotal.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-8 pt-6 border-t-2 border-slate-300 text-right space-y-2">
          <p><span className="text-slate-500">Subtotal:</span> <span className="font-medium">${subtotal.toFixed(2)}</span></p>
          <p><span className="text-slate-500">Tax (5%):</span> <span className="font-medium">${tax.toFixed(2)}</span></p>
          <p className="text-lg font-bold text-slate-900">Grand Total: ${grandTotal.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
