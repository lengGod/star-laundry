import Link from "next/link";
import { 
  Sparkles, 
  Rocket, 
  CheckCircle2, 
  ArrowRight, 
  Check, 
  Weight, 
  Shirt, 
  Baby, 
  Timer, 
  Zap, 
  Leaf, 
  Star, 
  MapPin, 
  Clock, 
  Smartphone, 
  Send,
  Menu,
  Footprints
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8] text-slate-900 font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-[#f5f8f8]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="text-[#0ddff2] w-8 h-8" />
              <h1 className="text-xl font-bold tracking-tight">Star Laundry</h1>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#layanan" className="text-sm font-medium hover:text-[#0ddff2] transition-colors">Layanan</Link>
              <Link href="#keunggulan" className="text-sm font-medium hover:text-[#0ddff2] transition-colors">Keunggulan</Link>
              <Link href="#testimoni" className="text-sm font-medium hover:text-[#0ddff2] transition-colors">Testimoni</Link>
              <Link href="#kontak" className="text-sm font-medium hover:text-[#0ddff2] transition-colors">Kontak</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button className="bg-[#0ddff2] text-slate-900 px-5 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-all flex items-center gap-2 border-none">
                  <Rocket className="w-4 h-4" />
                  Pesan Sekarang
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ddff2]/10 border border-[#0ddff2]/20 text-[#0ddff2] text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  Laundry No. 1 di Kota Anda
                </div>
                <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.1]">
                  Cucian Bersih,<br/>
                  <span className="text-[#0ddff2]">Hidup Lebih Happy</span>
                </h1>
                <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
                  Solusi laundry modern untuk pakaian kesayangan Anda. Cepat, bersih, dan wangi sepanjang hari dengan teknologi pembersihan terkini.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link href="/register" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full bg-[#0ddff2] text-slate-900 px-8 py-7 rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 border-none">
                      Pesan Sekarang
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="#layanan" className="w-full sm:w-auto">
                    <Button variant="outline" size="lg" className="w-full border-slate-300 px-8 py-7 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors">
                      Lihat Harga
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex-1 w-full max-w-2xl">
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute inset-0 bg-[#0ddff2]/10 mix-blend-multiply"></div>
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Modern laundry room" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkSQpa3oQ1PmQF1XPHwHfmJFKqbazWU6eymT8T2_1t4T_b9quO5fsg6HVi7iOouA7ddwBylrfA_p3Ki87LP67_CE3rEQlS7StVcqn7hr7p5Jw9hHvrTpQz_aRrPRyCuxM9MgM_WlqTsXo-Lou0RmiwKby74CoS_qN6OGSWHk4zdxxhzIbeS-huern4hewiimAVEOI-2fMZIX0wqa8HxlLpuOpGmv9a8skiVFcTv90-ZSLkSt-Wy21jKdq4KNvYfIS4Fc-90_xjpc2l"
                  />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-white/20">
                    <div className="w-12 h-12 rounded-full bg-[#0ddff2] flex items-center justify-center">
                      <Check className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold">Selesai dalam 24 Jam</p>
                      <p className="text-sm opacity-70">Layanan ekspres tersedia setiap hari</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section (Catalog) */}
        <section className="py-20 bg-slate-50" id="layanan">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Layanan Kami</h2>
              <p className="text-slate-600">Pilih layanan yang sesuai dengan kebutuhan perawatan pakaian dan barang berharga Anda.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Cuci Kiloan */}
              <div className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-[#0ddff2]/10 text-[#0ddff2] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Weight className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Cuci Kiloan</h3>
                <p className="text-[#0ddff2] font-bold text-lg mb-4">Mulai Rp 7.000/kg</p>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">Pilihan tepat untuk pakaian sehari-hari. Tersedia layanan Reguler (2-3 hari) & Ekspres (6-12 jam).</p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Cuci & Kering</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Setrika Rapi</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Parfum Premium</li>
                </ul>
                <Button variant="outline" className="w-full py-6 rounded-lg border-2 border-[#0ddff2] text-slate-900 font-bold hover:bg-[#0ddff2] transition-colors">Pilih</Button>
              </div>

              {/* Cuci Satuan */}
              <div className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-[#0ddff2]/10 text-[#0ddff2] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shirt className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Cuci Satuan</h3>
                <p className="text-[#0ddff2] font-bold text-lg mb-4">Mulai Rp 15.000/pcs</p>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">Perawatan khusus untuk Jas, Gaun, Jaket, dan pakaian dengan bahan sensitif lainnya.</p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Dry Cleaning</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Spot Removal</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Packing Gantungan</li>
                </ul>
                <Button variant="outline" className="w-full py-6 rounded-lg border-2 border-[#0ddff2] text-slate-900 font-bold hover:bg-[#0ddff2] transition-colors">Pilih</Button>
              </div>

              {/* Sepatu & Tas */}
              <div className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-[#0ddff2]/10 text-[#0ddff2] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Footprints className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Sepatu & Tas</h3>
                <p className="text-[#0ddff2] font-bold text-lg mb-4">Mulai Rp 30.000/psg</p>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">Deep cleaning untuk koleksi sepatu (Sneakers, Leather) dan tas kesayangan Anda agar tampak baru.</p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Deep Cleaning</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Unyellowing</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Anti-Bakteri</li>
                </ul>
                <Button variant="outline" className="w-full py-6 rounded-lg border-2 border-[#0ddff2] text-slate-900 font-bold hover:bg-[#0ddff2] transition-colors">Pilih</Button>
              </div>

              {/* Karpet & Bayi */}
              <div className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-[#0ddff2]/10 text-[#0ddff2] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Baby className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Karpet & Bayi</h3>
                <p className="text-[#0ddff2] font-bold text-lg mb-4">Mulai Rp 50.000/item</p>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">Layanan higienis untuk Karpet, Stroller, dan perlengkapan bayi dengan deterjen khusus.</p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Sterilisasi UV</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Deterjen Non-Alergi</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="text-[#0ddff2] w-4 h-4" /> Vacuum Tungau</li>
                </ul>
                <Button variant="outline" className="w-full py-6 rounded-lg border-2 border-[#0ddff2] text-slate-900 font-bold hover:bg-[#0ddff2] transition-colors">Pilih</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 overflow-hidden" id="keunggulan">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1">
                <h2 className="text-4xl font-bold mb-8 leading-tight">Mengapa Memilih <span className="text-[#0ddff2]">Star Laundry</span>?</h2>
                <div className="grid gap-8">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0ddff2] flex items-center justify-center text-slate-900">
                      <Timer className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">Kilat & Tepat Waktu</h4>
                      <p className="text-slate-500">Kami menghargai waktu Anda. Layanan ekspres kami menjamin cucian bersih dalam hitungan jam.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0ddff2] flex items-center justify-center text-slate-900">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">Hasil Bersih Maksimal</h4>
                      <p className="text-slate-500">Teknik pembersihan profesional yang efektif menghilangkan noda membandel tanpa merusak kain.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0ddff2] flex items-center justify-center text-slate-900">
                      <Leaf className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">Ramah Lingkungan</h4>
                      <p className="text-slate-500">Menggunakan deterjen biodegradable yang aman untuk kulit sensitif dan menjaga kelestarian alam.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#0ddff2]/20 rounded-full blur-3xl"></div>
                <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                  <img 
                    className="rounded-2xl w-full" 
                    alt="Clean clothes neatly folded" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCByqPoCHcFmd_hG_QQsLuirdMIacQYRxeXvgXIAwkRM30MFbwE7S_UV75nrU4Gr92pc_e4Z1XsupPU20bbDoeEpcEQr1wzIyq36haYsa6HI1v84rOwkf-gN8M2rbjqUzSXMdMrQ4-o5JeW5m_OPiFf7CkPvrsWt2J-zyNqR6vOG-DQJNYWEr7p3EsNAFxQMU2XQSjnKJkVtVRJVuMKvHlGQW_-WW2bgy5RWeDnyFda3tX4k5fgG4mW_JjyHr5sbfZ1bB3GLWiI1MPl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-[#0ddff2]/5" id="testimoni">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-16">Apa Kata Pelanggan Kami?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Andini Putri",
                  role: "Ibu Rumah Tangga",
                  content: "Layanannya sangat cepat! Saya pesan layanan ekspres pagi hari, sorenya baju sudah diantar bersih dan wangi.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAisrChdxSDrBSgYtM3hYtekExFzMXRRAB8GqxCHnwu2XSLt2b4d1-v6A_CtVEGZZq9rGPhhcox-ceeRBaWvAA_reDnYfikdvx7roEHYo6ue6HBGtPoRV2ivkhzbmNlng8OFJuR7GGUrhlp_Q8Vyu6ImWV4i6-ZFSWkwgGYvxqxqaPKPUud8mFRDN8-dPHy7IIjNmdpOHfpFO9eDgHTTJfMVJpZVbFko_iY6Ed-pAxbeOlB8-JaE54ZtKzzXVRO2WE67rBFdAswJyGF"
                },
                {
                  name: "Budi Santoso",
                  role: "Karyawan Swasta",
                  content: "Sangat puas dengan layanan cuci sepatunya. Sneakers saya yang tadinya kotor banget jadi seperti baru lagi!",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrFC3wjnadMQypdPiMBqHUuUwxgijpXNnn24FQHMe5xCLXJVvt13c1uNPIxVWEzWyhx56mB8c0YeI0yOD1tSYp2cytmmvqgl0e4RiysmtpaXVMshM35byTTY5JPXwTdpjslikAG63bZUYsphw73i9oKEa9MXXLt55ZVXq-MpAlq_bUXBfELSI5AcPVtfEewfqR1RJJ7NhiXS8tPc-FRIkfZ1kPhNjfSPdvekpAa5QQgP6H0E4RZUyr1X1ib_kcpFBD_xAMm7Nzrrnd"
                },
                {
                  name: "Santi Wijaya",
                  role: "Mahasiswi",
                  content: "Paling suka sama wanginya, awet banget meskipun sudah disimpan lama di lemari. Harganya juga sangat bersaing.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsTk-hMjcYQURFOKrYNAdBFZ40HNbe0EN7JwGu2vcXBNvR1vB3CBwam-Y4k_6riRRM9pFJzMhY8jbr7k23iIXWhiIB7vuYtyEf0ov5v3r6riH7A1MVcAdIZ3sZqwo4WXdUe3f_6VLPrFRr4iaZZjTOBLAFGO_H3HAFcc_DyMFcy2RrMtrqJPivTGzFk7osAjKYdiHhf1wMS32hukLdwM_A0FvIsBHhIJd7L-Kky7X4LeZagiQrVUvj-DXCjJEpBHC8VcUA0c2DquHr"
                }
              ].map((testi, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex text-yellow-400 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-slate-600 mb-6 italic">"{testi.content}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                      <img className="w-full h-full object-cover" src={testi.img} alt={testi.name} />
                    </div>
                    <div>
                      <p className="font-bold">{testi.name}</p>
                      <p className="text-xs text-slate-500">{testi.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20" id="kontak">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Kunjungi Kami</h2>
                  <p className="text-slate-600">Hubungi kami melalui WhatsApp atau kunjungi outlet kami secara langsung.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <MapPin className="text-[#0ddff2] w-6 h-6" />
                    <div>
                      <p className="font-bold">Alamat Utama</p>
                      <p className="text-slate-500">Jl. Bintang Terang No. 88, Kota Modern, 12345</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <Clock className="text-[#0ddff2] w-6 h-6" />
                    <div>
                      <p className="font-bold">Jam Operasional</p>
                      <p className="text-slate-500">Senin - Minggu: 07.00 - 21.00 WIB</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <Smartphone className="text-[#0ddff2] w-6 h-6" />
                    <div>
                      <p className="font-bold">WhatsApp</p>
                      <p className="text-slate-500">+62 812-3456-7890</p>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-[#25D366] text-white p-8 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:opacity-90 border-none">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
                  Chat WhatsApp Sekarang
                </Button>
              </div>
              <div className="h-[500px] w-full bg-slate-200 rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative">
                <img className="w-full h-full object-cover grayscale contrast-125 opacity-70" alt="Map view" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMWFYrb4zGcs8M-QLsowLRlewOW5v_eUpmqIDiyPbrwdfoAQ_6dZYF6nODfBcECSk5QuQFH4SKUDy6CpApI9CWUsq-d21hbrOn2wFxa2UwNPeKZXzzEnIBO5Z5To351AddLwESCDqYA6XoSzmC9TU-s5gXlQzeBB6OIH8yAJGTNElfLNkNCG2AOLdEB4L4o27dgZEI7_L4ipHKIH21gkpWBRhM7q_Ps_3m4Xl7JOubCcYqAs68LpH9mNvKTaRyelbqgI9hQ-4SPDKU"/>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-[#0ddff2] text-slate-900 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
                    <MapPin className="w-6 h-6" />
                    <span className="font-bold">Star Laundry Disini!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="text-[#0ddff2] w-6 h-6" />
                <h2 className="text-xl font-bold tracking-tight">Star Laundry</h2>
              </div>
              <p className="text-sm leading-relaxed">Penyedia jasa laundry terpercaya dengan teknologi modern dan layanan sepenuh hati untuk kebersihan maksimal.</p>
              <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#0ddff2] hover:text-slate-900 transition-colors cursor-pointer">
                    <Send className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Layanan Cepat</h4>
              <ul className="space-y-4 text-sm">
                <li><Link href="#" className="hover:text-[#0ddff2]">Cuci Kiloan Ekspres</Link></li>
                <li><Link href="#" className="hover:text-[#0ddff2]">Dry Cleaning Jas</Link></li>
                <li><Link href="#" className="hover:text-[#0ddff2]">Perawatan Sepatu</Link></li>
                <li><Link href="#" className="hover:text-[#0ddff2]">Layanan Antar Jemput</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Informasi</h4>
              <ul className="space-y-4 text-sm">
                <li><Link href="#" className="hover:text-[#0ddff2]">Tentang Kami</Link></li>
                <li><Link href="#" className="hover:text-[#0ddff2]">Daftar Harga</Link></li>
                <li><Link href="#" className="hover:text-[#0ddff2]">Ketentuan Layanan</Link></li>
                <li><Link href="#" className="hover:text-[#0ddff2]">Kebijakan Privasi</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Newsletter</h4>
              <p className="text-sm mb-4">Dapatkan info promo menarik setiap minggunya.</p>
              <div className="flex gap-2">
                <input className="bg-slate-800 border-none rounded-lg text-sm flex-1 p-3 text-white focus:ring-1 focus:ring-[#0ddff2]" placeholder="Email Anda" type="email"/>
                <Button className="bg-[#0ddff2] text-slate-900 p-3 rounded-lg border-none">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="text-center text-xs opacity-50">
            © {new Date().getFullYear()} Star Laundry. All Rights Reserved. Clean with love.
          </div>
        </div>
      </footer>
    </div>
  );
}
