import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ProductItem } from '../types';
import { ALL_PRODUCTS } from '../constants';

interface ProductContextType {
  products: ProductItem[];
  addProduct: (product: Omit<ProductItem, 'id'>) => void;
  updateProduct: (product: ProductItem) => void;
  deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<ProductItem[]>(() => {
    // Try to load from local storage first to persist data
    const saved = localStorage.getItem('hamzy_inventory');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse inventory", e);
      }
    }
    return ALL_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('hamzy_inventory', JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Omit<ProductItem, 'id'>) => {
    const newProduct = {
      ...product,
      id: Date.now(), // simple ID generation
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProduct = (updatedProduct: ProductItem) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};