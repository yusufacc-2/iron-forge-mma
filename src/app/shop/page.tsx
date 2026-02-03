import Section from '@/components/ui/Section';
import ProductCard from '@/components/shop/ProductCard';
import styles from './page.module.css';

// Dummy Data
const products = [
    {
        id: '1',
        name: "Iron Forge Pro Gloves",
        price: 89.99,
        category: "Gear",
        image: "https://images.unsplash.com/photo-1632163459740-1c6673b95764?q=80&w=2680&auto=format&fit=crop",
        slug: "iron-forge-pro-gloves"
    },
    {
        id: '2',
        name: "Elite Rashguard",
        price: 54.99,
        category: "Apparel",
        image: "https://images.unsplash.com/photo-1544322485-9831d102dc8c?q=80&w=2670&auto=format&fit=crop",
        slug: "elite-rashguard"
    },
    {
        id: '3',
        name: "Thai Pads (Pair)",
        price: 129.99,
        category: "Equipment",
        image: "https://images.unsplash.com/photo-1590556409454-3e2b27add9ee?q=80&w=2670&auto=format&fit=crop",
        slug: "thai-pads-pair"
    },
    {
        id: '4',
        name: "Impact Shin Guards",
        price: 79.99,
        category: "Gear",
        image: "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?q=80&w=2656&auto=format&fit=crop",
        slug: "impact-shin-guards"
    }
];

export default function ShopPage() {
    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Official Shop</h1>
                    <p className={styles.subtitle}>Premium Gear for the Modern Fighter</p>
                </div>
            </div>

            <Section>
                <div className={styles.filterBar}>
                    <span>Showing {products.length} Products</span>
                    {/* Add Filter Component Later */}
                </div>

                <div className={styles.grid}>
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </Section>
        </main>
    );
}
