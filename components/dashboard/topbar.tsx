"use client";

import { Bell, Search, User, LogOut, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export function Topbar() {
  const { data: session } = useSession();

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-6 flex items-center justify-between">
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0ddff2] transition-colors" />
          <Input 
            type="search" 
            placeholder="Cari sesuatu..." 
            className="pl-10 bg-slate-50 border-slate-100 focus-visible:ring-1 focus-visible:ring-[#0ddff2] rounded-xl"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#0ddff2] rounded-full border-2 border-white shadow-[0_0_8px_rgba(13,223,242,0.6)]"></span>
        </Button>

        <div className="h-6 w-px bg-slate-200 mx-2"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 px-2 hover:bg-slate-50 rounded-xl transition-all">
              <div className="w-8 h-8 rounded-full bg-[#0ddff2]/10 border border-[#0ddff2]/20 flex items-center justify-center text-[#0ddff2] font-bold">
                {session?.user?.name?.[0]?.toUpperCase() || <User className="w-4 h-4" />}
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-sm font-bold leading-none text-slate-900">
                  {session?.user?.name || "Pengguna"}
                </p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">
                  {session?.user?.email?.split('@')[0] || "ADMIN"}
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl border-slate-100 shadow-xl p-2">
            <DropdownMenuLabel className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              Akun Saya
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-50" />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="cursor-pointer rounded-xl p-3 focus:bg-slate-50 transition-colors flex items-center">
                <Settings className="mr-3 h-4 w-4 text-slate-400" />
                <span className="font-medium text-slate-900">Pengaturan</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="cursor-pointer rounded-xl p-3 focus:bg-red-50 text-red-500 transition-colors mt-1" 
              onClick={() => signOut()}
            >
              <LogOut className="mr-3 h-4 w-4" />
              <span className="font-bold">Keluar Aplikasi</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
