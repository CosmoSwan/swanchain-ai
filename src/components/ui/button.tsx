import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

type Variant = "default" | "outline";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "default", asChild = false, children, ...props },
  ref
) {
  const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2";
  const styles: Record<Variant, string> = {
    default: "bg-zinc-100 text-black hover:bg-white",
    outline: "border border-zinc-700 hover:border-zinc-500",
  };

  if (asChild) {
    return (
      <button ref={ref} className={clsx(base, styles[variant], className)} {...props}>
        {children}
      </button>
    );
  }

  return (
    <button ref={ref} className={clsx(base, styles[variant], className)} {...props}>
      {children}
    </button>
  );
});

export default Button;


