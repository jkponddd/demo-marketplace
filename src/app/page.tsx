import { mockProducts } from "@/data/mockProducts";
import ProductCard from "@/components/product/ProductCard";

export default function HomePage() {
  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {mockProducts.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
}
