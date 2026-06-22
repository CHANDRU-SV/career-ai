import { forwardRef, type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helperText?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = "", helperText, id, label, ...props },
  ref,
) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="grid gap-2 text-sm font-medium text-slate-800" htmlFor={inputId}>
      {label}
      <input
        className={[
          "h-11 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-950",
          "placeholder:text-slate-400 focus:border-blue-500 focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-blue-200",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        id={inputId}
        ref={ref}
        {...props}
      />
      {helperText ? (
        <span className="text-xs font-normal text-slate-500">{helperText}</span>
      ) : null}
    </label>
  );
});
