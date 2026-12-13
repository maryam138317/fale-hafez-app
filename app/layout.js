import Header from "@/components/header";
import "./globals.css";

export const metadata = {
  title: "فال حافظ شب یلدا",
  description: "گرفتن فال حافظ آنلاین برای شب یلدا با تعبیر کامل",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* Importing Vazirmatn from Google Fonts */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}