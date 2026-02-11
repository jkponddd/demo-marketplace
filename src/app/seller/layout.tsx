export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-primary text-white p-4 hidden lg:block">
        <h2 className="mb-6 font-semibold">Admin Panel</h2>
        <ul className="space-y-2 text-sm">
          <li className="hover:text-primary">Dashboard</li>
          <li className="hover:text-primary">Products</li>
          <li className="hover:text-primary">Orders</li>
        </ul>
      </aside>

      <div className="flex-1 bg-gray-100">
        <header className="bg-white shadow px-6 py-4">
          Seller Dashboard
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
