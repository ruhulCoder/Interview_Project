import type { Product } from '../../interface';
import { initialState } from '../../data/appointmentData';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { updateBillingSummary } from '../../utils/utilityFunctions';

const appointmentSlice = createSlice({
  name: 'appointment',
  initialState,
  reducers: {
    updateProductQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const product = state.products.find(p => p.product.id === action.payload.id);
      if (product) {
        product.quantity = Math.max(1, action.payload.quantity);
        updateBillingSummary(state);
      }
    },

    addProductToAppointment: (state, action: PayloadAction<Product>) => {
      const existingProduct = state.products.find(p => p.product.id === action.payload.id);
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.products.push({ product: action.payload, quantity: 1 });
      }
      updateBillingSummary(state);
    },

    removeProductFromAppointment: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(p => p.product.id !== action.payload);
      updateBillingSummary(state);
    },

    applySpecialDiscount: (state, action: PayloadAction<{ productId: string; discount: number }>) => {
      updateBillingSummary(state);
    },

    completeAppointment: (state) => {
      state.isCompleted = true;
    },

    resetAppointment: (state) => {
      return { ...initialState, id: `APT-${Date.now()}` };
    },
  },
});

export const {
  updateProductQuantity,
  addProductToAppointment,
  removeProductFromAppointment,
  applySpecialDiscount,
  completeAppointment,
  resetAppointment,
} = appointmentSlice.actions;

export default appointmentSlice.reducer;