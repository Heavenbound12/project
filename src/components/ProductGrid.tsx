import React from 'react';
import ProductCard from './ProductCard';
import ContactDropdown from './ContactDropdown';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  searchQuery?: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onProductClick, searchQuery = '' }) => {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-gray-600 mb-2">No products found</h3>
        <p className="text-gray-500 text-center max-w-md">
          Try adjusting your search or browse our categories to find what you're looking for.
        </p>
        {searchQuery && searchQuery.trim() && (
          <div className="text-center mt-8">
            <ContactDropdown buttonText="Can't find it?" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onProductClick={onProductClick}
          searchQuery={searchQuery}
        />
      ))}
    </div>
  );
};

export default ProductGrid;