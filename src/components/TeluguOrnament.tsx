interface TeluguDividerProps {
  className?: string;
}

/**
 * Subtle geometric hairline divider inspired by traditional Telugu muggu / brass medallions.
 */
export function TeluguDivider({className = ''}: TeluguDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-4 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-transparent to-[#D4A95B]/45" />
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        className="text-[#D4A95B]/75 shrink-0"
      >
        <path
          d="M13 1L17.5 8L13 15L8.5 8L13 1Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="13" cy="8" r="2" fill="currentColor" fillOpacity="0.85" />
        <path d="M1 8H6M20 8H25" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className="h-px flex-1 max-w-[180px] bg-gradient-to-l from-transparent to-[#D4A95B]/45" />
    </div>
  );
}
