export type Product = {
    id: string;
    slug: string;
    name: string;
    price: number;
    image: string;
    description: string;
    stock: number;
};

export const mockProducts: Product[] = [
    {
        id: "1",
        slug: "nike-air-1",
        name: "Nike Air 1",
        price: 2990,
        image: "https://picsum.photos/400/400?1",
        description: "รองเท้าแฟชั่นสุดเท่",
        stock: 10,
    },
    {
        id: "2",
        slug: "adidas-ultra",
        name: "Adidas Ultra",
        price: 3590,
        image: "https://picsum.photos/400/400?2",
        description: "ใส่วิ่งสบายมาก",
        stock: 15,
    },
];
