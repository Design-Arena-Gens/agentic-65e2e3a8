export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 py-10 text-xs text-zinc-500">
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-4 px-6 md:flex-row md:items-center">
        <p>LUX/FRAME агент · фотограф + видеограф · 2024</p>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:hello@luxframe.agency" className="transition hover:text-white">
            hello@luxframe.agency
          </a>
          <span>·</span>
          <a href="https://www.instagram.com" className="transition hover:text-white">
            Instagram*
          </a>
          <span>·</span>
          <a href="#contact" className="transition hover:text-white">
            Связаться
          </a>
        </div>
      </div>
      <p className="mt-4 px-6 text-[10px] text-zinc-600">
        *Meta признана экстремистской организацией и запрещена на территории Российской Федерации.
      </p>
    </footer>
  );
}
