'use client';

import React from 'react';
import { Layout, Menu, Badge, Typography, Space, Card } from 'antd';
import { ShoppingCartOutlined, HomeOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useAppSelector } from '@/lib/hooks';
import Filters from '@/components/product/Filters';

const { Header } = Layout;
const { Title } = Typography;

const Navbar: React.FC = () => {
	const menuItems = [
		{
			key: 'home',
			icon: <HomeOutlined style={{ color: '#deeafa' }} />,
			label: (
				<Link
					style={{ color: '#deeafa' }}
					href="/products"
				>
					Products
				</Link>
			),
		},
	];
	const cartItems = useAppSelector((state) => state.cart.items);

	const totalQuantity = cartItems.reduce(
		(total, item) => total + item.quantity,
		0,
	);

	return (
		<Header
			style={{
				background: '#676666',
				padding: '0 24px',
				borderBottom: '1px solid #d9d9d9',
				position: 'sticky',
				top: 0,
				zIndex: 10,
			}}
		>
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
				}}
			>
				<Title
					level={3}
					style={{ margin: 0, color: '#deeafa' }}
				>
					RTK Shop
				</Title>

				<Menu
					mode="horizontal"
					defaultSelectedKeys={['home']}
					style={{
						flexGrow: 1,
						borderBottom: 'none',
						marginLeft: 40,
						background: '#676666',
					}}
					items={menuItems}
				/>

				<Space>
					<Link href="/cart">
						<Badge
							count={totalQuantity}
							showZero
							offset={[4, 0]}
						>
							<ShoppingCartOutlined
								style={{ fontSize: '24px', color: '#deeafa' }}
							/>
						</Badge>
					</Link>
				</Space>
			</div>
		</Header>
	);
};

export default Navbar;
