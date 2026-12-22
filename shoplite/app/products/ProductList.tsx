import ProductCard, {
  type Product,
} from "../components/ProductCard/ProductCard";
import styles from "./ProductList.module.css";

export default async function ProductList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const url = query
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
    : "https://dummyjson.com/products";

  const response = await fetch(url);
  const data = await response.json();

  if (data.products.length === 0) {
    return <p style={{ padding: "24px 32px" }}>No products found.</p>;
  }

  return (
    <div className={styles.grid}>
      {data.products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
