import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 My Store</h1>

      <Link href="/products">
        <button style={{ marginTop: "20px" }}>View Products</button>
      </Link>
    </div>
  );
}