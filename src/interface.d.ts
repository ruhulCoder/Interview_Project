export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
}

// =========================== //

export interface AppointmentProduct {
  product: Product;
  quantity: number;
}

export interface BillingSummary {
  serviceTotal: number;
  productTotal: number;
  orderDiscount: number;
  tax: number;
  finalTotal: number;
}

export interface AppointmentState {
  id: string;
  products: AppointmentProduct[];
  billingSummary: BillingSummary;
  isCompleted: boolean;
}

// =========================== //

export interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  selectedCategory: string;
  isLoading: boolean;
  currentPage: number;
  itemsPerPage: number;
  paginatedProducts: Product[];
}

// =========================== //

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  total: number;
}