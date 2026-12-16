import { Suspense } from "react";
import ProductDetails from "./ProductDetails";

export async function generateStaticParams() {
  const response = await fetch("https://dummyjson.com/products?limit=1");
  const data = await response.json();

  return data.products.map((product: { id: number }) => ({
    id: String(product.id),
  }));
}

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p style={{ padding: "32px" }}>Loading product...</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
