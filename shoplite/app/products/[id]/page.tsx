import { Suspense } from "react";
import ProductDetails from "./ProductDetails";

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
