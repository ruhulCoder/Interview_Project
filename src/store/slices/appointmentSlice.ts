import type { AppointmentState, Product } from '../../interface';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialState: AppointmentState = {
  id: 'APT-001',
  products: [
    {
      product: {
        id: 'serum-1',
        name: 'Serum',
        price: 300,
        image: '/api/placeholder/60/60',
        category: 'Skin Care',
      },
      quantity: 1,
    },
    {
      product: {
        id: 'face-mask-1',
        name: 'Face Mask',
        price: 200,
        image: '/api/placeholder/60/60',
        category: 'Skin Care',
      },
      quantity: 1,
    },
  ],
  billingSummary: {
    serviceTotal: 1300,
    productTotal: 500,
    orderDiscount: 0,
    tax: 414,
    finalTotal: 2714,
  },
  isCompleted: false,
};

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

function updateBillingSummary(state: AppointmentState) {
  const productTotal = state.products.reduce((total, item) => 
    total + (item.product.price * item.quantity), 0
  );
  
  const subtotal = state.billingSummary.serviceTotal + productTotal;
  const discount = state.billingSummary.orderDiscount;
  const discountedTotal = subtotal - discount;

  const tax = Math.round(discountedTotal * 0.18);
  const finalTotal = discountedTotal + tax;
  
  state.billingSummary = {
    ...state.billingSummary,
    productTotal,
    tax,
    finalTotal,
  };
}

export const {
  updateProductQuantity,
  addProductToAppointment,
  removeProductFromAppointment,
  applySpecialDiscount,
  completeAppointment,
  resetAppointment,
} = appointmentSlice.actions;

export default appointmentSlice.reducer;