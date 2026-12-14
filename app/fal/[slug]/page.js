import { getFalBySlug } from "@/services/fal";
import FalActions from "@/components/fal-actions";

export default async function FalPage({ params }) {
  const { slug } = await params;
  const data = getFalBySlug(slug);
  const number = Number(data.id).toLocaleString("fa-IR", { useGrouping: false });

  return (
    <main
      dir="rtl"
      className="min-h-[calc(100vh-4.5rem)] bg-[#540606] text-[#E9DA9F] flex items-center justify-center p-4 sm:p-8 selection:bg-[#B7940A] selection:text-[#540606]"
    >
      {/* Decorative Outer Frame */}
      <div className="w-full max-w-4xl rounded-3xl border-2 border-[#B7940A]/60 bg-[#3d0404]/70 p-2 sm:p-3 shadow-2xl shadow-black/60">
        {/* Inner Gold Hairline Border */}
        <div className="rounded-2xl border border-[#B7940A]/30 px-4 py-8 sm:px-10 sm:py-10">

          {/* Header & Title */}
          <header className="text-center mb-8">
            <span className="inline-block text-sm sm:text-base text-[#B7940A] border border-[#B7940A]/40 rounded-full px-5 py-1 mb-4">
              غزل شمارهٔ {number}
            </span>
            <h1 className="font-nastaliq text-4xl sm:text-6xl leading-[2] sm:leading-[2] text-[#E9DA9F] drop-shadow">
              {data.title}
            </h1>
            <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-20 bg-linear-to-l from-[#B7940A] to-transparent" />
              <span className="w-2.5 h-2.5 rotate-45 border border-[#B7940A] bg-[#B7940A]/30" />
              <span className="h-px w-20 bg-linear-to-r from-[#B7940A] to-transparent" />
            </div>
          </header>

          {/* Poem Verses (2 Mesra per row on desktop) */}
          <section
            aria-label="شعر حافظ"
            className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 py-6 px-3 sm:px-8 rounded-2xl bg-[#540606]/60 border border-[#B7940A]/25 text-center"
          >
            {data.verse.map((line, index) => (
              <p
                key={index}
                className="font-nastaliq text-2xl sm:text-3xl leading-[2.3] sm:leading-[2.3] text-[#E9DA9F]"
              >
                {line}
              </p>
            ))}
          </section>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#B7940A]/30" />
            <h2 className="font-nastaliq text-3xl sm:text-4xl leading-[2] sm:leading-[2] text-[#B7940A]">
              تعبیر فال شما
            </h2>
            <div className="h-px flex-1 bg-[#B7940A]/30" />
          </div>

          {/* Description / Interpretation */}
          <section
            aria-label="تعبیر فال"
            className="rounded-2xl bg-[#E9DA9F]/6 border border-[#B7940A]/25 p-5 sm:p-8"
          >
            <p className="text-base sm:text-lg leading-9 sm:leading-9 text-[#E9DA9F]/95 text-justify">
              {data.description}
            </p>
          </section>

          {/* Action Buttons */}
          <FalActions fal={data} />
        </div>
      </div>
    </main>
  );
}