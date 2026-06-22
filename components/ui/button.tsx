import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg";

type CommonButtonProps = {
  children: ReactNode;
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

type ButtonProps = CommonButtonProps & {
  "aria-label"?: string;
  disabled?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  rel?: string;
  target?: string;
  type?: "button" | "submit" | "reset";
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700",
  secondary:
    "bg-slate-950 text-white shadow-sm shadow-slate-950/15 hover:bg-slate-800",
  outline:
    "border border-blue-200 bg-white text-blue-700 hover:border-blue-300 hover:bg-blue-50",
  ghost: "text-slate-700 hover:bg-blue-50 hover:text-blue-700",
  destructive:
    "bg-red-600 text-white shadow-sm shadow-red-600/20 hover:bg-red-700",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

function buttonClasses({
  className = "",
  size = "md",
  variant = "primary",
}: Pick<CommonButtonProps, "className" | "size" | "variant">) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
    "disabled:pointer-events-none disabled:opacity-60",
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps) {
  if (props.href) {
    const {
      "aria-label": ariaLabel,
      children,
      className,
      href,
      rel,
      size,
      target,
      variant,
    } = props;
    const classes = buttonClasses({ className, size, variant });

    return (
      <Link
        aria-label={ariaLabel}
        className={classes}
        href={href}
        rel={rel}
        target={target}
      >
        {children}
      </Link>
    );
  }

  const {
    "aria-label": ariaLabel,
    children,
    className,
    disabled,
    onClick,
    size,
    type,
    variant,
  } = props;
  const classes = buttonClasses({ className, size, variant });

  return (
    <button
      aria-label={ariaLabel}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      type={type ?? "button"}
    >
      {children}
    </button>
  );
}
