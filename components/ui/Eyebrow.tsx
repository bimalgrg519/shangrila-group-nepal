interface Props {
  children: React.ReactNode;
  center?: boolean;
  onDark?: boolean;
  className?: string;
}

export default function Eyebrow({ children, center, onDark, className = "" }: Props) {
  return (
    <span
      className={[
        center ? "flex justify-center" : "inline-flex",
        "items-center gap-[0.6em] font-mono text-[0.72rem] tracking-[0.18em] uppercase font-normal",
        onDark ? "text-gold-soft" : "text-gold-deep",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {!center && (
        <span
          className={`inline-block w-[28px] h-px shrink-0 ${onDark ? "bg-gold-soft" : "bg-gold"}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
