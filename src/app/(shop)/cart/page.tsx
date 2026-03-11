'use client';

import React from 'react';
import {
	Row,
	Col,
	Typography,
	Empty,
	Card,
	Button,
	Divider,
	notification,
	Space,
} from 'antd';
import CartItemComponent from '@/components/cart/CartItem';
import { useAppSelector } from '@/lib/hooks';

const { Title, Text } = Typography;

const CartPage: React.FC = () => {
	const cartItems = useAppSelector((state) => state.cart.items);

	const subtotal = cartItems.reduce(
		(acc, item) => acc + item.price * item.quantity,
		0,
	);
	const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

	const handleCheckout = () => {
		if (cartItems.length === 0) {
			notification.error({
				message: 'Cart is Empty',
				description: 'Please add items before checking out.',
			});
			return;
		}

		notification.success({
			message: 'Order Placed Successfully!',
			description: `Your order for ${totalQuantity} items totaling $${subtotal.toFixed(
				2,
			)} has been submitted.`,
			duration: 5,
		});
	};

	return (
		<>
			<Title
				level={2}
				style={{ marginTop: 0 }}
			>
				Your Shopping Cart ({totalQuantity} items)
			</Title>

			<Row gutter={24}>
				<Col
					xs={24}
					lg={16}
				>
					{cartItems.length === 0 ? (
						<Empty
							description="Your cart is currently empty."
							style={{ padding: 40 }}
						/>
					) : (
						cartItems.map((item) => (
							<CartItemComponent
								key={item.id}
								item={item}
							/>
						))
					)}
				</Col>

				<Col
					xs={24}
					lg={8}
				>
					<Card
						title="Order Summary"
						style={{ width: '100%' }}
					>
						<Space
							direction="vertical"
							style={{ width: '100%' }}
						>
							<div style={{ display: 'flex', justifyContent: 'space-between' }}>
								<Text>Subtotal ({totalQuantity} items):</Text>
								<Text strong>${subtotal.toFixed(2)}</Text>
							</div>
							<div style={{ display: 'flex', justifyContent: 'space-between' }}>
								<Text>Shipping:</Text>
								<Text type="success">FREE</Text>
							</div>
							<Divider style={{ margin: '12px 0' }} />
							<div style={{ display: 'flex', justifyContent: 'space-between' }}>
								<Title
									level={4}
									style={{ margin: 0 }}
								>
									Order Total:
								</Title>
								<Title
									level={4}
									style={{ margin: 0, color: '#fa8c16' }}
								>
									${subtotal.toFixed(2)}
								</Title>
							</div>
						</Space>
						<Button
							type="primary"
							size="large"
							style={{ width: '100%', marginTop: 20 }}
							onClick={handleCheckout}
							disabled={cartItems.length === 0}
						>
							Proceed to Checkout
						</Button>
					</Card>
				</Col>
			</Row>
		</>
	);
};

export default CartPage;
