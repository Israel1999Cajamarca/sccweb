type DeviceMockupProps = {
  title: string;
};

export default function DeviceMockup({ title }: DeviceMockupProps) {
  return (
    <div className="relative mx-auto h-56 w-full max-w-sm">
      {/* Pantalla de escritorio */}
      <div className="absolute left-0 top-0 h-44 w-4/5 rounded-lg border border-gold/40 bg-background p-1.5 shadow-lg shadow-gold/10">
        <div className="h-full rounded bg-gradient-to-br from-gold-dark/30 via-card to-background p-3">
          <div className="mb-2 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-gold/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold/20" />
          </div>
          <p className="text-gold-gradient text-sm font-bold">{title}</p>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-3/4 rounded bg-gold/30" />
            <div className="h-1.5 w-1/2 rounded bg-gold/20" />
            <div className="h-1.5 w-2/3 rounded bg-gold/10" />
          </div>
        </div>
      </div>

      {/* Celular */}
      <div className="absolute bottom-0 right-0 h-40 w-20 rounded-xl border border-gold/50 bg-background p-1 shadow-lg shadow-gold/20">
        <div className="h-full rounded-lg bg-gradient-to-b from-gold/20 via-card to-background p-2">
          <div className="mx-auto mb-2 h-1 w-6 rounded bg-gold/40" />
          <div className="space-y-1.5">
            <div className="h-6 rounded bg-gold/20" />
            <div className="h-1.5 w-full rounded bg-gold/20" />
            <div className="h-1.5 w-2/3 rounded bg-gold/10" />
          </div>
        </div>
      </div>
    </div>
  );
}