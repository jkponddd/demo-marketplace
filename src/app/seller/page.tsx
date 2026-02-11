import Card from "@/components/ui/Card";

export default function SellerDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Seller Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <p className="text-gray-500">ยอดขายวันนี้</p>
          <h2 className="text-2xl font-bold text-success">฿12,500</h2>
        </Card>

        <Card>
          <p className="text-gray-500">คำสั่งซื้อใหม่</p>
          <h2 className="text-2xl font-bold text-primary">32</h2>
        </Card>

        <Card>
          <p className="text-gray-500">สินค้าทั้งหมด</p>
          <h2 className="text-2xl font-bold text-warning">120</h2>
        </Card>
      </div>
    </div>
  );
}
