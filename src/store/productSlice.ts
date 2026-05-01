import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface ProductState {
  items: Product[];
  limitReached: boolean;
}

const initialState: ProductState = {
  items: [],
  limitReached: false,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      if (state.items.length < 5) {
        state.items.push(action.payload);
        if (state.items.length === 5) {
          state.limitReached = true;
        } else {
          state.limitReached = false;
        }
      } else {
        state.limitReached = true;
      }
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
      state.limitReached = false;
    },
    resetLimitAlert: (state) => {
      state.limitReached = false;
    }
  },
});

export const { addProduct, removeProduct, resetLimitAlert } = productSlice.actions;
export default productSlice.reducer;
