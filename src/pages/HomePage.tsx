import React, { useState } from 'react';
import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedProducts from '../components/FeaturedProducts';
import ProductGrid from '../components/ProductGrid';
import ProductDetail from '../components/ProductDetail';
import CategoryFilter from '../components/CategoryFilter';
import ContactDropdown from '../components/ContactDropdown';
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types';

const HomePage: React.FC = () => {
  const {
    filteredProducts: products,
    allProducts,
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
  } = useProducts();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAllProducts, setShowAllProducts] = useState(false);

  // Scroll to top whenever page navigation occurs
 useEffect(() => {
   window.scrollTo(0, 0);
 }, []);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'bags', name: 'Bags' },
    { id: 'heels', name: 'Heels' },
    { id: 'sneakers', name: 'Sneakers' },
    { id: 'sandals', name: 'Sandals' }
  ];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setShowAllProducts(true);
  };

  const handleShopNow = () => {
    setShowAllProducts(true);
  };

  // Show all products when showAllProducts is true
  const shouldShowProductGrid = showAllProducts;

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!shouldShowProductGrid ? (
        /* Show hero and featured products */
        <div className="animate-fade-in">
          <HeroSection onShopNow={handleShopNow} />
          <FeaturedProducts 
            products={allProducts}
            onProductClick={setSelectedProduct}
            onShopNow={handleShopNow}
          />
        </div>
      ) : (
        /* Show all products when showAllProducts is true or search is active */
        <div className="animate-fade-in">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-black">
                  {categories.find(c => c.id === selectedCategory)?.name || 'All Shoes'}
                </h2>
                <p className="text-gray-600">
                  {products.length} {products.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              
              <button
                onClick={() => {
                  setShowAllProducts(false);
                }}
                className="text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200"
              >
                ← Back to Home
              </button>
            </div>

            <ProductGrid 
              products={products}
              onProductClick={setSelectedProduct}
            />

            <div className="text-center mt-12">
              <ContactDropdown />
            </div>
          </main>
        </div>
      )}

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default HomePage;