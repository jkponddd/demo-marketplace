import ProductCard from "@/components/product/ProductCard";

export default function HomePage() {
  const products = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    name: `สินค้า Shopee Style ${i + 1}`,
    price: 199 + i * 10,
    image: "https://picsum.photos/300/300",
  }));

  return (
    <main className="p-6 space-y-8">

      {/* Hero */}
      <div className="bg-primary text-white p-10 rounded-lg">
        <h1 className="text-3xl font-bold">Flash Sale 🔥</h1>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols- md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>

    </main>
  );
}
