import AdminBox from "@/components/admin/AdminBox";

export default function AdminDashboard() {
  return (
    <div className="grid md:grid-cols-4 gap-4">
      <AdminBox title="Users" value="120,000" variant="primary" />
      <AdminBox title="Orders" value="45,000" variant="success" />
      <AdminBox title="Sellers" value="3,200" variant="warning" />
      <AdminBox title="Disputes" value="32" variant="danger" />
    </div>
  );
}
