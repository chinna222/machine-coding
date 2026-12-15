import { Suspense } from "react";
import ProductList from "./ProductList";

export default function ProductsPage() {
  return (
    <div>
      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList />
      </Suspense>
    </div>
  );
}
