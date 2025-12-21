"use client";
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-6 text-white text-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7c0a02] rounded-full blur-[120px] opacity-20" />

      <div className="z-10">
        <div className="mb-8 text-7xl drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">
          🍉
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#d4af37]">
          فال حافظ شب یلدا
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 max-w-lg mx-auto mb-12 leading-relaxed">
          در بلندترین شب سال، نیت کنید و با کلام حضرت حافظ همراه شوید
        </p>

        <Link href="/fal">
          <button className="bg-[#7c0a02] border-2 border-[#d4af37] text-[#d4af37] px-14 py-4 rounded-full font-bold text-2xl hover:bg-[#d4af37] hover:text-[#7c0a02] transition-all duration-500 shadow-[0_0_20px_rgba(124,10,2,0.4)]">
            نیت کنید و کلیک کنید
          </button>
        </Link>
      </div>

      <div className="absolute bottom-10 text-[#d4af37]/50 font-light">
        بر سر آنم که گر ز دست برآید...
      </div>
    </main>
  );
}