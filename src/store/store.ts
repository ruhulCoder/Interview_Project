import cartReducer from './slices/cartSlice';
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../store/slices/productSlice';
import appointmentReducer from './slices/appointmentSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    appointment: appointmentReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
