import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-white">Контент, который усиливает бренд</h2>
          <p className="mt-3 max-w-xl text-zinc-300">
            Мы соединяем художественный подход и бизнес-цели. Каждое направление ведёт профильный агент и команда продакшна.
          </p>
        </div>
        <a
          href="#planner"
          className="self-start rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Подобрать формат
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="group relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 transition duration-200 hover:-translate-y-1 hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="text-sm leading-6 text-zinc-300">{service.description}</p>
            <ul className="mt-auto space-y-2 text-sm text-zinc-400">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
