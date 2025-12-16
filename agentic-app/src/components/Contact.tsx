export function Contact() {
  return (
    <section
      id="contact"
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent px-8 py-12"
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">Свяжитесь с агентом</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white">
            Забронируйте слот на discovery-звонок и получите концепцию.
          </h2>
          <p className="text-sm leading-6 text-zinc-200">
            Заполните форму — мы пришлём 3 свободных слота и предварительный чек-лист подготовки к съёмке.
          </p>
          <div className="space-y-2 text-sm text-zinc-300">
            <p>✦ WhatsApp / Telegram: +7 900 555-21-21</p>
            <p>✦ Email: hello@luxframe.agency</p>
            <p>✦ Офис: Москва, Арт-плей</p>
          </div>
        </div>
        <form className="grid gap-4 rounded-3xl border border-white/10 bg-black/70 p-8">
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">Имя</label>
            <input
              type="text"
              name="name"
              placeholder="Как к вам обращаться?"
              className="rounded-2xl border border-white/10 bg-black px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">Контакт</label>
            <input
              type="text"
              name="contact"
              placeholder="Email или мессенджер"
              className="rounded-2xl border border-white/10 bg-black px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">Кратко о задаче</label>
            <textarea
              name="project"
              rows={4}
              placeholder="Событие, дата, формат, пример бюджета"
              className="rounded-2xl border border-white/10 bg-black px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
            />
          </div>
          <button
            type="submit"
            className="rounded-full border border-emerald-400 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500/20"
          >
            Отправить агенту
          </button>
          <p className="text-xs text-zinc-500">
            Нажимая кнопку, вы соглашаетесь на обработку данных и получение материалов от LUX/FRAME.
          </p>
        </form>
      </div>
    </section>
  );
}
