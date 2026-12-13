import localFont from "next/font/local";
import { Vazirmatn } from "next/font/google";

export const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const dirooz = localFont({
  src: "./fonts/Dirooz.woff2",
  variable: "--font-dirooz",
  display: "swap",
});

export const diroozFd = localFont({
  src: "./fonts/Dirooz-FD-WOL.woff2",
  variable: "--font-dirooz-fd",
  display: "swap",
});

export const iranNastaliq = localFont({
  src: "./fonts/IranNastaliq.ttf",
  variable: "--font-nastaliq",
  display: "swap",
});