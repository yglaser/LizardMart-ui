import { Product, ProductsResponse } from '@/lib/types/interfaces';

type FetchOptions = RequestInit & { next?: { revalidate?: number } };

const PRODUCTS_ENDPOINT = 'https://dummyjson.com/products';

export async function getProducts(init?: FetchOptions): Promise<Product[]> {
	try {
		const response = await fetch(PRODUCTS_ENDPOINT, init);

		if (!response.ok) {
			throw new Error('Failed to fetch products');
		}

		const data: ProductsResponse = await response.json();
		return data.products;
	} catch (error) {
		if (process.env.NODE_ENV !== 'production') {
			console.error('Error fetching products:', error);
		}
		throw error;
	}
}
