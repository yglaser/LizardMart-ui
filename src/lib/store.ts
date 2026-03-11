import { configureStore } from '@reduxjs/toolkit';
// Import your slice reducers
import cartReducer from './features/cartSlice';
import productsReducer from './features/productSlice';
import filtersReducer from './features/filterSlice';

export const makeStore = () => {
	return configureStore({
		reducer: {
			cart: cartReducer,
			products: productsReducer,
			filters: filtersReducer,
		},
	});
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
