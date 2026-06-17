interface Props {
  href?: string;
  className?: string;
  onDark?: boolean;
}

export default function Brand({ href = "#top", className = "", onDark = false }: Props) {
  return (
    <a
      href={href}
      className={`flex items-center gap-[14px] shrink-0 ${className}`.trim()}
      aria-label="Shangrila Group Nepal home"
    >
      <span className="relative w-[46px] h-[46px] border border-gold grid place-items-center font-serif text-[1.5rem] text-gold-deep after:content-[''] after:absolute after:inset-1 after:border after:border-gold/35">
        S
      </span>
      <span className="leading-[1.05]">
        <span
          className={`block font-serif text-[1.08rem] font-medium tracking-[0.02em] transition-colors duration-300 ${
            onDark ? "text-white" : "text-navy"
          }`}
        >
          Shangrila Group
        </span>
        <span
          className={`block font-mono text-[0.6rem] tracking-[0.22em] uppercase transition-colors duration-300 ${
            onDark ? "text-white/55" : "text-ink-faint"
          }`}
        >
          Nepal
        </span>
      </span>
    </a>
  );
}
