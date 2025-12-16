"use client";

import { useMemo, useState } from "react";

type EventType = "wedding" | "brand" | "portrait";
type Deliverable = "photo" | "video" | "social" | "doc";

const eventOptions: Record<EventType, string> = {
  wedding: "Свадьба / семейное событие",
  brand: "Коммерческий запуск",
  portrait: "Портретная история",
};

const deliverableLabels: Record<Deliverable, string> = {
  photo: "Галерея фотографий",
  video: "Авторский фильм",
  social: "Версии для соцсетей",
  doc: "Документальный отчёт",
};

const baseTimelines: Record<EventType, number> = {
  wedding: 72,
  brand: 96,
  portrait: 48,
};

const baseCrew: Record<EventType, number> = {
  wedding: 4,
  brand: 6,
  portrait: 3,
};

export function Planner() {
  const [eventType, setEventType] = useState<EventType>("brand");
  const [deliverables, setDeliverables] = useState<Deliverable[]>(["photo", "video"]);
  const [budget, setBudget] = useState(3000);
  const [location, setLocation] = useState("Москва");

  const timeline = useMemo(() => {
    const base = baseTimelines[eventType];
    const modifier = deliverables.includes("doc") ? 24 : 0;
    const rush = budget > 4000 ? -12 : budget < 2000 ? 36 : 0;
    return Math.max(36, base + modifier + rush);
  }, [eventType, deliverables, budget]);

  const crew = useMemo(() => {
    const base = baseCrew[eventType];
    const deliverableMod = deliverables.length;
    return Math.min(10, base + deliverableMod);
  }, [eventType, deliverables]);

  const summary = useMemo(() => {
    const focus = eventType === "brand" ? "коммерческий сторителлинг" : eventType === "wedding" ? "эмоциональная документалистика" : "индивидуальный портрет";
    const pace = timeline <= 48 ? "ускоренной постобработкой" : "комфортным производственным окном";
    return `Оптимальный формат — ${eventOptions[eventType]} с акцентом на ${focus}. Команда из ${crew} специалистов обработает материал в течение ${timeline} часов с ${pace}.`;
  }, [eventType, timeline, crew]);

  const toggleDeliverable = (item: Deliverable) => {
    setDeliverables((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
    );
  };

  return (
    <section
      id="planner"
      className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
    >
      <div className="space-y-6">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Агент построит съёмку за минуту</h2>
        <p className="text-sm leading-6 text-zinc-300">
          Ответьте на вопросы — получите предложенный формат, дедлайны и команду. Агент адаптирует план после звонка и пришлёт детальный смету-документ.
        </p>

        <div className="space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
            Тип события
          </label>
          <div className="grid gap-3 md:grid-cols-3">
            {Object.entries(eventOptions).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setEventType(value as EventType)}
                className={`rounded-2xl border px-4 py-3 text-left transition ${
                  eventType === value
                    ? "border-emerald-400 bg-emerald-500/10 text-white"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/40"
                }`}
              >
                <span className="block text-sm font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
            Финальные материалы
          </label>
          <div className="flex flex-wrap gap-3">
            {Object.entries(deliverableLabels).map(([value, label]) => {
              const active = deliverables.includes(value as Deliverable);
              return (
                <button
                  key={value}
                  onClick={() => toggleDeliverable(value as Deliverable)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    active ? "border-emerald-400 bg-emerald-500/10 text-emerald-200" : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/40"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
              Бюджет, €
            </label>
            <input
              type="range"
              min={900}
              max={6500}
              step={100}
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="text-sm font-semibold text-white">{budget.toLocaleString("ru-RU")} €</div>
          </div>
          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
              Локация
            </label>
            <input
              type="text"
              className="w-full rounded-2xl border border-white/10 bg-black px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Город или площадка"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-black/70 p-8">
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Результат агента</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Персональная схема продакшна</h3>
          </div>
          <ul className="space-y-4 text-sm text-zinc-300">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-semibold text-emerald-200">
                ⏱
              </span>
              <div>
                <p className="font-semibold text-white">Постобработка — {timeline} часов</p>
                <p className="text-zinc-400">
                  С включённым буфером на правки и передачу материалов через личную медиатеку.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-semibold text-emerald-200">
                👥
              </span>
              <div>
                <p className="font-semibold text-white">Команда — {crew} специалистов</p>
                <p className="text-zinc-400">
                  Оператор(ы), фотограф, проджект-менеджер, продюсер, стилист и ассистенты по свету.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-semibold text-emerald-200">
                📍
              </span>
              <div>
                <p className="font-semibold text-white">Локация — {location}</p>
                <p className="text-zinc-400">
                  Агент предложит площадки и логистику. Подготовим moodboard и тайминг выездов.
                </p>
              </div>
            </li>
          </ul>
        </div>
        <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-6 py-4 text-sm text-emerald-100">
          {summary}
        </div>
      </div>
    </section>
  );
}
