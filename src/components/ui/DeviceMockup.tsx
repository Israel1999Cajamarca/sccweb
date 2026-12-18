import { Monitor, Smartphone } from "lucide-react";

type DeviceMockupProps = {
  title: string;
};

export default function DeviceMockup({ title }: DeviceMockupProps) {
  return (
    <div
      aria-label={`Vista demostrativa de ${title}`}
      className="overflow-hidden rounded-xl border border-border bg-[#101014]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-yellow-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />
        <span className="ml-2 truncate text-xs text-white/50">{title}</span>
      </div>
      <div className="relative flex min-h-44 items-center justify-center bg-gradient-to-br from-[#252018] via-[#171717] to-[#0b0b0d] p-6">
        <div className="absolute inset-4 rounded-lg border border-gold/20" />
        <div className="relative text-center">
          <div className="mb-3 flex justify-center gap-3 text-gold/80">
            <Monitor size={30} />
            <Smartphone size={22} />
          </div>
          <p className="text-lg font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs text-white/50">Diseño adaptable a celular y computadora</p>
          <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-gold/70" />
        </div>
      </div>
    </div>
  );
}
