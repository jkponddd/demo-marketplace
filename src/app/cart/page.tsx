"use client";

import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
    const { items } = useCartStore();

    return (
        <div className="p-6">
            <h1 className="text-xl font-semibold mb-4">
                ตะกร้าสินค้า
            </h1>

            {items.length === 0 && (
                <p>ยังไม่มีสินค้า</p>
            )}

            {items.map((item) => (
                <div
                    key={item.id}
                    className="bg-white p-4 rounded mb-2"
                >
                    {item.name} - ฿{item.price}
                </div>
            ))}
        </div>
    );
}
