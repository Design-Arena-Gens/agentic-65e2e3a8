import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-black via-[#0f0f10] to-[#161112] px-8 pb-24 pt-20 md:px-16 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
          alt=""
          fill
          className="object-cover mix-blend-screen"
          priority
        />
      </div>
      <div className="relative z-10 grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end">
        <div className="max-w-xl space-y-8 text-white">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-zinc-200">
            Фото + видео агент
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Мы превращаем съёмочные дни в истории, которые работают на бренд и эмоцию.
          </h1>
          <p className="text-lg text-zinc-200">
            LUX/FRAME — команда фотографа и видеографа, где каждый проект ведёт персональный агент: от концепции и логистики до
            финального монтажа. Никаких случайностей — только выверенный сторителлинг и цифры.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#planner"
              className="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Рассчитать съёмку
            </a>
            <a
              href="#cases"
              className="rounded-full border border-white/30 px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Смотреть проекты
            </a>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
            Агентское сопровождение
          </h2>
          <p className="text-lg text-zinc-200">
            Вам не придётся координировать десятки подрядчиков. Агент ведёт проект, формирует команду, отслеживает дедлайны и
            предоставляет прозрачные отчёты.
          </p>
          <div className="grid gap-4 text-sm text-zinc-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">Фиксированные дедлайны</p>
              <p className="text-zinc-400">Чёрно-белое расписание и контроль качества после каждой стадии.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">Команда под задачу</p>
              <p className="text-zinc-400">Подбираем операторов, стилистов, свет и звук под эстетическую задачу.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
