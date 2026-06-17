"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof React.JSX.IntrinsicElements;
}

const delayMs: Record<number, string> = {
  0: "0s",
  1: "0.12s",
  2: "0.24s",
  3: "0.36s",
};

export default function Reveal({
  children,
  delay = 0,
  className = "",
  style,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = [
    "transition-[opacity,transform] duration-[900ms] ease-[var(--ease)]",
    "motion-reduce:transition-none motion-reduce:!opacity-100 motion-reduce:!translate-y-0",
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[22px]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: React.CSSProperties = {
    transitionDelay: delayMs[delay],
    ...style,
  };

  return (
    // @ts-expect-error — polymorphic ref
    <Tag ref={ref} className={classes} style={mergedStyle}>
      {children}
    </Tag>
  );
}
