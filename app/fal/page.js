"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FalPage() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

 

  function fetchFal(){
    return fetch('https://hafez-dxle.onrender.com/fal')
      .then(response => response.json())
      .then(json => {
        setLoading(false)
        setData(json)
        console.log(json);
        
      })
  }

  useEffect(() => {
    fetchFal();
  }, []);

  // Prepare the text for sharing
  const getShareText = () => {
    if (!data) return "";
    return `فال حافظ من در شب یلدا:\n\n${data.title}\n\nتعبیر:\n${data.interpreter}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  
  return (
    <div className="min-h-screen bg-[#1a0505] p-4 md:p-10 flex flex-col items-center">
      
      {/* دکمه‌های ناوبری */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-6">
        <Link href="/" className="text-[#d4af37] text-lg hover:text-white transition-colors">
          ← بازگشت به خانه
        </Link>
        <button 
          onClick={fetchFal}
          className="bg-[#d4af37] text-[#1a0505] px-6 py-2 rounded-full font-bold hover:bg-[#f3cf65] transition-all"
        >
          فال مجدد
        </button>
      </div>

      {loading ? (
        <div className="mt-32 text-center">
          <div className="w-16 h-16 border-4 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin mx-auto"></div>
          <p className="text-[#d4af37] mt-6 text-xl animate-pulse font-nastaliq">در حال گشودن دیوان حافظ...</p>
        </div>
      ) : (
        <div className="w-full max-w-2xl animate-in fade-in duration-1000">
          {/* کارت با ظاهر کاغذ قدیمی */}
          <div 
            className="shadow-2xl rounded-sm border-12 border-double border-[#d4af37] relative"
            style={{ 
              backgroundImage: `url('https://www.transparenttextures.com/patterns/old-map.png')`,
              backgroundColor: '#f4ecd8' 
            }}
          >
            <div className="p-8 md:p-14 text-center">
              <h2 className="text-[#7c0a02] text-2xl font-bold mb-10 border-b-2 border-[#d4af37]/20 pb-4 font-vazir">
                هوالعلیم
              </h2>

              <div className="font-nastaliq text-3xl md:text-4xl leading-[3.5] text-slate-900 mb-8 text-right px-2 whitespace-pre-line">
                {data.title}
              </div>

              <div className="bg-[#7c0a02]/5 p-6 rounded-lg border-r-4 border-[#7c0a02] text-right">
                <h3 className="text-[#7c0a02] font-bold text-xl mb-3">تعبیر فال:</h3>
                <p className="text-slate-700 text-lg leading-relaxed font-vazir">
                  {data.interpreter}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
            <button 
              onClick={copyToClipboard}
              className="bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-slate-700 transition-all"
            >
              {copied ? "کپی شد! ✅" : "کپی متن فال 📋"}
            </button>
          </div>
        </div>
      )}

      <footer className="mt-12 text-[#d4af37]/40 text-sm">
        طراحی شده برای یلدای ۱۴۰۴
      </footer>
    </div>
  );
}