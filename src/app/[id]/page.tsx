type Props = {
  params: { id: string };
};

const products = [
  { id: 1, name: "Laptop", price: 1200, desc: "Powerful laptop" },
  { id: 2, name: "Mobile", price: 500, desc: "Smart mobile phone" },
  { id: 3, name: "Headphones", price: 100, desc: "Good sound quality" },
];

export default function ProductDetail({ params }: Props) {
  const product = products.find((p) => p.id === Number(params.id));

  if (!product) return <h1>Product not found</h1>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.name}</h1>
      <p>Price: ${product.price}</p>
      <p>{product.desc}</p>

      <img src="/product.jpg" width="300" />
    </div>
  );
}