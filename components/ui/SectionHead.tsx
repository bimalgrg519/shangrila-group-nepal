import Eyebrow from "@/components/ui/Eyebrow";

interface Props {
  eyebrow: string;
  heading: string;
  description?: string;
  center?: boolean;
  onDark?: boolean;
  children?: React.ReactNode;
}

export default function SectionHead({
  eyebrow,
  heading,
  description,
  center,
  onDark,
  children,
}: Props) {
  return (
    <div
      className={`max-w-[680px] mb-[clamp(40px,5vw,64px)] ${center ? "mx-auto text-center" : ""}`}
    >
      <Eyebrow center={center} onDark={onDark}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.01em] mt-[18px] ${
          onDark ? "text-white" : "text-navy"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p className={`leading-[1.7] mt-[20px] ${onDark ? "text-white/70" : "text-ink-muted"}`}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
