type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        {eyebrow}
      </p>
      <h2 className="text-gold-gradient text-3xl font-bold sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-foreground/70">{description}</p>
      )}
    </div>
  );
}