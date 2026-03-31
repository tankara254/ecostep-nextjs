import { cn } from "@/lib/utils";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) {
  const base = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-eco-sage focus:ring-offset-2 active:scale-[0.98]";

  const variants = {
    primary: "bg-eco-green text-white hover:bg-eco-dark shadow-md hover:shadow-lg shadow-eco-green/30",
    secondary: "bg-white text-eco-dark border border-eco-sage/60 hover:bg-eco-beige",
    outline: "border-2 border-eco-green text-eco-green hover:bg-eco-green/10",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4 text-lg",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}