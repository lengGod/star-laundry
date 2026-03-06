import { prisma } from "@/lib/prisma";
import { Users, ShoppingBag, Tags, TrendingUp, Calendar, ArrowUpRight, Sparkles, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const totalCustomers = await prisma.customer.count();
  const totalOrders = await prisma.order.count();
  const totalServices = await prisma.service.count();

  const stats = [
    {
      title: "Total Pelanggan",
      value: totalCustomers.toString(),
      icon: Users,
      trend: "+12%",
      colorClass: "bg-[#0ddff2]/10 text-[#0ddff2]"
    },
    {
      title: "Pesanan Aktif",
      value: totalOrders.toString(),
      icon: ShoppingBag,
      trend: "+5%",
      colorClass: "bg-orange-50 text-orange-500"
    },
    {
      title: "Total Layanan",
      value: totalServices.toString(),
      icon: Tags,
      trend: "Stabil",
      colorClass: "bg-purple-50 text-purple-500"
    },
    {
      title: "Pendapatan Bulan Ini",
      value: "Rp 12.5M",
      icon: TrendingUp,
      trend: "+8%",
      colorClass: "bg-emerald-50 text-emerald-500"
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ddff2]/10 border border-[#0ddff2]/20 text-[#0ddff2] text-xs font-bold mb-3">
            <Sparkles className="w-3 h-3" />
            Ringkasan Performa
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-2 flex items-center gap-2 font-medium">
            <Calendar className="w-4 h-4 text-[#0ddff2]" />
            Selamat datang kembali! Berikut adalah statistik hari ini.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-right px-4 border-r border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Hari ini</p>
            <p className="text-sm font-bold text-slate-900 mt-1">{new Date().toLocaleDateString('id-ID', { dateStyle: 'medium' })}</p>
          </div>
          <Button className="bg-[#0ddff2] text-slate-900 hover:opacity-90 font-bold rounded-xl h-12 px-6 border-none shadow-[0_4px_14px_rgba(13,223,242,0.39)] transition-all">
            <Plus className="w-4 h-4 mr-2" />
            Pesanan Baru
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl group">
            <CardContent className="p-7">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-2xl ${stat.colorClass} group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="flex items-center text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-tighter">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" />
                  {stat.trend}
                </span>
              </div>
              <div className="mt-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.title}</p>
                <h3 className="text-3xl font-black text-slate-900 mt-1 tracking-tight">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-8 pb-4">
            <div className="space-y-1">
              <CardTitle className="text-2xl font-black">Pesanan Terbaru</CardTitle>
              <CardDescription className="font-medium">Ada 12 pesanan dalam antrean proses.</CardDescription>
            </div>
            <Button variant="ghost" className="text-[#0ddff2] font-bold hover:bg-[#0ddff2]/10 rounded-xl">Lihat Semua</Button>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-5 border border-slate-50 rounded-2xl hover:bg-slate-50 transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-[#0ddff2]/20 group-hover:text-[#0ddff2] transition-colors">
                      #{1020 + i}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg">Pelanggan Ke-{i}</p>
                      <p className="text-sm text-slate-500 font-medium">Cuci & Setrika • 5kg</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-slate-900 text-lg">Rp 35.000</p>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-orange-100 text-orange-600 mt-1">
                      Proses
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-2xl font-black">Aksi Cepat</CardTitle>
            <CardDescription className="font-medium">Kelola operasional harian.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-4 grid grid-cols-1 gap-4">
            <Button className="flex items-center justify-start gap-4 p-8 rounded-2xl bg-[#0ddff2] text-slate-900 hover:opacity-90 transition-all border-none group shadow-lg shadow-[#0ddff2]/20">
              <div className="w-10 h-10 rounded-xl bg-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="font-black text-lg">Pesanan Baru</span>
            </Button>
            
            <Button variant="outline" className="flex items-center justify-start gap-4 p-8 rounded-2xl border-2 border-slate-100 hover:border-[#0ddff2] hover:bg-white text-slate-700 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-[#0ddff2]/10 group-hover:text-[#0ddff2] flex items-center justify-center transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg">Tambah Pelanggan</span>
            </Button>

            <Button variant="outline" className="flex items-center justify-start gap-4 p-8 rounded-2xl border-2 border-slate-100 hover:border-[#0ddff2] hover:bg-white text-slate-700 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-[#0ddff2]/10 group-hover:text-[#0ddff2] flex items-center justify-center transition-colors">
                <Tags className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg">Kelola Layanan</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
