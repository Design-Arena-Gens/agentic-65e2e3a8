import Link from "next/link";

const links = [
  { label: "Проекты", href: "#cases" },
  { label: "Процессы", href: "#workflow" },
  { label: "Пакеты", href: "#packages" },
  { label: "Связь", href: "#contact" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="#hero" className="text-lg font-semibold tracking-tight text-white">
          LUX/FRAME<span className="text-zinc-500"> агент</span>
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-zinc-300 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#planner"
          className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
        >
          Забронировать слот
        </a>
      </div>
    </header>
  );
}
