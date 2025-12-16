import { workflow } from "@/lib/content";

export function Workflow() {
  return (
    <section id="workflow" className="space-y-12 rounded-3xl border border-white/10 bg-black/60 px-8 py-12 backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Процессы</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Энд-ту-энд продакшн и кураторство</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Мы забираем на себя коммуникацию, организацию и креатив. Вы заходите в проект на ключевых точках согласования и сразу
            видите цифровые отчёты по статусам.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">
          Каждому проекту присваивается агент. Он доступен в мессенджере 7 дней в неделю и синхронизирует команду.
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {workflow.map((step, index) => (
          <article
            key={step.title}
            className="relative flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-7"
          >
            <span className="text-sm font-semibold text-emerald-400">0{index + 1}</span>
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <p className="text-sm leading-6 text-zinc-300">{step.description}</p>
            <div className="mt-auto rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
              {step.tip}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
