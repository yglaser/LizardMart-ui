import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, CartItem, CartState } from '../types/interfaces';

const initialState: CartState = {
	items: [],
};

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addItemToCart: (state, action: PayloadAction<Product>) => {
			const product = action.payload;
			const existingItem = state.items.find((item) => item.id === product.id);

			if (existingItem) {
				existingItem.quantity += 1;
			} else {
				state.items.push({ ...product, quantity: 1 } as CartItem);
			}
		},
		removeItemFromCart: (state, action: PayloadAction<number>) => {
			const id = action.payload;
			const existingItem = state.items.find((item) => item.id === id);

			if (existingItem) {
				if (existingItem.quantity === 1) {
					state.items = state.items.filter((item) => item.id !== id);
				} else {
					existingItem.quantity -= 1;
				}
			}
		},
		clearItem: (state, action: PayloadAction<number>) => {
			state.items = state.items.filter((item) => item.id !== action.payload);
		},
	},
});

export const { addItemToCart, removeItemFromCart, clearItem } =
	cartSlice.actions;

export default cartSlice.reducer;
