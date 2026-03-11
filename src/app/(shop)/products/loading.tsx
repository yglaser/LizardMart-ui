'use client';

import { Spin } from 'antd';

export default function ProductsLoading() {
	return (
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				height: '50vh',
			}}
		>
			<Spin
				size="large"
				tip="Loading products..."
			/>
		</div>
	);
}
