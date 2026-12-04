// Same mark as the davfin app (davfin/src/components/site/Logo.tsx); sized by CSS.
export function LogoMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M18 14h14c11 0 18 7 18 18s-7 18-18 18H18z"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
      <circle cx="32" cy="32" r="5" fill="currentColor" />
    </svg>
  );
}
