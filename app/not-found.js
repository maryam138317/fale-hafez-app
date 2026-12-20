import Link from "next/link";

export const metadata = {
  title: "صفحه پیدا نشد | فال حافظ",
};

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="min-h-[calc(100vh-4.5rem)] bg-[#540606] text-[#E9DA9F] flex items-center justify-center p-4 sm:p-8 selection:bg-[#B7940A] selection:text-[#540606]"
    >
      {/* Frame (same as the other pages) */}
      <div className="w-full max-w-3xl rounded-3xl border-2 border-[#B7940A]/60 bg-[#3d0404]/70 p-2 sm:p-3 shadow-2xl shadow-black/60">
        <div className="rounded-2xl border border-[#B7940A]/30 px-5 py-12 sm:px-12 sm:py-16 text-center">
          <span className="inline-block text-sm sm:text-base text-[#B7940A] border border-[#B7940A]/40 rounded-full px-5 py-1 mb-4">
            خطای ۴۰۴
          </span>

          <h1 className="font-nastaliq text-5xl sm:text-7xl leading-loose text-[#E9DA9F] drop-shadow">
            این صفحه پیدا نشد
          </h1>

          <div aria-hidden="true" className="mt-2 mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-20 bg-linear-to-l from-[#B7940A] to-transparent" />
            <span className="w-2.5 h-2.5 rotate-45 border border-[#B7940A] bg-[#B7940A]/30" />
            <span className="h-px w-20 bg-linear-to-r from-[#B7940A] to-transparent" />
          </div>

          <p className="font-nastaliq text-2xl sm:text-3xl leading-[2.3] text-[#B7940A]">
            هر که این در گاه یافت، آن‌که گم شد، راه یافت
          </p>

          <p className="mx-auto mt-6 mb-10 max-w-md text-base sm:text-lg leading-9 text-[#E9DA9F]/90">
            آدرسی که وارد کرده‌ای وجود ندارد یا این فال حذف شده است. به صفحه اصلی برگرد و دوباره نیت کن.
          </p>

          <Link
            href="/"
            className="inline-block px-10 py-3 rounded-xl text-lg font-bold text-[#540606] bg-[#B7940A] hover:bg-[#cca60c] active:scale-95 transition-all duration-200 shadow-lg shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9DA9F]"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}