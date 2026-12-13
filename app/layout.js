import Header from "@/components/header";
import { vazirmatn, dirooz, diroozFd, iranNastaliq } from "../assets/fonts";
import "./globals.css";

export const metadata = {
  title: "فال حافظ شب یلدا",
  description: "گرفتن فال حافظ آنلاین برای شب یلدا با تعبیر کامل",
};

export default function RootLayout({ children }) {
  const fontVariables = [
    vazirmatn.variable,
    dirooz.variable,
    diroozFd.variable,
    iranNastaliq.variable,
  ].join(" ");

  return (
    <html lang="fa" dir="rtl" className={fontVariables}>
      <body className={`${vazirmatn.className} antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}