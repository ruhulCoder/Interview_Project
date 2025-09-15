import type { AppointmentState } from "../interface";

export const initialState: AppointmentState = {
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