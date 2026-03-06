import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const totalCustomers = await prisma.customer.count();
  const totalOrders = await prisma.order.count();
  const totalServices = await prisma.service.count();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard StarLaundry</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-sm text-gray-500">Total Customer</p>
          <p className="text-3xl font-bold">{totalCustomers}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-sm text-gray-500">Total Order</p>
          <p className="text-3xl font-bold">{totalOrders}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-sm text-gray-500">Total Service</p>
          <p className="text-3xl font-bold">{totalServices}</p>
        </div>
      </div>
    </div>
  );
}
