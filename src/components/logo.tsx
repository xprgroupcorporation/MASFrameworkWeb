/**
 * The large XPR logo with its purple glow. The box is the size of the letters
 * (so layout and flights measure the logo itself) and the glow spills past it.
 * Small icons use the plain xpr-logo.webp.
 */
export function GlowLogo({ alt = "", priority }: { alt?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/assets/xpr-logo-glow.webp"
      alt={alt}
      width={1080}
      height={811}
      fetchPriority={priority ? "high" : undefined}
      className="pointer-events-none absolute -left-1/4 -top-1/4 h-[150%] w-[150%] max-w-none"
    />
  );
}

/** MAS mark (white) with the same violet glow as the XPR one. */
export function MasLogo({ alt = "" }: { alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/assets/mas-logo.webp"
      alt={alt}
      width={651}
      height={553}
      className="pointer-events-none h-full w-full object-contain [filter:drop-shadow(0_0_14px_rgba(168,92,255,0.95))_drop-shadow(0_0_40px_rgba(168,92,255,0.55))]"
    />
  );
}
