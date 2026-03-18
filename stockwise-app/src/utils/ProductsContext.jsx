import { createContext, useContext, useState } from 'react';

/**
 * Context for products state - shared across admin pages
 * Frontend state only - no backend
 */
const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    const newProduct = {
      id: crypto.randomUUID(),
      ...product,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const reduceStock = (productId, quantity) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, quantity: Math.max(0, (p.quantity ?? 0) - quantity) }
          : p
      )
    );
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, reduceStock }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider');
  return ctx;
}
