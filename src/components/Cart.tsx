import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from './auth/AuthModal';

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<'signin' | 'signup'>('signup');

  const subtotal = state.items.reduce(
    (sum, item) => sum + (item.product.price * item.quantity),
    0
  );

  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!user) {
      // User is not authenticated - redirect to sign up
      setAuthMode('signup');
      setShowAuthModal(true);
    } else {
      // User is authenticated - proceed with checkout
      console.log('Proceeding to checkout for authenticated user');
      // TODO: Implement actual checkout logic here
      alert('Checkout functionality coming soon!');
    }
  };

  const handleAuthSuccess = () => {
    // Close auth modal after successful authentication
    // Close cart after successful authentication
    setShowAuthModal(false);
    dispatch({ type: 'TOGGLE_CART' });
  };

  if (!state.isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end"
        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
      >
      <div 
        className="bg-white w-full max-w-md h-full overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-black">Shopping Bag</h2>
            <button
              onClick={() => dispatch({ type: 'TOGGLE_CART' })}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Lagos-only delivery banner */}
          <div className="bg-purple-100 text-purple-800 text-center py-3 px-4 rounded-lg mb-4 text-sm font-medium">
            📍 We currently only deliver within Lagos
          </div>

          {state.items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">Your bag is empty</h3>
              <p className="text-gray-500">Add some beautiful shoes to get started!</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {state.items.map((item, index) => (
                  <div key={index} className="flex space-x-4 p-4 border border-gray-200 rounded-xl">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-black">{item.product.name}</h4>
                      <p className="text-sm text-gray-600">
                        {item.selectedColor} • Size {item.selectedSize}
                      </p>
                      <p className="text-lg font-semibold text-black mt-1">
                        ₦{item.product.price}
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <button
                        onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: index.toString() })}
                        className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => dispatch({
                            type: 'UPDATE_QUANTITY',
                            payload: { id: index.toString(), quantity: item.quantity - 1 }
                          })}
                          disabled={item.quantity <= 1}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => dispatch({
                            type: 'UPDATE_QUANTITY',
                            payload: { id: index.toString(), quantity: item.quantity + 1 }
                          })}
                          disabled={item.product.units !== undefined && item.quantity >= item.product.units}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Stock warning */}
                {state.items.some(item => item.product.units !== undefined && item.quantity >= item.product.units) && (
                  <div className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                    Some items are at maximum available quantity
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₦{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'Free' : `₦${shipping.toFixed(2)}`}
                  </span>
                </div>
                {subtotal < 100 && shipping > 0 && (
                  <p className="text-xs text-gray-500">
                    Free shipping on orders over ₦100
                  </p>
                )}
                <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>₦{total.toFixed(2)}</span>
                </div>

                <button 
                  onClick={handleCheckout}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 mt-6 shadow-lg hover:shadow-xl"
                >
                  {user ? 'Secure Checkout' : 'Sign Up to Checkout'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
};

export default Cart;