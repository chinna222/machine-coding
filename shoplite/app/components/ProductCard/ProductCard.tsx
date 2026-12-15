import Image from "next/image";
import styles from "./ProductCard.module.css";

export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="240px"
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>{product.title}</h2>
        <div className={styles.rating}>
          <span className={styles.star}>★</span>
          <span>{product.rating.toFixed(1)}</span>
        </div>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <button type="button" className={styles.addButton}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
