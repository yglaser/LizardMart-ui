'use client';

import React, { useState } from 'react';
import { Card, Button, Typography, InputNumber } from 'antd';
import { MinusOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import Image from 'next/image';
import { useAppDispatch } from '@/lib/hooks';
import { CartItem } from '@/lib/types/interfaces';
import {
	addItemToCart,
	removeItemFromCart,
	clearItem,
} from '@/lib/features/cartSlice';
import styles from './CartItem.module.css';

const { Text } = Typography;

interface CartItemProps {
	item: CartItem;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
	const dispatch = useAppDispatch();
	const totalPrice = (item.price * item.quantity).toFixed(2);
	const [imageSrc, setImageSrc] = useState(item.thumbnail);
	const fallbackImage = 'https://placehold.co/120x120/f4f4f4/8d8d8d?text=IMG';

	const handleIncrease = () => {
		dispatch(addItemToCart(item));
	};

	const handleDecrease = () => {
		dispatch(removeItemFromCart(item.id));
	};

	const handleRemove = () => {
		dispatch(clearItem(item.id));
	};

	return (
		<Card className={styles.card}>
			<div className={styles.row}>
				<div className={styles.productMeta}>
					<div className={styles.thumbnail}>
						<Image
							src={imageSrc}
							alt={item.title}
							fill
							sizes="64px"
							className={styles.thumbnailImage}
							onError={() => setImageSrc(fallbackImage)}
						/>
					</div>
					<Text
						strong
						className={styles.productTitle}
					>
						{item.title}
					</Text>
				</div>

				<div className={styles.quantityControls}>
					<Button
						icon={<MinusOutlined />}
						onClick={handleDecrease}
						disabled={item.quantity === 0}
					/>
					<InputNumber
						min={0}
						value={item.quantity}
						readOnly
						className={styles.quantityInput}
					/>
					<Button
						icon={<PlusOutlined />}
						onClick={handleIncrease}
					/>
				</div>

				<div className={styles.pricing}>
					<Text type="secondary">${item.price.toFixed(2)} ea.</Text>
					<span className={styles.total}>${totalPrice}</span>
				</div>

				<Button
					type="text"
					danger
					icon={<DeleteOutlined />}
					onClick={handleRemove}
					className={styles.removeButton}
				>
					Remove
				</Button>
			</div>
		</Card>
	);
};

export default CartItemComponent;
