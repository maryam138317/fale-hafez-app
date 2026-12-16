"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getRandomSlug } from "@/services/fal";

const OCCASION = " در شب یلدا";

export default function FalActions({ fal }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleNewFal = () => {
    let slug = getRandomSlug();
    while (slug === fal.slug) slug = getRandomSlug();
    router.push(`/fal/${slug}`);
  };

  const getShareData = () => {
    const url = window.location.href;
    const text = `فال حافظ من${OCCASION}: «${fal.title}»\n\n${fal.verse
      .slice(0, 2)
      .join("\n")}\n\nتعبیر کامل را از لینک زیر ببین و تو هم برای خودت فال بگیر 👇`;
    return { url, text, full: `${text}\n${url}`, title: `فال حافظ - ${fal.title}` };
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getShareData().full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
    setMenuOpen(false);
  };

  const handleShare = async () => {

    if (typeof navigator.share === "function") {
      const { title, text, url } = getShareData();
      try {
        await navigator.share({ title, text, url });
      } catch (err) {
        if (err?.name === "AbortError") return;
        setMenuOpen(true);
      }
      return;
    }

    setMenuOpen((open) => !open);
  };

  const { url, text, full } =
    typeof window === "undefined" ? { url: "", text: "", full: "" } : getShareData();
  const enc = encodeURIComponent;

  const targets = menuOpen
    ? [
        { name: "تلگرام", href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}` },
        { name: "واتس‌اپ", href: `https://wa.me/?text=${enc(full)}` },
        {
          name: "ایکس (توییتر)",
          href: `https://twitter.com/intent/tweet?text=${enc(`فال حافظ من${OCCASION}: «${fal.title}»`)}&url=${enc(url)}`,
        },
        {
          name: "ایمیل",
          href: `mailto:?subject=${enc(`فال حافظ - ${fal.title}`)}&body=${enc(full)}`,
        },
      ]
    : [];

  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={handleNewFal}
        className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-[#540606] bg-[#B7940A] hover:bg-[#cca60c] active:scale-95 transition-all duration-200 shadow-lg shadow-black/30 cursor-pointer"
      >
        گرفتن فال جدید
      </button>

      <div ref={wrapRef} className="relative w-full sm:w-auto">
        <button
          onClick={handleShare}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="w-full sm:w-auto px-7 py-3 rounded-xl font-medium text-[#E9DA9F] border border-[#B7940A]/60 bg-[#540606]/60 hover:bg-[#B7940A]/15 hover:border-[#B7940A] active:scale-95 transition-all duration-200 cursor-pointer"
        >
          {copied ? "لینک و متن فال کپی شد ✓" : "اشتراک‌گذاری فال"}
        </button>

        {menuOpen && (
          <div
            role="menu"
            className="absolute bottom-full mb-2 start-0 sm:start-auto sm:end-0 z-10 w-full sm:w-56 overflow-hidden rounded-xl border border-[#B7940A]/60 bg-[#3d0404] shadow-2xl shadow-black/60"
          >
            {targets.map((t) => (
              <a
                key={t.name}
                role="menuitem"
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="block px-5 py-3 text-sm text-[#E9DA9F] hover:bg-[#B7940A]/20 transition-colors"
              >
                {t.name}
              </a>
            ))}
            <button
              role="menuitem"
              onClick={copyToClipboard}
              className="block w-full text-start px-5 py-3 text-sm text-[#B7940A] border-t border-[#B7940A]/30 hover:bg-[#B7940A]/20 transition-colors cursor-pointer"
            >
              کپی لینک و متن
            </button>
          </div>
        )}
      </div>
    </div>
  );
}