'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const isThai = pathname.startsWith('/th');
  const isEnglish = pathname.startsWith('/en');

  const switchLanguage = (newLocale: 'th' | 'en') => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    router.push(newPath);
  };

  const base = 'cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors';
  const active = 'bg-ink text-white';
  const idle = 'text-ink-faint hover:text-ink';

  return (
    <div className="flex items-center rounded-full bg-paper p-0.5">
      <button
        onClick={() => switchLanguage('th')}
        aria-pressed={isThai}
        className={`${base} ${isThai ? active : idle}`}
      >
        TH
      </button>
      <button
        onClick={() => switchLanguage('en')}
        aria-pressed={isEnglish}
        className={`${base} ${isEnglish ? active : idle}`}
      >
        EN
      </button>
    </div>
  );
}
