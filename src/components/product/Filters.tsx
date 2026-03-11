'use client';

import React, { useState } from 'react';
import { Card, Input, Select, Slider, Space, Typography, Button } from 'antd';
import {
	SearchOutlined,
	FilterOutlined,
	ClearOutlined,
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import {
	setSearchTerm,
	setCategoryFilter,
	setPriceRange,
	resetFilters,
} from '@/lib/features/filterSlice';

const { Option } = Select;
const { Text } = Typography;

const categories = [
	'smartphones',
	'laptops',
	'fragrances',
	'skincare',
	'groceries',
	'home-decoration',
];

const Filters: React.FC = () => {
	const dispatch = useAppDispatch();
	const filters = useAppSelector((state) => state.filters);
	const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(
		filters.priceRange,
	);

	// --- Handlers ---

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(setSearchTerm(e.target.value));
	};

	const handleCategoryChange = (value: string) => {
		dispatch(setCategoryFilter(value === 'all' ? null : value));
	};

	const handlePriceChange = (value: number[]) => {
		setLocalPriceRange([value[0], value[1]]);
	};

	const handlePriceApply = () => {
		dispatch(setPriceRange(localPriceRange));
	};

	const handleReset = () => {
		dispatch(resetFilters());
		setLocalPriceRange([0, 1000]);
	};

	return (
		<Card
			size="small"
			style={{ marginBottom: 20 }}
		>
			<Space
				size="middle"
				wrap
				style={{ width: '100%', alignItems: 'flex-end' }}
			>
				{/* Search Filter */}
				<div style={{ minWidth: 250, flexGrow: 1 }}>
					<Text strong>Search Products</Text>
					<Input
						placeholder="Search by title..."
						prefix={<SearchOutlined />}
						value={filters.searchTerm}
						onChange={handleSearchChange}
					/>
				</div>

				{/* Category Filter */}
				<div style={{ minWidth: 150 }}>
					<Text strong>Category</Text>
					<Select
						value={filters.categoryFilter || 'all'}
						style={{ width: '100%' }}
						onChange={handleCategoryChange}
						placeholder="Select category"
						allowClear
					>
						<Option value="all">All Categories</Option>
						{categories.map((cat) => (
							<Option
								key={cat}
								value={cat}
							>
								{cat.charAt(0).toUpperCase() + cat.slice(1).replace(/-/g, ' ')}
							</Option>
						))}
					</Select>
				</div>

				{/* Price Range Filter */}
				<div style={{ minWidth: 300 }}>
					<Text strong>
						Price Range: ${localPriceRange[0]} - ${localPriceRange[1]}
					</Text>
					<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
						<Slider
							range
							min={0}
							max={1000} // Assuming a maximum price of $1000 from the API
							step={10}
							value={localPriceRange}
							onChange={handlePriceChange}
							style={{ flexGrow: 1, margin: '8px 0' }}
						/>
						<Button
							type="primary"
							onClick={handlePriceApply}
							icon={<FilterOutlined />}
						/>
					</div>
				</div>

				{/* Reset Button */}
				<Button
					onClick={handleReset}
					icon={<ClearOutlined />}
					danger
				>
					Reset
				</Button>
			</Space>
		</Card>
	);
};

export default Filters;
