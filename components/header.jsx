'use client';
import { getRandomSlug } from "@/services/fal";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";
import { IoIosBook } from "react-icons/io";

function LogoMark() {
    return (
        <svg viewBox="0 0 48 48" className="size-11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="30" height="30" rx="2" />
            <rect x="9" y="9" width="30" height="30" rx="2" transform="rotate(45 24 24)" />
            <path d="M24 19c-3-2.5-7-2.5-10-1v12c3-1.500 7-1.500 10 1 3-2.500 7-2.500 10-1V18c-3-1.500-7-1.500-10 1zm0 0v12" />
        </svg>
    );
}

export default function Header() {
    const path = usePathname();
    const isHome = path === '/';
    const router = useRouter();
    const buttonClass = "flex items-center gap-2 rounded-full border border-[#B7940A]/60 px-4 py-2 text-sm cursor-pointer transition-colors hover:bg-[#B7940A] hover:text-[#540606] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9DA9F]";

    return (
        <header dir="rtl" className="flex h-18 items-center justify-between gap-4 border-b border-[#B7940A]/30 bg-[#540606] px-4 sm:px-8 text-[#E9DA9F]">
            <Link href="/" aria-label="فال حافظ، صفحهٔ اصلی" className="flex items-center gap-3">
                <span className="text-[#B7940A]"><LogoMark /></span>
                <span className="font-nastaliq text-2xl sm:text-3xl leading-loose sm:leading-loose">فال حافظ</span>
            </Link>

            {isHome ? (
                <button type="button" className={buttonClass} onClick={() => router.push(`/fal/${getRandomSlug()}`)}>
                    <IoIosBook aria-hidden="true" />
                    <span>گرفتن فال</span>
                </button>
            ) : (
                <Link href="/" className={buttonClass}>
                    <FaArrowRight aria-hidden="true" />
                    <span>بازگشت به خانه</span>
                </Link>
            )}
        </header>
    );
}