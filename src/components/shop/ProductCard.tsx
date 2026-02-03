import Link from 'next/link';
import Button from '../ui/Button';
import Card from '../ui/Card';
import styles from './product-card.module.css';

interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    slug: string;
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Card variant="solid" className={styles.productCard}>
            <Link href={`/shop/${product.slug}`} className={styles.imageLink}>
                <div className={styles.imageWrapper}>
                    <div
                        className={styles.image}
                        style={{ backgroundImage: `url(${product.image})` }}
                    />
                    <div className={styles.overlay}>
                        <span className={styles.viewText}>View Details</span>
                    </div>
                </div>
            </Link>

            <div className={styles.info}>
                <span className={styles.category}>{product.category}</span>
                <Link href={`/shop/${product.slug}`}>
                    <h3 className={styles.title}>{product.name}</h3>
                </Link>
                <div className={styles.footer}>
                    <span className={styles.price}>${product.price.toFixed(2)}</span>
                    <Button size="sm" variant="outline">Add</Button>
                </div>
            </div>
        </Card>
    );
}
