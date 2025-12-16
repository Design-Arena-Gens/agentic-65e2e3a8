import { faqs } from "@/lib/content";

export function FAQ() {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Частые вопросы к агенту</h2>
      </div>
      <div className="space-y-4">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30"
          >
            <summary className="cursor-pointer text-sm font-semibold text-white">
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-6 text-zinc-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
