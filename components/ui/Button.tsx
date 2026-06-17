import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "gold" | "navy" | "ghost" | "outline";

interface BaseProps {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

type Props = ButtonProps | AnchorProps;

const BASE =
  "group inline-flex items-center gap-[0.5em] py-[0.75em] px-[1.6em] font-sans text-[0.88rem] font-medium tracking-[0.02em] border rounded-[var(--radius)] cursor-pointer transition-[background,color,border-color] duration-300 ease-[var(--ease)]";

const VARIANT: Record<Variant, string> = {
  gold: "bg-gold text-navy-deep border-transparent hover:bg-gold-soft",
  navy: "bg-navy text-white border-transparent hover:bg-navy-soft",
  ghost: "bg-transparent text-white border-white/40 hover:bg-white/[0.08] hover:border-white/70",
  outline: "bg-transparent text-navy border-line hover:border-navy",
};

export default function Button({
  variant = "gold",
  arrow = false,
  className = "",
  ...props
}: Props) {
  const classes = `${BASE} ${VARIANT[variant]} ${className}`.trim();

  const content = (
    <>
      {(props as ButtonProps).children}
      {arrow && (
        <span className="transition-transform duration-[400ms] ease-[var(--ease)] group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );

  if ((props as AnchorProps).as === "a") {
    const { as: _as, variant: _v, arrow: _a, ...anchorProps } = props as AnchorProps;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const { as: _as, variant: _v, arrow: _a, ...buttonProps } = props as ButtonProps;
  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
