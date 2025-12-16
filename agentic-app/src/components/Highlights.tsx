import { highlights } from "@/lib/content";

export function Highlights() {
  return (
    <section className="grid gap-4 rounded-3xl border border-white/10 bg-black/80 px-8 py-8 backdrop-blur md:grid-cols-3">
      {highlights.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
          <div className="text-3xl font-semibold text-white">{item.value}</div>
          <div className="mt-2 text-sm text-zinc-400">{item.label}</div>
        </div>
      ))}
    </section>
  );
}
