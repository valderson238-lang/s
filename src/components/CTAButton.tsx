import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
  children: React.ReactNode;
  size?: "default" | "lg" | "xl";
  className?: string;
}

const CHECKOUT_URL = "https://pay.hotmart.com/L106277403S?bid=1781231515262";

export function CTAButton({ children, size = "default", className = "" }: CTAButtonProps) {
  const sizeClass =
    size === "xl"
      ? "px-8 py-5 text-base sm:text-lg"
      : size === "lg"
      ? "px-7 py-4 text-base"
      : "px-6 py-3 text-sm";

  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary font-bold text-primary-foreground shadow-glow transition-all hover:scale-[1.03] hover:shadow-glow active:scale-100 animate-pulse-glow ${sizeClass} ${className}`}
    >
      <span className="relative z-10 tracking-wide uppercase">{children}</span>
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}
