import ProductCard, { type Product } from "../components/ProductCard/ProductCard";
import styles from "./ProductList.module.css";

export default async function ProductList() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();

  return (
    <div className={styles.grid}>
      {data.products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
