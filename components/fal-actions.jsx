"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getRandomFal } from "@/services/fal";

export default function FalActions({ fal }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleNewFal = () => {
    let nextFal = getRandomFal();
    // Avoid picking the exact same Fal twice in a row
    while (nextFal.slug === fal.slug) {
      nextFal = getRandomFal();
    }
    router.push(`/fal/${nextFal.slug}`); // Adjust path if your route is different
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = `فال حافظ من: ${fal.title}\n\n${fal.verse.slice(0, 2).join("\n")}\n\nتعبیر: ${fal.description}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `فال حافظ - ${fal.title}`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard if user cancels or share fails
      }
    }

    await navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={handleNewFal}
        className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-[#540606] bg-[#B7940A] hover:bg-[#cca60c] active:scale-95 transition-all duration-200 shadow-lg shadow-black/30 cursor-pointer"
      >
        گرفتن فال جدید
      </button>

      <button
        onClick={handleShare}
        className="w-full sm:w-auto px-7 py-3 rounded-xl font-medium text-[#E9DA9F] border border-[#B7940A]/60 bg-[#540606]/60 hover:bg-[#B7940A]/15 hover:border-[#B7940A] active:scale-95 transition-all duration-200 cursor-pointer"
      >
        {copied ? "لینک و متن فال کپی شد ✓" : "اشتراک‌گذاری فال"}
      </button>
    </div>
  );
}