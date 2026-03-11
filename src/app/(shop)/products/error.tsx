'use client';

import { Result, Button } from 'antd';

export default function ProductsError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<Result
			status="error"
			title="Unable to load products"
			subTitle={error.message || 'An unexpected error occurred while loading products.'}
			extra={
				<Button
					type="primary"
					onClick={reset}
				>
					Try again
				</Button>
			}
		/>
	);
}
