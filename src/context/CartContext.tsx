import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '../types';
import { updateProduct } from '../lib/supabase';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: string; color: string } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'TOGGLE_CART' }
  | { type: 'CLEAR_CART' };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, color } = action.payload;
      
      // Check if product has enough units in stock
      if (product.units !== undefined && product.units <= 0) {
        console.warn('Product is out of stock');
        return state;
      }
      
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
      );

      if (existingItemIndex >= 0) {
        const updatedItems = [...state.items];
        
        // Check if adding one more would exceed available units
        const currentQuantity = updatedItems[existingItemIndex].quantity;
        if (product.units !== undefined && currentQuantity >= product.units) {
          console.warn('Cannot add more items - insufficient stock');
          return state;
        }
        
        updatedItems[existingItemIndex].quantity += 1;
        return { ...state, items: updatedItems };
      }

      return {
        ...state,
        items: [...state.items, { product, quantity: 1, selectedSize: size, selectedColor: color }]
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((_, index) => index.toString() !== action.payload)
      };
    case 'UPDATE_QUANTITY':
      const { id, quantity } = action.payload;
      const itemIndex = parseInt(id);
      const item = state.items[itemIndex];
      
      // Check stock limits when increasing quantity
      if (item && item.product.units !== undefined && quantity > item.product.units) {
        console.warn('Cannot set quantity higher than available stock');
        return state;
      }
      return {
        ...state,
        items: state.items.map((item, index) =>
          index.toString() === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0)
      };
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

// Helper function to update product stock in database
const updateProductStock = async (productId: string, quantityChange: number) => {
  try {
    // This would typically fetch current stock, calculate new stock, and update
    // For now, we'll just log the change
    console.log(`Stock change for product ${productId}: ${quantityChange}`);
    
    // In a real implementation, you might do:
    // const currentProduct = await getProduct(productId);
    // const newUnits = currentProduct.units - quantityChange;
    // await updateProduct(productId, { units: Math.max(0, newUnits) });
  } catch (error) {
    console.error('Failed to update product stock:', error);
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });
  
  // You could add effects here to sync with database when cart changes

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};