import { Suspense } from "react";
import ProductList from "./ProductList";
import SearchBar from "./SearchBar";

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <div>
      <Suspense fallback={null}>
        <SearchBar />
      </Suspense>
      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
