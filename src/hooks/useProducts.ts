import { useState, useMemo, useEffect } from 'react';
import { Product } from '../types';
import { products as staticProducts } from '../data/products';
import { getProducts, DatabaseProduct } from '../lib/supabase';

// Helper function to convert database product to app product format
const convertDatabaseProduct = (dbProduct: DatabaseProduct): Product => ({
  id: dbProduct.id,
  name: dbProduct.title,
  price: Number(dbProduct.price),
  images: dbProduct.image ? [dbProduct.image] : ['/placeholder-product.jpg'],
  description: dbProduct.description || '',
  category: dbProduct.category || 'general',
  sizes: dbProduct.sizes || ['One Size'],
  colors: dbProduct.colours || ['Default'],
  rating: Number(dbProduct.rating) || 0,
  reviewCount: dbProduct.review_count || 0,
  isFeatured: dbProduct.is_featured || false,
  units: dbProduct.units || 0
});

export const useProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const dbProducts = await getProducts();
        const convertedProducts = dbProducts.map(convertDatabaseProduct);
        
        // If no products in database, fall back to static products
        if (convertedProducts.length === 0) {
          setProducts(staticProducts);
        } else {
          setProducts(convertedProducts);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products');
        // Fall back to static products on error
        setProducts(staticProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery, products]);

  return {
    products: filteredProducts,
    allProducts: products,
    loading,
    error,
    refetchProducts: () => window.location.reload(), // Simple refetch for now
    selectedCategory,
    searchQuery,
    setSelectedCategory,
    setSearchQuery
  };
};