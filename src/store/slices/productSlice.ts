import type { ProductsState } from '../../interface';
import { initialProducts } from '../../data/productData';
import { updateProducts } from '../../utils/utilityFunctions';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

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

export const { setSearchQuery, setSelectedCategory, setCurrentPage, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;