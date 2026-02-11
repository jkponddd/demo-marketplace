import SellerBox from "@/components/seller/SellerBox";

export default function AdminDashboard() {
  return (
    <div className="grid md:grid-cols-4 gap-4">
      <SellerBox title="Users" value="120,000" variant="primary" />
      <SellerBox title="Orders" value="45,000" variant="success" />
      <SellerBox title="Sellers" value="3,200" variant="warning" />
      <SellerBox title="Disputes" value="32" variant="danger" />
    </div>
  );
}
