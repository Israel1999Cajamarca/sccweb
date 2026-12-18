import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black font-semibold hover:brightness-110",
  outline: "border border-gold/50 text-gold hover:bg-gold/10",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        "inline-block rounded-full px-8 py-3 text-center transition",
        variants[variant],
        className
      )}
    >
      {children}
    </a>
  );
}