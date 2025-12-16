import { packages } from "@/lib/content";

export function Packages() {
  return (
    <section id="packages" className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Пакеты</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Прозрачная стоимость без скрытых строк</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Каждый пакет настраивается под задачу. Агент проведёт аудит и обновит смету до созвона, включая логистику и реквизит.
          </p>
        </div>
        <a
          href="mailto:hello@luxframe.agency"
          className="self-start rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Получить детальную смету
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.name}
            className={`flex flex-col gap-6 rounded-3xl border bg-white/5 p-7 ${
              pkg.accent ? "border-emerald-400/50 shadow-[0_0_60px_rgba(16,185,129,0.2)]" : "border-white/10"
            }`}
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">{pkg.name}</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">{pkg.price}</h3>
              <p className="mt-3 text-sm text-zinc-300">{pkg.description}</p>
            </div>
            <ul className="space-y-3 text-sm text-zinc-300">
              {pkg.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-auto rounded-full border px-5 py-3 text-center text-sm font-semibold transition ${
                pkg.accent
                  ? "border-emerald-400 bg-emerald-500/10 text-white hover:bg-emerald-500/20"
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
            >
              Забронировать пакет
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
