import type { CartState, Product } from '../../interface';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { calculateTotal, saveCartToLocalStorage } from '../../utils/utilityFunctions';

const initialState: CartState = {
  items: [],
  isOpen: false,
  total: 0,
};

const savedCart = localStorage.getItem('estetica-cart');

if (savedCart) {
  try {
    const parsedCart = JSON.parse(savedCart);
    initialState.items = parsedCart.items || [];
    initialState.total = parsedCart.total || 0;
  } catch (error) {
    console.error('Error parsing saved cart:', error);
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(item => item.product.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
      
      state.total = calculateTotal(state.items);
      saveCartToLocalStorage(state);
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.product.id !== action.payload);
      state.total = calculateTotal(state.items);
      saveCartToLocalStorage(state);
    },

    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find(item => item.product.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(0, action.payload.quantity);
        if (item.quantity === 0) {
          state.items = state.items.filter(item => item.product.id !== action.payload.id);
        }
      }
      state.total = calculateTotal(state.items);
      saveCartToLocalStorage(state);
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      saveCartToLocalStorage(state);
    },

    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },

    setCartOpen: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  setCartOpen,
} = cartSlice.actions;

export default cartSlice.reducer;