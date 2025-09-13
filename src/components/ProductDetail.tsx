import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const { dispatch } = useCart();
  const { state: wishlistState, dispatch: wishlistDispatch } = useWishlist();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const isInWishlist = wishlistState.items.some(item => item.id === product.id);

  const handleWishlistClick = () => {
    if (isInWishlist) {
      wishlistDispatch({ type: 'REMOVE_ITEM', payload: product.id });
    } else {
      wishlistDispatch({ type: 'ADD_ITEM', payload: product });
    }
  };

  const handleAddToCart = () => {
    // Check stock before adding
    if (product.units !== undefined && product.units <= 0) {
      alert('This product is currently out of stock');
      return;
    }
    
    if (product.units !== undefined && quantity > product.units) {
      alert(`Only ${product.units} items available in stock`);
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: 'ADD_ITEM',
        payload: { product, size: 'One Size', color: 'Default' }
      });
    }
    onClose();
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white p-4 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-black">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        currentImageIndex === index 
                          ? 'border-purple-500' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl font-bold text-black">₦{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">₦{product.originalPrice}</span>
                  )}
                </div>

              </div>

              {/* Quantity */}
              <div>
                <h4 className="text-sm font-medium text-black mb-3">Quantity</h4>
                {product.units !== undefined && (
                  <p className="text-sm text-gray-600 mb-2">
                    {product.units > 0 ? `${product.units} available` : 'Out of stock'}
                  </p>
                )}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200"
                  >
                    -
                  </button>
                  <span className="text-lg font-medium w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={product.units !== undefined && quantity >= product.units}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.units !== undefined && product.units <= 0}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>
                    {product.units !== undefined && product.units <= 0 
                      ? 'Out of Stock' 
                      : `Add to Bag - ₦${(product.price * quantity).toFixed(2)}`
                    }
                  </span>
                </button>
                
                <button 
                  onClick={handleWishlistClick}
                  className={`w-full border-2 py-4 px-6 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                    isInWishlist 
                      ? 'border-red-200 text-red-700 bg-red-50 hover:bg-red-100' 
                      : 'border-purple-200 text-purple-700 hover:bg-purple-50'
                  }`}
                >
                  <Heart className={`h-5 w-5 transition-colors duration-200 ${
                    isInWishlist ? 'fill-red-500 text-red-500' : ''
                  }`} />
                  <span>{isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;