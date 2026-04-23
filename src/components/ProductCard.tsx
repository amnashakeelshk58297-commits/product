import Link from "next/link";

type Props = {
  id: number;
  name: string;
  price: number;
};

export default function ProductCard({ id, name, price }: Props) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
      <h3>{name}</h3>
      <p>Price: ${price}</p>

      <Link href={`/products/${id}`}>
        <button>View Detail</button>
      </Link>
    </div>
  );
}