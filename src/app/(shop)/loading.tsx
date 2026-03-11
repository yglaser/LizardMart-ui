'use client';

import { Spin } from 'antd';

export default function ShopLoading() {
	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				height: '60vh',
			}}
		>
			<Spin
				size="large"
				tip="Loading experience..."
			/>
		</div>
	);
}
