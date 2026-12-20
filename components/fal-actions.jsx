"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getRandomSlug } from "@/services/fal";

const OCCASION = " در شب یلدا";

export default function FalActions({ fal }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const handleNewFal = () => {
    let slug = getRandomSlug();
    while (slug === fal.slug) slug = getRandomSlug();
    router.push(`/fal/${slug}`);
  };

  const getCopyText = () => {
    const url = window.location.href;
    const text = `فال حافظ من${OCCASION}: «${fal.title}»\n\n${fal.verse
      .slice(0, 2)
      .join("\n")}\n\nتعبیر کامل را از لینک زیر ببین و تو هم برای خودت فال بگیر 👇`;
    return `${text}\n${url}`;
  };

  // Fallback for browsers/contexts where navigator.clipboard is unavailable (e.g. plain http)
  const legacyCopy = (value) => {
    const el = document.createElement("textarea");
    el.value = value;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  };

  const handleCopy = async () => {
    const value = getCopyText();
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      ok = legacyCopy(value);
    }
    if (!ok) return;
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2500);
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
        onClick={handleCopy}
        aria-live="polite"
        className="w-full sm:w-auto px-7 py-3 rounded-xl font-medium text-[#E9DA9F] border border-[#B7940A]/60 bg-[#540606]/60 hover:bg-[#B7940A]/15 hover:border-[#B7940A] active:scale-95 transition-all duration-200 cursor-pointer"
      >
        {copied ? "متن و لینک فال کپی شد ✓" : "کپی کردن فال"}
      </button>
    </div>
  );
}