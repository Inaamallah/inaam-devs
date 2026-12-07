/**
 * InaamDevs logo: a prompt chevron followed by an "i" (a developer's prompt, and Inaam).
 * One geometry for everything: the site header/footer (JSX), the favicon, apple icon and OG image (SVG string).
 * Brand files to download live in /brand (see docs/06-brand.md).
 */

export type LogoVariant = "ink" | "signal";

const PALETTE: Record<LogoVariant, { tile: string; chevron: string; stem: string; dot: string }> = {
  /** For light backgrounds (and the default favicon). */
  ink: { tile: "#121214", chevron: "#c8f03c", stem: "#edebe5", dot: "#c8f03c" },
  /** For dark backgrounds. */
  signal: { tile: "#c8f03c", chevron: "#121214", stem: "#121214", dot: "#121214" },
};

const GEOMETRY = {
  offset: "translate(3.25 1.25)",
  chevron: "M14.5 23.5 24 32.5l-9.5 9",
  stem: { x: 31.5, y: 27.5, width: 9, height: 21.5, rx: 4.5 },
  dot: { cx: 36, cy: 17.5, r: 5.5 },
};

/** Standalone SVG markup. `radius` 0 gives a square tile (for iOS icons, which round their own corners). */
export function logoSvg(variant: LogoVariant = "ink", radius = 16) {
  const c = PALETTE[variant];
  const s = GEOMETRY.stem;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${c.tile}"/><g transform="${GEOMETRY.offset}"><path d="${GEOMETRY.chevron}" fill="none" stroke="${c.chevron}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="${s.x}" y="${s.y}" width="${s.width}" height="${s.height}" rx="${s.rx}" fill="${c.stem}"/><circle cx="${GEOMETRY.dot.cx}" cy="${GEOMETRY.dot.cy}" r="${GEOMETRY.dot.r}" fill="${c.dot}"/></g></svg>`;
}

export function logoDataUri(variant: LogoVariant = "ink", radius = 16) {
  return `data:image/svg+xml;base64,${btoa(logoSvg(variant, radius))}`;
}

export function LogoMark({ variant = "ink", className }: { variant?: LogoVariant; className?: string }) {
  const c = PALETTE[variant];
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <rect width="64" height="64" rx="16" fill={c.tile} />
      <g transform={GEOMETRY.offset}>
        <path d={GEOMETRY.chevron} fill="none" stroke={c.chevron} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect {...GEOMETRY.stem} fill={c.stem} />
        <circle {...GEOMETRY.dot} fill={c.dot} />
      </g>
    </svg>
  );
}

/** "Inaam" in the sans, "Devs" in the italic display serif. Reads as site.brand ("InaamDevs"). */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`tracking-tight ${className ?? ""}`}>
      Inaam<span className="font-display text-[1.12em] font-normal tracking-normal italic">Devs</span>
    </span>
  );
}
