// --- Data Models (from DummyJSON API) ---
export interface Product {
	id: number;
	title: string;
	description: string;
	price: number;
	thumbnail: string;
	category: string;
}

export interface CartItem extends Product {
	quantity: number;
}

// --- Redux States ---
export interface ProductsState {
	items: Product[];
	status: 'idle' | 'loading' | 'succeeded' | 'failed';
	error: string | null;
}

export interface CartState {
	items: CartItem[];
}

export interface FiltersState {
	searchTerm: string;
	categoryFilter: string | null;
	priceRange: [number, number];
}

export interface ProductsResponse {
	products: Product[];
	total: number;
	skip: number;
	limit: number;
}
