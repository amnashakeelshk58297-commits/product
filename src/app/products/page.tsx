import ProductCard from "@/components/ProductCard";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mobile", price: 500 },
  { id: 3, name: "Headphones", price: 100 },
];

export default function Products() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      {products.map((p) => (
        <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} />
      ))}
    </div>
  );
}