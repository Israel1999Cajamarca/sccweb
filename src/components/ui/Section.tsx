import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 px-6 py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}