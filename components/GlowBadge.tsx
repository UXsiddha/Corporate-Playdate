/**
 * A soft radial glow sitting behind a centered badge — the app's one
 * recurring "this moment matters" flourish, used sparingly (profile photo,
 * a permission ask) so it still reads as special where it appears.
 */
export function GlowBadge({
  children,
  size = 96,
  glow = "rgba(255,122,51,0.4)",
  className = "",
}: {
  children: React.ReactNode;
  size?: number;
  glow?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${glow} 0%, transparent 70%)` }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
