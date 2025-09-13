import React from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface FeaturedProductsProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  searchQuery?: string;
  onShopNow?: () => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products, onProductClick, searchQuery = '', onShopNow }) => {
  const featuredProducts = products.filter(product => product.isFeatured);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our most loved pieces, carefully selected for their exceptional quality and timeless appeal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              searchQuery={searchQuery}
            />
          ))}
        </div>

        {onShopNow && (
          <div className="text-center mt-12">
            <button
              onClick={onShopNow}
              className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Shop Now
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default FeaturedProducts;