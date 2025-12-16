import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="cases" className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Истории клиентов</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Результаты, которые можно посчитать</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            От документальной съёмки до кампаний для брендов. Мы строим воронки контента, а не просто кадры.
          </p>
        </div>
        <a
          href="https://drive.google.com"
          className="self-start rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Смотреть портфолио
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <blockquote
            key={testimonial.author}
            className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_0_30px_rgba(15,118,110,0.15)]"
          >
            <p className="text-sm leading-6 text-zinc-200">“{testimonial.quote}”</p>
            <footer className="text-sm font-semibold text-white">
              {testimonial.author}
              <div className="text-xs font-normal uppercase tracking-[0.3em] text-zinc-500">
                {testimonial.role}
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
