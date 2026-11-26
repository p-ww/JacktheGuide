export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" />
      <path d="M5 25 L13 15 L17 19.5 L23.5 11 L35 25" />
      <path d="M21 14.5 L23.5 11 L26 14.5" />
      <path d="M8 29.5 C13 27.5 17 31.5 22 29.5 S29 27 33 29" />
      <path d="M11 33 C15 31.5 18 34 22 32.8 S27 31.5 29.5 32.5" />
    </svg>
  );
}

