import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import styles from "./ProductCard.module.css";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <Link href={`/products/${product.id}`} className={styles.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="240px"
          className={styles.image}
        />
      </Link>

      <div className={styles.content}>
        <Link href={`/products/${product.id}`} className={styles.titleLink}>
          <h2 className={styles.title}>{product.title}</h2>
        </Link>
        <div className={styles.rating}>
          <span className={styles.star}>★</span>
          <span>{product.rating.toFixed(1)}</span>
        </div>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
