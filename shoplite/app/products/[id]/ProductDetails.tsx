import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/app/components/AddToCartButton/AddToCartButton";
import styles from "./ProductDetails.module.css";

interface ProductDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images?: string[];
}

const getProduct = async (id: string): Promise<ProductDetail> => {
  "use cache";
  console.log("Fetching product:", id);
  const response = await fetch(`https://dummyjson.com/products/${id}`);

  if (!response.ok) {
    notFound();
  }
  return response.json();
};

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product: ProductDetail = await getProduct(id);
  const imageSrc = product.images?.[0] || product.thumbnail;
  const filledStars = Math.round(product.rating);
  const stars =
    "★".repeat(filledStars) + "☆".repeat(Math.max(0, 5 - filledStars));
  const isInStock = product.stock > 0;

  return (
    <div className={styles.container}>
      <Link href="/products" className={styles.backLink}>
        ← Back to products
      </Link>

      <div className={styles.layout}>
        <div className={styles.imageWrapper}>
          <Image
            src={imageSrc}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className={styles.image}
            priority
          />
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.rating}>
            <span className={styles.stars} aria-hidden="true">
              {stars}
            </span>
            <span>{product.rating.toFixed(1)}</span>
          </div>

          <p className={styles.price}>${product.price.toFixed(2)}</p>

          <p className={styles.category}>Category: {product.category}</p>

          <p className={isInStock ? styles.inStock : styles.outOfStock}>
            {isInStock ? "In stock" : "Out of stock"}
          </p>

          <p className={styles.description}>{product.description}</p>

          <AddToCartButton
            product={{
              id: product.id,
              title: product.title,
              description: product.description,
              price: product.price,
              stock: product.stock,
              thumbnail: product.thumbnail,
            }}
            className={styles.addButton}
          />
        </div>
      </div>
    </div>
  );
}
