import { mockProducts } from "@/data/mockProducts";
import { notFound } from "next/navigation";

export default function ProductDetail({
    params,
}: {
    params: { slug: string };
}) {
    const product = mockProducts.find(
        (p) => p.slug === params.slug
    );

    if (!product) return notFound();

    return (
        <div className="p-6 grid md:grid-cols-2 gap-8">
            <img src={product.image} className="rounded-lg" />

            <div>
                <h1 className="text-2xl font-semibold">
                    {product.name}
                </h1>

                <p className="text-danger text-xl mt-4">
                    ฿{product.price}
                </p>

                <p className="mt-4 text-gray-600">
                    {product.description}
                </p>

                <button className="mt-6 bg-primary text-white px-6 py-3 rounded">
                    เพิ่มลงตะกร้า
                </button>
            </div>
        </div>
    );
}
