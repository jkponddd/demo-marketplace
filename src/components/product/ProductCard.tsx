import Image from "next/image";
import { FiShoppingCart } from "react-icons/fi";

type Props = {
    name: string;
    price: number;
    image: string;
};

export default function ProductCard({ name, price, image }: Props) {
    return (
        <div className="bg-white rounded-md shadow-sm hover:shadow-md transition p-2 group">
            <div className="relative w-full h-40">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover rounded"
                />
            </div>

            <h3 className="text-sm mt-2 line-clamp-2">{name}</h3>

            <div className="flex items-center justify-between mt-2">
                <span className="text-danger font-semibold">
                    ฿{price.toLocaleString()}
                </span>

                <button className="opacity-0 group-hover:opacity-100 transition">
                    <FiShoppingCart className="text-primary" />
                </button>
            </div>
        </div>
    );
}
