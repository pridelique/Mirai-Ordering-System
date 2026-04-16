"use client"
import { useState } from "react"

export default function SearchBar() {
  const [value, setValue] = useState("")
  
  return (
    <form className="form">
      <label>
        <input
          suppressHydrationWarning
          type="text"
          required
          placeholder="Search..."
          className="input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>

      <svg className="search" viewBox="0 0 24 24">
        <path d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>

      <button
        type="button"
        className="close-btn"
        onClick={() => setValue("")}
      >
        ✕
      </button>

      <div className="fancy-bg"></div>
    </form>
  )
}