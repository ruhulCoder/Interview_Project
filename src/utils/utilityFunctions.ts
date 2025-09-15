import type { AppointmentState, CartItem, CartState, ProductsState } from "../interface";

export function updateBillingSummary(state: AppointmentState) {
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
};

export function calculateTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

export function saveCartToLocalStorage(state: CartState) {
  try {
    localStorage.setItem('estetica-cart', JSON.stringify({
      items: state.items,
      total: state.total,
    }));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

export function updateProducts(state: ProductsState) {
  let filtered = state.products;

  if (state.selectedCategory && state.selectedCategory !== '') {
    filtered = filtered.filter(product => product.category === state.selectedCategory);
  };

  if (state.searchQuery) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  };

  state.filteredProducts = filtered;

  const startIndex = (state.currentPage - 1) * state.itemsPerPage;
  const endIndex = startIndex + state.itemsPerPage;
  state.paginatedProducts = filtered.slice(startIndex, endIndex);
};