import './globals.css';
import 'antd/dist/reset.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'RTK Shop',
	description:
		'Next.js shopping experience powered by Redux Toolkit and Ant Design.',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
