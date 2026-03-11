import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductsState } from '../types/interfaces';
import { getProducts } from '../api/products';
// Slice
export const fetchProducts = createAsyncThunk<
	Product[],
	void,
	{ rejectValue: string }
>('products/fetchProducts', async (_, { rejectWithValue }) => {
	try {
		return await getProducts();
	} catch (error: unknown) {
		const message =
			error instanceof Error
				? error.message
				: 'Unknown error fetching products';
		return rejectWithValue(message);
	}
});

const initialState: ProductsState = {
	items: [],
	status: 'idle',
	error: null,
};

const productsSlice = createSlice({
	name: 'products',
	initialState,
	reducers: {
		hydrateProducts: (state, action: PayloadAction<Product[]>) => {
			state.items = action.payload;
			state.status = 'succeeded';
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchProducts.pending, (state) => {
				state.status = 'loading';
			})
			.addCase(
				fetchProducts.fulfilled,
				(state, action: PayloadAction<Product[]>) => {
					state.status = 'succeeded';
					state.items = action.payload;
				},
			)
			.addCase(fetchProducts.rejected, (state, action) => {
				state.status = 'failed';
				state.error =
					(action.payload as string) ||
					action.error.message ||
					'Failed to load';
			});
	},
});
export const { hydrateProducts } = productsSlice.actions;

export default productsSlice.reducer;
