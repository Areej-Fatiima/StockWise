import { useState } from 'react';
import { useProducts } from '../../utils/ProductsContext';
import { showToast } from '../../utils/toast';

/**
 * Add Product form - adds to local state, shows toast, clears form
 */
export function AddProduct() {
  const { addProduct } = useProducts();
  const [form, setForm] = useState({
    name: '',
    category: '',
    costPrice: '',
    sellingPrice: '',
    quantity: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct({
      name: form.name,
      category: form.category,
      costPrice: parseFloat(form.costPrice) || 0,
      sellingPrice: parseFloat(form.sellingPrice) || 0,
      quantity: parseInt(form.quantity, 10) || 0,
    });
    showToast('Product added successfully!', 'success');
    setForm({ name: '', category: '', costPrice: '', sellingPrice: '', quantity: '' });
  };

  const fields = [
    { name: 'name', label: 'Product Name', type: 'text', placeholder: 'e.g. Wireless Mouse' },
    { name: 'category', label: 'Category', type: 'text', placeholder: 'e.g. Electronics' },
    { name: 'costPrice', label: 'Cost Price', type: 'number', placeholder: '0.00', step: '0.01' },
    { name: 'sellingPrice', label: 'Selling Price', type: 'number', placeholder: '0.00', step: '0.01' },
    { name: 'quantity', label: 'Quantity', type: 'number', placeholder: '0', min: '0' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Add Product</h1>
      <p className="text-slate-500 mb-8">Add a new product to your inventory</p>

      <div className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-shadow duration-300 space-y-6"
        >
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="block text-sm font-medium text-slate-700 mb-2">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                step={field.step}
                min={field.min}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
