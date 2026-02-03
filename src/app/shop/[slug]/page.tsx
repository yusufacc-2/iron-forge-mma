import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import styles from './product.module.css';

// Dummy Data (Duplicated for now, ideally in a shared data file)
const products = [
    {
        id: '1',
        name: "Iron Forge Pro Gloves",
        price: 89.99,
        category: "Gear",
        image: "https://images.unsplash.com/photo-1632163459740-1c6673b95764?q=80&w=2680&auto=format&fit=crop",
        slug: "iron-forge-pro-gloves",
        description: "Engineered for champions. These pro-grade gloves feature multi-layer foam protection, premium leather construction, and breathable hydration lining. Perfect for sparring and heavy bag work."
    },
    {
        id: '2',
        name: "Elite Rashguard",
        price: 54.99,
        category: "Apparel",
        image: "https://images.unsplash.com/photo-1544322485-9831d102dc8c?q=80&w=2670&auto=format&fit=crop",
        slug: "elite-rashguard",
        description: "Compression fit rashguard designed for maximum mobility and durability. Features moisture-wicking technology to keep you dry during intense grappling sessions."
    },
    {
        id: '3',
        name: "Thai Pads (Pair)",
        price: 129.99,
        category: "Equipment",
        image: "https://images.unsplash.com/photo-1590556409454-3e2b27add9ee?q=80&w=2670&auto=format&fit=crop",
        slug: "thai-pads-pair",
        description: "Professional grade Thai pads. Lightweight yet extremely durable, designed to absorb the heaviest kicks and knees. Essential for any serious striker."
    },
    {
        id: '4',
        name: "Impact Shin Guards",
        price: 79.99,
        category: "Gear",
        image: "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?q=80&w=2656&auto=format&fit=crop",
        slug: "impact-shin-guards",
        description: "Anatomically shaped for perfect fit and protection. High-density foam padding provides superior shock absorption without compromising speed."
    }
];

// ... (previous content)

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
    // ... (rest of the component)
    const product = products.find(p => p.slug === params.slug);

    if (!product) {
        return (
            <Section>
                <div className="container" style={{ textAlign: 'center', minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <h1>Product Not Found</h1>
                </div>
            </Section>
        );
    }

    return (
        <main className={styles.main}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.gallery}>
                    <div className={styles.mainImage} style={{ backgroundImage: `url(${product.image})` }} />
                </div>

                <div className={styles.info}>
                    <span className={styles.category}>{product.category}</span>
                    <h1 className={styles.title}>{product.name}</h1>
                    <p className={styles.price}>${product.price.toFixed(2)}</p>

                    <div className={styles.description}>
                        <p>{product.description}</p>
                    </div>

                    <div className={styles.actions}>
                        <Button size="lg" fullWidth>Add to Cart</Button>
                    </div>

                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <span>✓ Premium Quality Materials</span>
                        </div>
                        <div className={styles.featureItem}>
                            <span>✓ 30-Day Money Back Guarantee</span>
                        </div>
                        <div className={styles.featureItem}>
                            <span>✓ Global Shipping Available</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
