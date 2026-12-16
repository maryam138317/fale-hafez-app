"use client";
import { useRouter } from "next/navigation";
import { getRandomSlug } from "@/services/fal";

function Divider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3">
      <span className="h-px w-20 bg-linear-to-l from-[#B7940A] to-transparent" />
      <span className="w-2.5 h-2.5 rotate-45 border border-[#B7940A] bg-[#B7940A]/30" />
      <span className="h-px w-20 bg-linear-to-r from-[#B7940A] to-transparent" />
    </div>
  );
}

function WatermelonMark() {
  return (
    <svg viewBox="0 0 120 84" className="w-20 sm:w-24" fill="none" aria-hidden="true">
      {/* rind */}
      <path d="M8 22A52 52 0 0 0 112 22Z" stroke="#B7940A" strokeWidth="2.5" strokeLinejoin="round" />
      {/* flesh */}
      <path d="M16 22A44 44 0 0 0 104 22Z" fill="#E9DA9F" fillOpacity="0.12" stroke="#B7940A" strokeOpacity="0.6" strokeWidth="1.5" strokeLinejoin="round" />
      {/* seeds */}
      <g fill="#E9DA9F">
        <ellipse cx="36" cy="37" rx="2.3" ry="4.2" transform="rotate(57 36 37)" />
        <ellipse cx="84" cy="37" rx="2.3" ry="4.2" transform="rotate(-57 84 37)" />
        <ellipse cx="60" cy="48" rx="2.3" ry="4.2" />
        <ellipse cx="47" cy="58" rx="2.3" ry="4.2" transform="rotate(17 47 58)" />
        <ellipse cx="73" cy="58" rx="2.3" ry="4.2" transform="rotate(-17 73 58)" />
      </g>
      {/* sparkle */}
      <path d="M60 2l2.2 5.3L67.5 9.5 62.2 11.7 60 17l-2.2-5.3L52.5 9.5l5.3-2.2z" fill="#B7940A" />
    </svg>
  );
}

export default function Home() {
  const router = useRouter();

  return (
    <main
      dir="rtl"
      className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden bg-[#540606] text-[#E9DA9F] flex items-center justify-center p-4 sm:p-8 selection:bg-[#B7940A] selection:text-[#540606]"
    >
      {/* Soft gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-140 rounded-full bg-[#B7940A] opacity-15 blur-[140px]"
      />

      <div className="relative w-full max-w-3xl rounded-3xl border-2 border-[#B7940A]/60 bg-[#3d0404]/70 p-2 sm:p-3 shadow-2xl shadow-black/60">
        <div className="rounded-2xl border border-[#B7940A]/30 px-5 py-12 sm:px-12 sm:py-16 text-center">
          <div className="mx-auto mb-6 flex size-28 sm:size-32 items-center justify-center rounded-full border border-[#B7940A]/50 bg-[#B7940A]/10">
            <WatermelonMark />
          </div>

          <h1 className="font-nastaliq text-5xl sm:text-7xl leading-loose text-[#E9DA9F] drop-shadow">
            فال حافظ شب یلدا
          </h1>

          <div className="mt-2 mb-6">
            <Divider />
          </div>

          <p className="mx-auto mb-10 max-w-lg text-lg sm:text-xl leading-9 text-[#E9DA9F]/90">
            در بلندترین شب سال، نیت کنید و با کلام حضرت حافظ همراه شوید
          </p>

          <button
            onClick={() => router.push(`/fal/${getRandomSlug()}`)}
            className="px-12 py-4 rounded-xl text-xl font-bold text-[#540606] bg-[#B7940A] hover:bg-[#cca60c] active:scale-95 transition-all duration-200 shadow-lg shadow-black/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9DA9F]"
          >
            نیت کنید و کلیک کنید
          </button>

          <p className="mt-12 font-nastaliq text-2xl sm:text-3xl leading-loose text-[#B7940A]">
            بر سر آنم که گر ز دست برآید…
          </p>
        </div>
      </div>
    </main>
  );
}