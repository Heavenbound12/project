import React from 'react';
import { Heart, Package } from 'lucide-react';
import { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import HighlightText from './HighlightText';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  searchQuery?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick, searchQuery = '' }) => {
  const { state: wishlistState, dispatch: wishlistDispatch } = useWishlist();
  const { dispatch: cartDispatch } = useCart();
  
  const isInWishlist = wishlistState.items.some(item => item.id === product.id);
  
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWishlist) {
      wishlistDispatch({ type: 'REMOVE_ITEM', payload: product.id });
    } else {
      wishlistDispatch({ type: 'ADD_ITEM', payload: product });
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Check if product is in stock
    if (product.units !== undefined && product.units <= 0) {
      return;
    }
    
    // Add item to cart with default values
    cartDispatch({
      type: 'ADD_ITEM',
      payload: { 
        product, 
        size: 'One Size', 
        color: 'Default' 
      }
    });
  };

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onProductClick(product);
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group transform transition-all duration-300 hover:scale-[1.02]">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
        <div className="relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer"
            onClick={handleImageClick}
          />
          
          {/* Wishlist */}
          <button 
            onClick={handleWishlistClick}
            className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-50 hover:scale-110 ${
              isInWishlist ? 'opacity-100' : ''
            }`}
          >
            <Heart className={`h-4 w-4 transition-colors duration-200 ${
              isInWishlist ? 'text-red-500 fill-red-500' : 'text-purple-600'
            }`} />
          </button>

          {/* Quick Add to Cart */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={handleQuickAdd}
              disabled={product.units !== undefined && product.units <= 0}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {product.units !== undefined && product.units <= 0 ? 'Out of Stock' : 'Quick Add'}
            </button>
          </div>
          
          {/* Stock indicator */}
          {product.units !== undefined && product.units <= 5 && product.units > 0 && (
            <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
              <Package className="h-3 w-3" />
              <span>{product.units} left</span>
            </div>
          )}
          
          {product.units !== undefined && product.units <= 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Out of Stock
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold mb-1 group-hover:text-purple-600 transition-colors duration-200">
            <HighlightText 
              text={product.name} 
              searchQuery={searchQuery}
              className="text-black group-hover:text-purple-600 transition-colors duration-200"
            />
          </h3>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-black">
                ₦{product.price}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;