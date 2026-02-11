export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white p-4 hidden lg:block">
        <h2 className="mb-6 font-semibold">Admin Panel</h2>
        <ul className="space-y-2 text-sm">
          <li className="hover:text-primary">Dashboard</li>
          <li className="hover:text-primary">Users</li>
          <li className="hover:text-primary">Stores</li>
          <li className="hover:text-primary">Reports</li>
        </ul>
      </aside>

      <div className="flex-1 bg-gray-100">
        <header className="bg-white shadow px-6 py-4">
          Admin Dashboard
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
