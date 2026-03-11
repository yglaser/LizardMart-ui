import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FiltersState } from '../types/interfaces';

const initialState: FiltersState = {
	searchTerm: '',
	categoryFilter: null,
	priceRange: [0, 1000], // Default max price set based on common API range
};

const filtersSlice = createSlice({
	name: 'filters',
	initialState,
	reducers: {
		setSearchTerm: (state, action: PayloadAction<string>) => {
			state.searchTerm = action.payload;
		},
		setCategoryFilter: (state, action: PayloadAction<string | null>) => {
			state.categoryFilter = action.payload;
		},
		setPriceRange: (state, action: PayloadAction<[number, number]>) => {
			state.priceRange = action.payload;
		},
		resetFilters: (state) => {
			Object.assign(state, initialState);
		},
	},
});

export const { setSearchTerm, setCategoryFilter, setPriceRange, resetFilters } =
	filtersSlice.actions;

export default filtersSlice.reducer;
