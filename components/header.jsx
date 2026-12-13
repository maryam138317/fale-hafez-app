'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";
import { IoIosBook } from "react-icons/io";

export default function Header(){

    const path = usePathname();
    
    const href = path === '/' ? '/fal' : '/'

    return <div className="flex justify-between py-4 px-6">
            <Link href={href}>
            <div className="flex gap-1 items-center cursor-pointer">
                {path !== '/' ? (
                    <>
                        <FaArrowRight />
                        <span>
                         بازگشت به صفحه اصلی
                        </span>
                    </>
                ) : (
                    <>
                        <IoIosBook />
                        <span>
                            گرفتن فال حافظ
                        </span>
                    </>
                )}
                
            </div>
            </Link>
            <div>logo</div>
    </div>
}