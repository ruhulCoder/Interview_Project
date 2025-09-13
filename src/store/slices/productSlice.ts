import type { Product, ProductsState } from '../../interface';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialProducts: Product[] = [
  {
    id: "1",
    name: 'Trillion Protein Transfusion',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=120&h=120&fit=crop&crop=center',
    category: 'Hair Cut Wash & Style',
    description: 'Professional protein treatment for damaged hair'
  },
  {
    id: "2",
    name: 'TIRTIR Mask Fit Red Cushion',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=120&h=120&fit=crop&crop=center',
    category: 'Manicure & Pedicure',
    description: 'Long-lasting cushion foundation with buildable coverage'
  },
  {
    id: "3",
    name: 'Kay Beauty Hydrating Foundation',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=120&h=120&fit=crop&crop=center',
    category: 'Nail Bar',
    description: 'Hydrating foundation for all-day comfort'
  },
  {
    id: "4",
    name: 'Suroskie My Glow All-In-One',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=120&h=120&fit=crop&crop=center',
    category: 'Message Therapy',
    description: 'Multi-purpose glow enhancing treatment'
  },
  {
    id: "5",
    name: "L'Oreal Professional Products",
    price: 1800,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=120&h=120&fit=crop&crop=center',
    category: 'Hair Cut Wash & Style',
    description: 'Professional salon-grade hair care products'
  },
  {
    id: "6",
    name: "L'Oreal Professional Hair Mask",
    price: 1500,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=120&fit=crop&crop=center',
    category: 'Hair Cut Wash & Style',
    description: 'Deep conditioning hair mask for intensive repair'
  },
  {
    id: "7",
    name: 'Revlon ColorStay Foundation',
    price: 1900,
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=120&h=120&fit=crop&crop=center',
    category: 'Manicure & Pedicure',
    description: 'Long-lasting foundation with full coverage'
  },
  {
    id: "8",
    name: 'MAC Ruby Woo Lipstick',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=120&h=120&fit=crop&crop=center',
    category: 'Nail Bar',
    description: 'Classic matte red lipstick'
  },
  {
    id: "9",
    name: 'Kerastase Hair Oil Treatment',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=120&h=120&fit=crop&crop=center',
    category: 'Hair Cut Wash & Style',
    description: 'Nourishing hair oil for dry and damaged hair'
  },
  {
    id: "10",
    name: 'Urban Decay Eyeshadow Palette',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=120&h=120&fit=crop&crop=center',
    category: 'Nail Bar',
    description: 'High-pigment eyeshadow palette with 12 shades'
  },
  {
    id: "11",
    name: 'Clinique Moisturizing Lotion',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=120&h=120&fit=crop&crop=center',
    category: 'Message Therapy',
    description: 'Hydrating face moisturizer for all skin types'
  },
  {
    id: "12",
    name: 'Maybelline Super Stay Lipstick',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=120&h=120&fit=crop&crop=center',
    category: 'Manicure & Pedicure',
    description: 'Long-wearing liquid lipstick'
  },
  {
    id: "13",
    name: 'Schwarzkopf Professional Shampoo',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=120&fit=crop&crop=center',
    category: 'Hair Cut Wash & Style',
    description: 'Professional grade sulfate-free shampoo'
  },
  {
    id: "14",
    name: 'Estee Lauder Double Wear Foundation',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=120&h=120&fit=crop&crop=center',
    category: 'Nail Bar',
    description: 'Full coverage foundation with 24-hour wear'
  },
  {
    id: "15",
    name: 'OPI Nail Polish Collection',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=120&h=120&fit=crop&crop=center',
    category: 'Manicure & Pedicure',
    description: 'Premium nail polish with long-lasting formula'
  }
];

const initialState: ProductsState = {
  products: initialProducts,
  filteredProducts: initialProducts,
  searchQuery: '',
  selectedCategory: '',
  isLoading: false,
  currentPage: 1,
  itemsPerPage: 8,
  paginatedProducts: initialProducts.slice(0, 8),
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
      updateProducts(state);
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
      updateProducts(state);
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
      updateProducts(state);
    },
    clearFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = '';
      state.currentPage = 1;
      updateProducts(state);
    },
  },
});

function updateProducts(state: ProductsState) {
  let filtered = state.products;

  if (state.selectedCategory && state.selectedCategory !== '') {
    filtered = filtered.filter(product => product.category === state.selectedCategory);
  }

  if (state.searchQuery) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  }

  state.filteredProducts = filtered;

  const startIndex = (state.currentPage - 1) * state.itemsPerPage;
  const endIndex = startIndex + state.itemsPerPage;
  state.paginatedProducts = filtered.slice(startIndex, endIndex);
}

export const { setSearchQuery, setSelectedCategory, setCurrentPage, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;