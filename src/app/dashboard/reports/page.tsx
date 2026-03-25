"use client";

import { useEffect, useState } from "react";
import { 
  FileText, 
  Download, 
  TrendingUp, 
  ShoppingBag, 
  CheckCircle2, 
  Clock,
  Search,
  Calendar,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  paidOrders: number;
  pendingOrders: number;
}

interface Order {
  id: string;
  orderNumber: string;
  totalPrice: number;
  createdAt: string;
  customer: { name: string };
  payment: { status: string } | null;
}

export default function ReportsPage() {
  const [data, setData] = useState<{ stats: Stats; orders: Order[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/reports?startDate=${startDate}&endDate=${endDate}`);
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (loading && !data) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-[#0ddff2]" />
        <span className="text-slate-400 font-medium text-sm">Memuat laporan...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 print:p-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Laporan Pendapatan</h1>
          <p className="text-slate-500 font-medium text-sm">Pantau performa bisnis Anda secara realtime.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            onClick={handlePrint}
            variant="outline" 
            className="rounded-xl border-slate-200 bg-white hover:bg-slate-50 font-bold text-slate-600 gap-2 h-11"
          >
            <Download className="h-4 w-4" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Filter - Hidden on Print */}
      <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-[24px] bg-white print:hidden">
        <CardContent className="p-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Dari Tanggal</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input 
                  type="date" 
                  className="pl-10 h-11 w-[200px] rounded-xl border-slate-100 bg-slate-50 focus-visible:ring-[#0ddff2] font-medium"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Sampai Tanggal</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input 
                  type="date" 
                  className="pl-10 h-11 w-[200px] rounded-xl border-slate-100 bg-slate-50 focus-visible:ring-[#0ddff2] font-medium"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
            <Button 
              onClick={fetchReports}
              className="h-11 px-8 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all gap-2"
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              Tampilkan Laporan
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-[32px] bg-white overflow-hidden group">
          <CardContent className="p-8 relative">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-12 rounded-2xl bg-[#0ddff2]/10 flex items-center justify-center text-[#0ddff2] group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">Total Pendapatan</p>
              <h3 className="text-2xl font-black text-slate-900 leading-none">
                Rp {data?.stats.totalRevenue.toLocaleString()}
              </h3>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-[32px] bg-white overflow-hidden group">
          <CardContent className="p-8 relative">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-6 w-6" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">Total Pesanan</p>
              <h3 className="text-2xl font-black text-slate-900 leading-none">
                {data?.stats.totalOrders} <span className="text-sm font-medium text-slate-400 ml-1">Order</span>
              </h3>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-[32px] bg-white overflow-hidden group">
          <CardContent className="p-8 relative">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-6 w-6" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">Lunas</p>
              <h3 className="text-2xl font-black text-slate-900 leading-none">
                {data?.stats.paidOrders} <span className="text-sm font-medium text-slate-400 ml-1">Order</span>
              </h3>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-[32px] bg-white overflow-hidden group">
          <CardContent className="p-8 relative">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                <Clock className="h-6 w-6" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">Belum Bayar</p>
              <h3 className="text-2xl font-black text-slate-900 leading-none">
                {data?.stats.pendingOrders} <span className="text-sm font-medium text-slate-400 ml-1">Order</span>
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table Section */}
      <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-[32px] bg-white overflow-hidden">
        <CardHeader className="p-8 border-b border-slate-50 bg-slate-50/30 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold text-slate-800">Detail Transaksi</CardTitle>
            <CardDescription className="font-medium text-slate-400">Menampilkan {data?.orders.length} pesanan dalam periode ini.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-50">
                <tr>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tgl Transaksi</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">No. Order</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Pelanggan</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Total</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status Bayar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data?.orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-slate-400 font-medium">
                      Tidak ada transaksi ditemukan untuk periode ini.
                    </td>
                  </tr>
                ) : (
                  data?.orders.map((order) => (
                    <tr key={order.id} className="group hover:bg-slate-50/30 transition-colors">
                      <td className="px-8 py-5">
                        <span className="font-medium text-slate-600">
                          {new Date(order.createdAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="font-bold text-slate-900">{order.orderNumber}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="font-medium text-slate-600">{order.customer.name}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="font-bold text-[#0ddff2]">Rp {order.totalPrice.toLocaleString()}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                          order.payment?.status === "LUNAS" 
                            ? "bg-emerald-50 text-emerald-600" 
                            : "bg-amber-50 text-amber-600"
                        }`}>
                          {order.payment?.status || "BELUM BAYAR"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-section, .print-section * {
            visibility: visible;
          }
          .print-section {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
