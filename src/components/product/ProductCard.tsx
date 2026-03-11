'use client';

import React, { useState } from 'react';
import { Card, Button, Typography, message, Tag } from 'antd';
import { ShoppingCartOutlined, DollarOutlined } from '@ant-design/icons';
import { useAppDispatch } from '@/lib/hooks';
import { addItemToCart } from '@/lib/features/cartSlice';
import { Product } from '@/lib/types/interfaces';
import Image from 'next/image';
import styles from './ProductCard.module.css';

const { Meta } = Card;

interface ProductCardProps {
	product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
	const dispatch = useAppDispatch();
	const [imageSrc, setImageSrc] = useState(product.thumbnail);

	const fallbackImage =
		'https://placehold.co/600x400/edf2ff/3c4c70?text=Image+Unavailable';

	const handleAddToCart = () => {
		dispatch(addItemToCart(product));
		message.success(`${product.title} added to cart!`);
	};

	return (
		<Card
			hoverable
			className={styles.card}
			cover={
				<div className={styles.cover}>
					<Image
						src={imageSrc}
						alt={product.title}
						fill
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
						className={styles.image}
						onError={() => setImageSrc(fallbackImage)}
					/>
				</div>
			}
			actions={[
				<Button
					type="primary"
					shape="circle"
					icon={<ShoppingCartOutlined />}
					onClick={handleAddToCart}
					key="add"
					className={styles.addButton}
				/>,
			]}
		>
			<Meta
				title={product.title}
				description={
					<div className={styles.metaRow}>
						<Tag
							icon={<DollarOutlined />}
							color="green"
							className={styles.priceTag}
						>
							${product.price.toFixed(2)}
						</Tag>
						<Tag
							color="blue"
							className={styles.categoryTag}
						>
							{product.category}
						</Tag>
					</div>
				}
			/>
		</Card>
	);
};

export default ProductCard;
