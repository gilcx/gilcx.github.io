/**
 * Flat simplified sona head mark ("mark A"): crimson mane, red horns,
 * charcoal face, amber eyes. Renders on the wine tile; the favicon is the
 * same artwork with the purple tile baked in (see public/brand).
 */
export function SonaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path d="M22 23 Q11 13 14 2 Q24 7 28 17 Z" fill="#c03a3a" />
      <path d="M42 23 Q53 13 50 2 Q40 7 36 17 Z" fill="#c03a3a" />
      <polygon
        fill="#a83232"
        points="14,36 16,22 22,27 24,14 30,23 32,11 34,23 40,14 42,27 48,22 50,36 46,46 18,46"
      />
      <ellipse cx="32" cy="35" rx="13" ry="12" fill="#37333a" />
      <ellipse cx="32" cy="41" rx="7.5" ry="5.5" fill="#d6cfcf" />
      <ellipse cx="32" cy="38.4" rx="2.2" ry="1.6" fill="#262228" />
      <ellipse cx="26.6" cy="32" rx="3" ry="2.2" fill="#e8b33e" />
      <ellipse cx="37.4" cy="32" rx="3" ry="2.2" fill="#e8b33e" />
    </svg>
  );
}