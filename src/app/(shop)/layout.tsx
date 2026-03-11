import type { Metadata } from 'next';
import StoreProvider from '../StoreProvider';
import Navbar from '@/components/shared/Navbar';
import styles from './layout.module.css';

export const metadata: Metadata = {
	title: 'RTK Shop | Products',
	description:
		'Browse products, manage your cart, and check out with a polished Next.js experience.',
};

export default function ShopLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<StoreProvider>
			<div className={styles.shell}>
				<Navbar />
				<main className={styles.main}>
					<section className={styles.panel}>{children}</section>
				</main>
				<footer className={styles.footer}>
					RTK Shopping Cart Capstone ©{new Date().getFullYear()} Created with
					Next.js, Redux Toolkit, and Ant Design
				</footer>
			</div>
		</StoreProvider>
	);
}
