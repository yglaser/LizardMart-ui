import ProductsClient from './ProductsClient';
import { getProducts } from '@/lib/api/products';

export const revalidate = 60;

export default async function ProductsPage() {
	const products = await getProducts({ next: { revalidate } });

	return <ProductsClient initialProducts={products} />;
}
