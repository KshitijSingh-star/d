import Link from 'next/link';
import { Radio, ShieldCheck, HeartHandshake } from 'lucide-react';
import { STREAMER_CONFIG } from '@/lib/config';

export const Navbar = () => {
  return (
    <nav className="w-full border-b border-white/10 glass-panel sticky top-0 z-50 px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-white tracking-wide text-base leading-none flex items-center gap-1.5">
              {STREAMER_CONFIG.channelName}
              <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-ping" />
            </h1>
            <span className="text-xs text-slate-400 font-medium">UPI Superchat & Support</span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link 
            href="/" 
            className="flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition"
          >
            <HeartHandshake className="w-4 h-4 text-pink-400" />
            <span>Donate</span>
          </Link>
          <Link 
            href="/admin/dashboard" 
            className="flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-200 hover:bg-indigo-600/50 transition"
          >
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};
