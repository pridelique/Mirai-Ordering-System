"use client"

interface SearchBarProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <label>
        <input
          suppressHydrationWarning
          type="text"
          required
          placeholder="Search..."
          className="input"
          value={value}
          onChange={onChange}
        />
      </label>

      <svg className="search" viewBox="0 0 24 24">
        <path d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>

      <button
        type="button"
        className="close-btn"
        onClick={() => {
          const event = {
            target: { value: "" }
          } as React.ChangeEvent<HTMLInputElement>;
          onChange(event);
        }}
      >
        ✕
      </button>

      <div className="fancy-bg"></div>
    </form>
  )
}