export default async function ProductList() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();

  return (
    <div>
      {data.products.map((product: { id: number; title: string }) => (
        <div key={product.id}>{product.title}</div>
      ))}
    </div>
  );
}
