"use client"

interface SearchBarProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <form role="search" className="relative w-full sm:w-96" onSubmit={(e) => e.preventDefault()}>
      <svg
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>

      <input
        suppressHydrationWarning
        type="text"
        placeholder="Search..."
        className="w-full rounded-full border border-transparent bg-paper py-3 pl-11 pr-11 text-[15px] text-ink placeholder:text-ink-faint transition-colors focus:border-ink focus:bg-surface focus:outline-none focus:ring-4 focus:ring-lavender"
        value={value}
        onChange={onChange}
      />

      {value && (
        <button
          type="button"
          aria-label="Clear"
          className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ink text-[11px] text-white transition-colors hover:bg-loom"
          onClick={() => {
            const event = {
              target: { value: "" }
            } as React.ChangeEvent<HTMLInputElement>;
            onChange(event);
          }}
        >
          ✕
        </button>
      )}
    </form>
  )
}
