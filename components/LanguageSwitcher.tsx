'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  // ตรวจสอบภาษาปัจจุบันจาก URL Path
  const isThai = pathname.startsWith('/th');
  const isEnglish = pathname.startsWith('/en');

  const switchLanguage = (newLocale: 'th' | 'en') => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <div className="flex items-center gap-1 bg-gray-800 p-0.5 rounded-lg border border-gray-750/50">
      {/* ปุ่มภาษาไทย */}
      <button
        onClick={() => switchLanguage('th')}
        className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-tight transition-all duration-200 cursor-pointer ${
          isThai
            ? 'bg-gray-700 text-white shadow-sm'
            : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/40'
        }`}
      >
        TH
      </button>

      <span className="w-[1px] h-3 bg-gray-600"></span>

      {/* ปุ่มภาษาอังกฤษ */}
      <button
        onClick={() => switchLanguage('en')}
        className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-tight transition-all duration-200 cursor-pointer ${
          isEnglish
            ? 'bg-gray-700 text-white shadow-sm'
            : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/40'
        }`}
      >
        EN
      </button>
    </div>
  );
}