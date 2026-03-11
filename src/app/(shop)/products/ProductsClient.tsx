'use client';

import React, { useEffect, useMemo } from 'react';
import { Row, Col, Typography, Card, Empty, Spin, Alert } from 'antd';
import Filters from '@/components/product/Filters';
import ProductCard from '@/components/product/ProductCard';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchProducts, hydrateProducts } from '@/lib/features/productSlice';
import { Product } from '@/lib/types/interfaces';
import styles from './products.module.css';

const { Title } = Typography;

interface ProductsClientProps {
	initialProducts: Product[];
}

const ProductsClient: React.FC<ProductsClientProps> = ({ initialProducts }) => {
	const dispatch = useAppDispatch();
	const filters = useAppSelector((state) => state.filters);
	const { items: productsInStore, status, error } = useAppSelector(
		(state) => state.products,
	);

	useEffect(() => {
		if (initialProducts.length) {
			dispatch(hydrateProducts(initialProducts));
		}
	}, [dispatch, initialProducts]);

	useEffect(() => {
		if (status === 'idle') {
			dispatch(fetchProducts());
		}
	}, [dispatch, status]);

	const products = productsInStore.length ? productsInStore : initialProducts;

	const filteredProducts = useMemo(() => {
		return products.filter((product) => {
			const matchesSearch = product.title
				.toLowerCase()
				.includes(filters.searchTerm.toLowerCase());

			const matchesCategory = filters.categoryFilter
				? product.category === filters.categoryFilter
				: true;

			const matchesPrice =
				product.price >= filters.priceRange[0] &&
				product.price <= filters.priceRange[1];

			return matchesSearch && matchesCategory && matchesPrice;
		});
	}, [filters, products]);

	return (
		<>
			<Title
				level={2}
				className={styles.pageTitle}
			>
				Product Catalog
			</Title>

			<Card className={styles.filtersCard}>
				<Filters />
			</Card>

			{status === 'loading' && filteredProducts.length === 0 ? (
				<div className={styles.loadingState}>
					<Spin
						size="large"
						tip="Refreshing products..."
					/>
				</div>
			) : status === 'failed' ? (
				<Alert
					className={styles.errorState}
					message="Unable to load products"
					description={error || 'Please try again later.'}
					type="error"
					showIcon
				/>
			) : filteredProducts.length === 0 ? (
				<div className={styles.emptyState}>
					<Empty description="No products match the current filters." />
				</div>
			) : (
				<Row gutter={[16, 16]}>
					{filteredProducts.map((product) => (
						<Col
							key={product.id}
							xs={24}
							sm={12}
							md={8}
							lg={6}
						>
							<ProductCard product={product} />
						</Col>
					))}
				</Row>
			)}
		</>
	);
};

export default ProductsClient;
