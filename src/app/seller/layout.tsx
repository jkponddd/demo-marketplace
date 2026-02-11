export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-primary text-white p-4 hidden md:block">
        <ul className="space-y-2">
          <li>Dashboard</li>
          <li>Products</li>
          <li>Orders</li>
        </ul>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>
    </div>
  );
}
